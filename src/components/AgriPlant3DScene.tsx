import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  Rotate3d,
  Sun,
  Eye,
  Sliders,
  Sparkles,
  Info,
  Maximize2,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  CheckCircle2,
  Layers,
  Wind
} from 'lucide-react';

interface PathologyMarker {
  id: string;
  name: string;
  severity: 'Critical' | 'Warning' | 'Healthy';
  part: string;
  position: [number, number, number];
  description: string;
  recommendation: string;
}

const PATHOLOGY_MARKERS: PathologyMarker[] = [
  {
    id: 'marker-rust',
    name: 'Yellow (Stripe) Rust Pustules',
    severity: 'Critical',
    part: 'Mid-Canopy Leaf Blade',
    position: [0.65, 2.2, 0.4],
    description: 'Linear yellow-orange uredinial pustules arranged in parallel stripes along leaf veins. Characteristic of Puccinia striiformis f. sp. tritici.',
    recommendation: 'Spray Propiconazole 25% EC @ 1 ml/L (Tilt) immediately. Avoid nitrogen overdose.',
  },
  {
    id: 'marker-blight',
    name: 'Early Foliar Lesion (Alternaria)',
    severity: 'Warning',
    part: 'Lower Flag Leaf',
    position: [-0.6, 1.4, -0.3],
    description: 'Target-board concentric brown rings surrounded by a chlorotic yellow halo. Spores actively germinate in humid weather.',
    recommendation: 'Apply Mancozeb 75% WP @ 2.5 g/L or Trichoderma bio-formulation. Improve inter-row aeration.',
  },
  {
    id: 'marker-spikelet',
    name: 'Spikelet & Earhead Health',
    severity: 'Healthy',
    part: 'Terminal Earhead / Inflorescence',
    position: [0, 3.4, 0],
    description: 'Well-formed florets with prominent awns. Uniform grain filling with no ergot or smut fungal sclerotia visible.',
    recommendation: 'Maintain optimal soil moisture during milky dough stage to maximize test weight (1000-grain weight).',
  },
  {
    id: 'marker-root',
    name: 'Crown & Adventitious Root System',
    severity: 'Healthy',
    part: 'Crown Root Zone',
    position: [0.1, 0.35, -0.1],
    description: 'Vigorous primary and secondary coronal roots anchoring plant firmly in loam bed with active root hair absorption.',
    recommendation: 'Maintain soil pH 6.5–7.5; apply mycorrhizal bio-fertilizer (VAM) for phosphorus uptake.',
  },
];

export interface AgriPlant3DSceneProps {
  currentLanguage?: any;
  onConsultAI?: (query: string) => void;
  onTriggerEscalation?: (part: string, symptom: string) => void;
}

export const AgriPlant3DScene: React.FC<AgriPlant3DSceneProps> = ({
  currentLanguage,
  onConsultAI,
  onTriggerEscalation,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // UI state
  const [activeMarker, setActiveMarker] = useState<PathologyMarker | null>(PATHOLOGY_MARKERS[0]);
  const [lightingPreset, setLightingPreset] = useState<'golden' | 'noon' | 'overcast' | 'night'>('golden');
  const [growthStage, setGrowthStage] = useState<'tillering' | 'heading' | 'ripe'>('heading');
  const [showPathologyPins, setShowPathologyPins] = useState(true);
  const [windStrength, setWindStrength] = useState<number>(1.2);
  const [isDockCollapsed, setIsDockCollapsed] = useState(false);
  const [selectedCameraView, setSelectedCameraView] = useState<'overview' | 'earhead' | 'leaf' | 'root'>('overview');

  // Three.js internal references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const dirLightRef = useRef<THREE.DirectionalLight | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const plantGroupRef = useRef<THREE.Group | null>(null);
  const leavesMeshRef = useRef<THREE.Mesh[]>([]);
  const earheadGroupRef = useRef<THREE.Group | null>(null);
  const markersGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    if (!mountRef.current || !canvasRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Detect software WebGL per Three.js guidelines
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x131a15);
    scene.fog = new THREE.FogExp2(0x131a15, 0.045);

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.5, 6.2);
    cameraRef.current = camera;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // 4. Studio Environment Reflection via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // 5. OrbitControls with exponential camera damping
    const controls = new OrbitControls(camera, renderer.domElement);
    controlsRef.current = controls;
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.02; // Don't go below ground
    controls.minDistance = 1.5;
    controls.maxDistance = 12;
    controls.target.set(0, 1.8, 0);

    // 6. Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xe8f5e9, 0x1c2b1f, 0.7);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);
    hemiLightRef.current = hemiLight;

    const dirLight = new THREE.DirectionalLight(0xfff3d6, 2.2);
    dirLight.position.set(6, 12, 5);
    dirLight.castShadow = !isSoftwareGl;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 25;
    dirLight.shadow.camera.left = -3;
    dirLight.shadow.camera.right = 3;
    dirLight.shadow.camera.top = 4.5;
    dirLight.shadow.camera.bottom = -0.5;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);
    dirLightRef.current = dirLight;

    // Ambient fill light for dark areas
    const ambientLight = new THREE.AmbientLight(0x283618, 0.4);
    scene.add(ambientLight);

    // ==========================================
    // PROCEDURAL TEXTURES (Zero 404 dependencies)
    // ==========================================
    // Soil bump & roughness texture
    const soilCanvas = document.createElement('canvas');
    soilCanvas.width = 256;
    soilCanvas.height = 256;
    const soilCtx = soilCanvas.getContext('2d')!;
    soilCtx.fillStyle = '#2b1d0c';
    soilCtx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4000; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const r = Math.random() * 2.5;
      soilCtx.fillStyle = Math.random() > 0.5 ? '#1a1107' : '#3d2810';
      soilCtx.beginPath();
      soilCtx.arc(x, y, r, 0, Math.PI * 2);
      soilCtx.fill();
    }
    const soilTexture = new THREE.CanvasTexture(soilCanvas);
    soilTexture.wrapS = THREE.RepeatWrapping;
    soilTexture.wrapT = THREE.RepeatWrapping;
    soilTexture.repeat.set(4, 4);

    // Leaf vein procedural bump texture
    const leafCanvas = document.createElement('canvas');
    leafCanvas.width = 128;
    leafCanvas.height = 512;
    const leafCtx = leafCanvas.getContext('2d')!;
    leafCtx.fillStyle = '#808080';
    leafCtx.fillRect(0, 0, 128, 512);
    // Draw central midrib
    leafCtx.strokeStyle = '#ffffff';
    leafCtx.lineWidth = 4;
    leafCtx.beginPath();
    leafCtx.moveTo(64, 0);
    leafCtx.lineTo(64, 512);
    leafCtx.stroke();
    // Draw parallel veins
    leafCtx.strokeStyle = '#a0a0a0';
    leafCtx.lineWidth = 1;
    for (let x = 8; x < 128; x += 8) {
      if (x === 64) continue;
      leafCtx.beginPath();
      leafCtx.moveTo(x, 0);
      leafCtx.lineTo(x, 512);
      leafCtx.stroke();
    }
    const leafBumpTexture = new THREE.CanvasTexture(leafCanvas);
    leafBumpTexture.wrapS = THREE.RepeatWrapping;
    leafBumpTexture.wrapT = THREE.RepeatWrapping;
    leafBumpTexture.repeat.set(1, 1);

    // Soft radial contact shadow texture
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const shadowCtx = shadowCanvas.getContext('2d')!;
    const grad = shadowCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.75)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.35)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    shadowCtx.fillStyle = grad;
    shadowCtx.fillRect(0, 0, 256, 256);
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);

    // ==========================================
    // COMPOSITE 3D WHEAT PLANT MODEL (Group of 7 distinct parts)
    // ==========================================
    const plantGroup = new THREE.Group();
    plantGroupRef.current = plantGroup;
    scene.add(plantGroup);

    // 1. Ground Soil Mound / Loam Bed (Base)
    const soilMat = new THREE.MeshStandardMaterial({
      color: 0x3d2714,
      roughness: 0.95,
      metalness: 0.05,
      bumpMap: soilTexture,
      bumpScale: 0.08,
    });
    const soilGeo = new THREE.CylinderGeometry(2.4, 2.7, 0.25, 32);
    const soilMesh = new THREE.Mesh(soilGeo, soilMat);
    soilMesh.position.y = 0.125;
    soilMesh.receiveShadow = !isSoftwareGl;
    plantGroup.add(soilMesh);

    // 2. Soft Contact Shadow Disc
    const contactShadowGeo = new THREE.PlaneGeometry(3.6, 3.6);
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
    });
    const contactShadowMesh = new THREE.Mesh(contactShadowGeo, contactShadowMat);
    contactShadowMesh.rotation.x = -Math.PI / 2;
    contactShadowMesh.position.y = 0.26;
    plantGroup.add(contactShadowMesh);

    // 3. Anchor Crown & Fibrous Root Base (Part 3)
    const rootMat = new THREE.MeshStandardMaterial({
      color: 0x5a432b,
      roughness: 0.9,
      metalness: 0.1,
    });
    const rootCluster = new THREE.Group();
    for (let r = 0; r < 8; r++) {
      const angle = (r / 8) * Math.PI * 2;
      const rootCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0.3, 0),
        new THREE.Vector3(Math.cos(angle) * 0.3, 0.2, Math.sin(angle) * 0.3),
        new THREE.Vector3(Math.cos(angle) * 0.6, 0.1, Math.sin(angle) * 0.6)
      );
      const rootGeo = new THREE.TubeGeometry(rootCurve, 10, 0.02, 6, false);
      const rootMesh = new THREE.Mesh(rootGeo, rootMat);
      rootCluster.add(rootMesh);
    }
    plantGroup.add(rootCluster);

    // 4. Main Culm / Central Stem with Nodes (Part 4)
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(0.04, 1.0, 0.02),
      new THREE.Vector3(-0.03, 1.9, -0.01),
      new THREE.Vector3(0.02, 2.7, 0.03),
      new THREE.Vector3(0, 3.2, 0),
    ]);
    const stemGeo = new THREE.TubeGeometry(stemCurve, 32, 0.045, 12, false);
    const stemMat = new THREE.MeshStandardMaterial({
      color: 0x52792b,
      roughness: 0.65,
      metalness: 0.1,
      bumpMap: leafBumpTexture,
      bumpScale: 0.02,
    });
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    stemMesh.castShadow = !isSoftwareGl;
    stemMesh.receiveShadow = !isSoftwareGl;
    plantGroup.add(stemMesh);

    // Culm Swollen Nodes (Internode Rings)
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x6e943c,
      roughness: 0.7,
      metalness: 0.05,
    });
    [0.9, 1.8, 2.6].forEach((yPos) => {
      const nodeGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.04, 12);
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(0, yPos, 0);
      plantGroup.add(nodeMesh);
    });

    // 5. Arched Foliage Leaves (Part 5 - Ribbon Geometries with dual-sided lighting)
    const leavesList: THREE.Mesh[] = [];
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x48752c,
      roughness: 0.55,
      metalness: 0.08,
      side: THREE.DoubleSide,
      bumpMap: leafBumpTexture,
      bumpScale: 0.04,
    });

    // Create 5 gracefully drooping ribbon leaves
    const leafConfigs = [
      { startY: 0.9, angle: 0.3, len: 1.4, droop: -0.6, width: 0.12 },
      { startY: 1.3, angle: 2.2, len: 1.6, droop: -0.8, width: 0.14 },
      { startY: 1.8, angle: 4.1, len: 1.5, droop: -0.5, width: 0.13 },
      { startY: 2.3, angle: 1.1, len: 1.2, droop: -0.4, width: 0.11 }, // Flag leaf near earhead
      { startY: 2.6, angle: 3.5, len: 0.9, droop: -0.3, width: 0.09 },
    ];

    leafConfigs.forEach((cfg, idx) => {
      const segments = 16;
      const leafPlaneGeo = new THREE.PlaneGeometry(cfg.width, cfg.len, 4, segments);
      const posAttr = leafPlaneGeo.attributes.position;

      // Curve the plane into an organic drooping arch
      for (let i = 0; i < posAttr.count; i++) {
        const y = posAttr.getY(i);
        const normY = (y + cfg.len / 2) / cfg.len; // 0 to 1
        const x = posAttr.getX(i);

        // V-trough curvature cross-section
        const zArch = Math.sin(normY * Math.PI) * 0.18 - Math.pow(normY, 2) * Math.abs(cfg.droop);
        const xTrough = (1 - normY) * x * (1 - Math.abs(x) * 1.5);

        // Taper tip
        posAttr.setX(i, xTrough * (1 - normY * 0.7));
        posAttr.setZ(i, zArch);
      }
      leafPlaneGeo.computeVertexNormals();

      const leafMesh = new THREE.Mesh(leafPlaneGeo, leafMat.clone());
      leafMesh.position.set(0, cfg.startY, 0);
      leafMesh.rotation.y = cfg.angle;
      leafMesh.rotation.x = Math.PI / 4;
      leafMesh.castShadow = !isSoftwareGl;
      leafMesh.receiveShadow = !isSoftwareGl;
      plantGroup.add(leafMesh);
      leavesList.push(leafMesh);
    });
    leavesMeshRef.current = leavesList;

    // 6. Wheat Spikelet / Earhead (Part 6 - Bilateral florets and awns)
    const earheadGroup = new THREE.Group();
    earheadGroupRef.current = earheadGroup;
    earheadGroup.position.set(0, 3.2, 0);
    plantGroup.add(earheadGroup);

    const floretMat = new THREE.MeshStandardMaterial({
      color: 0x8a9a5b,
      roughness: 0.6,
      metalness: 0.1,
    });
    const awnMat = new THREE.MeshStandardMaterial({
      color: 0xa9b876,
      roughness: 0.7,
      metalness: 0.05,
    });

    // 12 alternate bilateral spikelets
    for (let s = 0; s < 12; s++) {
      const yOffset = (s / 12) * 0.75;
      const side = s % 2 === 0 ? 1 : -1;

      // Grain floret
      const floretGeo = new THREE.ConeGeometry(0.045, 0.14, 7);
      const floretMesh = new THREE.Mesh(floretGeo, floretMat);
      floretMesh.position.set(side * 0.04, yOffset, 0);
      floretMesh.rotation.z = side * 0.35;
      floretMesh.castShadow = !isSoftwareGl;
      earheadGroup.add(floretMesh);

      // Long awn / bristle filament
      const awnCurve = new THREE.LineCurve3(
        new THREE.Vector3(side * 0.05, yOffset + 0.07, 0),
        new THREE.Vector3(side * 0.18, yOffset + 0.35, 0)
      );
      const awnGeo = new THREE.TubeGeometry(awnCurve, 4, 0.006, 4, false);
      const awnMesh = new THREE.Mesh(awnGeo, awnMat);
      earheadGroup.add(awnMesh);
    }

    // 7. Interactive Pathology 3D Markers (Pins)
    const markersGroup = new THREE.Group();
    markersGroupRef.current = markersGroup;
    scene.add(markersGroup);

    PATHOLOGY_MARKERS.forEach((marker) => {
      const pinGroup = new THREE.Group();
      pinGroup.position.set(...marker.position);
      pinGroup.userData = { markerId: marker.id };

      // Pin Head (Glowing Sphere)
      const color =
        marker.severity === 'Critical'
          ? 0xef4444
          : marker.severity === 'Warning'
          ? 0xf59e0b
          : 0x10b981;

      const sphereGeo = new THREE.SphereGeometry(0.075, 16, 16);
      const sphereMat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.6,
        roughness: 0.2,
      });
      const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
      pinGroup.add(sphereMesh);

      // Pulsing Outer Ring
      const ringGeo = new THREE.RingGeometry(0.09, 0.12, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      pinGroup.add(ringMesh);

      markersGroup.add(pinGroup);
    });

    // ==========================================
    // RAYCASTING FOR 3D MARKER SELECTION
    // ==========================================
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerDown = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(markersGroup.children, true);

      if (intersects.length > 0) {
        let root = intersects[0].object;
        while (root.parent && root.parent !== markersGroup) {
          root = root.parent;
        }
        const mId = root.userData.markerId;
        const found = PATHOLOGY_MARKERS.find((m) => m.id === mId);
        if (found) {
          setActiveMarker(found);
        }
      }
    };
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);

    // ==========================================
    // ANIMATION LOOP (60FPS with Wind Oscillation)
    // ==========================================
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Damped controls update
      controls.update();

      // Procedural Wind sway on Leaves & Earhead
      const windFactor = windStrength * 0.08;
      if (plantGroupRef.current) {
        // Gentle stem flex
        plantGroupRef.current.rotation.z = Math.sin(elapsedTime * 1.5) * 0.015 * windStrength;
        plantGroupRef.current.rotation.x = Math.cos(elapsedTime * 1.2) * 0.012 * windStrength;
      }

      leavesList.forEach((leaf, idx) => {
        const leafPhase = elapsedTime * 2.2 + idx * 0.8;
        leaf.rotation.x = Math.PI / 4 + Math.sin(leafPhase) * windFactor;
        leaf.rotation.z = Math.cos(leafPhase * 0.7) * (windFactor * 0.5);
      });

      if (earheadGroupRef.current) {
        earheadGroupRef.current.rotation.z = Math.sin(elapsedTime * 1.8) * 0.04 * windStrength;
      }

      // Animate Marker Pulse Rings
      if (markersGroupRef.current) {
        markersGroupRef.current.children.forEach((child) => {
          const ring = child.children[1];
          if (ring) {
            const scale = 1 + Math.sin(elapsedTime * 4) * 0.25;
            ring.scale.set(scale, scale, scale);
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // ==========================================
    // RESIZE LISTENER
    // ==========================================
    const handleResize = () => {
      if (!mountRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.dispose();
      soilGeo.dispose();
      soilMat.dispose();
      contactShadowGeo.dispose();
      contactShadowMat.dispose();
      stemGeo.dispose();
      stemMat.dispose();
    };
  }, []);

  // Update Lighting Presets
  useEffect(() => {
    if (!dirLightRef.current || !hemiLightRef.current || !sceneRef.current) return;

    if (lightingPreset === 'golden') {
      dirLightRef.current.color.setHex(0xffaa55);
      dirLightRef.current.intensity = 2.4;
      dirLightRef.current.position.set(7, 6, 5);
      hemiLightRef.current.color.setHex(0xffe4cc);
      hemiLightRef.current.groundColor.setHex(0x2a1a08);
      sceneRef.current.background = new THREE.Color(0x1a150e);
      sceneRef.current.fog = new THREE.FogExp2(0x1a150e, 0.04);
    } else if (lightingPreset === 'noon') {
      dirLightRef.current.color.setHex(0xffffff);
      dirLightRef.current.intensity = 2.6;
      dirLightRef.current.position.set(2, 14, 2);
      hemiLightRef.current.color.setHex(0xe8f5e9);
      hemiLightRef.current.groundColor.setHex(0x1c2b1f);
      sceneRef.current.background = new THREE.Color(0x131a15);
      sceneRef.current.fog = new THREE.FogExp2(0x131a15, 0.045);
    } else if (lightingPreset === 'overcast') {
      dirLightRef.current.color.setHex(0xc2d1d9);
      dirLightRef.current.intensity = 1.4;
      dirLightRef.current.position.set(4, 10, 4);
      hemiLightRef.current.color.setHex(0xb0bec5);
      hemiLightRef.current.groundColor.setHex(0x263238);
      sceneRef.current.background = new THREE.Color(0x1a1e21);
      sceneRef.current.fog = new THREE.FogExp2(0x1a1e21, 0.05);
    } else if (lightingPreset === 'night') {
      dirLightRef.current.color.setHex(0x60a5fa);
      dirLightRef.current.intensity = 0.8;
      dirLightRef.current.position.set(-5, 8, -4);
      hemiLightRef.current.color.setHex(0x1e3a8a);
      hemiLightRef.current.groundColor.setHex(0x0a0e17);
      sceneRef.current.background = new THREE.Color(0x0a0e17);
      sceneRef.current.fog = new THREE.FogExp2(0x0a0e17, 0.06);
    }
  }, [lightingPreset]);

  // Update Growth Stage Palette
  useEffect(() => {
    if (!leavesMeshRef.current || !earheadGroupRef.current) return;

    let leafColor = 0x48752c;
    let spikeColor = 0x8a9a5b;

    if (growthStage === 'tillering') {
      leafColor = 0x2e7d32; // Lush vegetative green
      spikeColor = 0x4caf50;
    } else if (growthStage === 'heading') {
      leafColor = 0x48752c; // Deep mature foliage
      spikeColor = 0x8a9a5b;
    } else if (growthStage === 'ripe') {
      leafColor = 0xbdb76b; // Golden drying straw
      spikeColor = 0xd4af37; // Golden ripe wheat
    }

    leavesMeshRef.current.forEach((m) => {
      (m.material as THREE.MeshStandardMaterial).color.setHex(leafColor);
    });

    earheadGroupRef.current.children.forEach((c) => {
      if ((c as THREE.Mesh).material) {
        ((c as THREE.Mesh).material as THREE.MeshStandardMaterial).color.setHex(spikeColor);
      }
    });
  }, [growthStage]);

  // Toggle Pathology Pins visibility
  useEffect(() => {
    if (markersGroupRef.current) {
      markersGroupRef.current.visible = showPathologyPins;
    }
  }, [showPathologyPins]);

  // Smooth Camera Presets
  const setCameraPreset = (preset: 'overview' | 'earhead' | 'leaf' | 'root') => {
    setSelectedCameraView(preset);
    if (!cameraRef.current || !controlsRef.current) return;

    if (preset === 'overview') {
      cameraRef.current.position.set(0, 2.5, 6.2);
      controlsRef.current.target.set(0, 1.8, 0);
    } else if (preset === 'earhead') {
      cameraRef.current.position.set(0.6, 3.5, 1.8);
      controlsRef.current.target.set(0, 3.2, 0);
    } else if (preset === 'leaf') {
      cameraRef.current.position.set(1.4, 2.3, 1.8);
      controlsRef.current.target.set(0.65, 2.1, 0.4);
    } else if (preset === 'root') {
      cameraRef.current.position.set(1.2, 0.8, 2.0);
      controlsRef.current.target.set(0, 0.3, 0);
    }
  };

  return (
    <div className="relative w-full h-[calc(100vh-4.75rem)] bg-gray-950 overflow-hidden select-none">
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Top HUD Overlay (Viewport-first) */}
      <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center space-x-2.5 pointer-events-auto bg-gray-900/90 border border-emerald-500/40 px-3.5 py-2 rounded-2xl shadow-xl backdrop-blur-xs">
          <div className="w-8 h-8 rounded-xl bg-emerald-600/30 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
            <Rotate3d className="w-4 h-4 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-sm text-white tracking-tight">
                3D Crop Plant & Pathology Inspector
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                PBR THREE.JS STUDIO
              </span>
            </div>
            <p className="text-[11px] text-gray-400">
              Interactive procedural wheat plant • Drag to rotate • Scroll to zoom
            </p>
          </div>
        </div>

        {/* Camera Preset Quick Buttons */}
        <div className="hidden sm:flex items-center space-x-1.5 pointer-events-auto bg-gray-900/90 border border-white/10 p-1.5 rounded-2xl shadow-xl">
          <button
            onClick={() => setCameraPreset('overview')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCameraView === 'overview'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setCameraPreset('earhead')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCameraView === 'earhead'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Spikelet Head
          </button>
          <button
            onClick={() => setCameraPreset('leaf')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCameraView === 'leaf'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Rust Lesion
          </button>
          <button
            onClick={() => setCameraPreset('root')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCameraView === 'root'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Crown Root
          </button>
        </div>
      </div>

      {/* Floating Pathology Marker Card (Left Side) */}
      {activeMarker && (
        <div className="absolute top-20 left-4 z-20 max-w-sm w-full bg-gray-900/95 border border-emerald-500/40 rounded-3xl p-5 shadow-2xl text-white space-y-3 pointer-events-auto animate-fade-in">
          <div className="flex items-start justify-between">
            <div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider inline-block ${
                  activeMarker.severity === 'Critical'
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : activeMarker.severity === 'Warning'
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}
              >
                {activeMarker.severity} Diagnostic Point
              </span>
              <h3 className="text-base font-extrabold text-white mt-1">
                {activeMarker.name}
              </h3>
              <p className="text-[11px] text-gray-400 font-mono">Location: {activeMarker.part}</p>
            </div>
            <button
              onClick={() => setActiveMarker(null)}
              className="text-gray-500 hover:text-white text-xs p-1"
            >
              ✕
            </button>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed bg-black/40 p-3 rounded-2xl border border-white/5">
            {activeMarker.description}
          </p>

          <div className="p-3 bg-emerald-950/60 rounded-2xl border border-emerald-500/30 text-xs space-y-1">
            <span className="font-bold text-emerald-300 block">KVK / ICAR Remediation:</span>
            <p className="text-emerald-100 text-[11px] leading-relaxed">
              {activeMarker.recommendation}
            </p>
          </div>

          {/* Action Row */}
          <div className="flex items-center space-x-2 pt-1">
            {onConsultAI && (
              <button
                onClick={() =>
                  onConsultAI(
                    `In the 3D Crop Lab, I inspected ${activeMarker.name} on the ${activeMarker.part}. Please give detailed chemical & cultural management guidelines.`
                  )
                }
                className="flex-1 py-1.5 px-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-[11px] font-bold transition-colors text-center"
              >
                Ask Assistant
              </button>
            )}
            {onTriggerEscalation && activeMarker.severity !== 'Healthy' && (
              <button
                onClick={() => onTriggerEscalation(activeMarker.part, activeMarker.name)}
                className="flex-1 py-1.5 px-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-[11px] font-bold transition-colors text-center"
              >
                Escalate to Expert
              </button>
            )}
          </div>
        </div>
      )}

      {/* Collapsible Floating Control Dock (Bottom-Right, <=15% footprint) */}
      <div className="absolute bottom-4 right-4 z-20 max-w-xs w-full bg-gray-900/95 border border-white/15 rounded-3xl shadow-2xl text-white overflow-hidden pointer-events-auto">
        {/* Dock Header */}
        <div
          onClick={() => setIsDockCollapsed(!isDockCollapsed)}
          className="px-4 py-3 bg-gray-800/90 border-b border-white/10 flex items-center justify-between cursor-pointer"
        >
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
            <Sliders className="w-3.5 h-3.5" />
            <span>3D Scene & Lighting Controls</span>
          </div>
          {isDockCollapsed ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </div>

        {/* Dock Body */}
        {!isDockCollapsed && (
          <div className="p-4 space-y-4 text-xs">
            {/* Sun & Lighting Mode */}
            <div className="space-y-1.5">
              <label className="text-[11px] text-gray-400 font-semibold block">
                Atmosphere & Sunlight:
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => setLightingPreset('golden')}
                  className={`px-2.5 py-1.5 rounded-xl font-bold transition-all ${
                    lightingPreset === 'golden'
                      ? 'bg-amber-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  Golden Sunrise
                </button>
                <button
                  onClick={() => setLightingPreset('noon')}
                  className={`px-2.5 py-1.5 rounded-xl font-bold transition-all ${
                    lightingPreset === 'noon'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  Midday Noon
                </button>
                <button
                  onClick={() => setLightingPreset('overcast')}
                  className={`px-2.5 py-1.5 rounded-xl font-bold transition-all ${
                    lightingPreset === 'overcast'
                      ? 'bg-gray-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  Cloudy Diffuse
                </button>
                <button
                  onClick={() => setLightingPreset('night')}
                  className={`px-2.5 py-1.5 rounded-xl font-bold transition-all ${
                    lightingPreset === 'night'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  Night Field
                </button>
              </div>
            </div>

            {/* Growth Stage Selector */}
            <div className="space-y-1.5">
              <label className="text-[11px] text-gray-400 font-semibold block">
                Crop Phenology / Growth Stage:
              </label>
              <div className="grid grid-cols-3 gap-1">
                <button
                  onClick={() => setGrowthStage('tillering')}
                  className={`py-1 rounded-xl text-[11px] font-bold transition-all ${
                    growthStage === 'tillering'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-gray-800 text-gray-300'
                  }`}
                >
                  Tillering
                </button>
                <button
                  onClick={() => setGrowthStage('heading')}
                  className={`py-1 rounded-xl text-[11px] font-bold transition-all ${
                    growthStage === 'heading'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-gray-800 text-gray-300'
                  }`}
                >
                  Heading
                </button>
                <button
                  onClick={() => setGrowthStage('ripe')}
                  className={`py-1 rounded-xl text-[11px] font-bold transition-all ${
                    growthStage === 'ripe'
                      ? 'bg-amber-700 text-white'
                      : 'bg-gray-800 text-gray-300'
                  }`}
                >
                  Harvest
                </button>
              </div>
            </div>

            {/* Wind Intensity Slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-gray-400 flex items-center space-x-1">
                  <Wind className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Field Wind Speed:</span>
                </span>
                <span className="font-mono text-emerald-300">{windStrength.toFixed(1)} m/s</span>
              </div>
              <input
                type="range"
                min="0"
                max="3"
                step="0.2"
                value={windStrength}
                onChange={(e) => setWindStrength(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* Diagnostic Pins Toggle */}
            <label className="flex items-center space-x-2.5 cursor-pointer pt-1 border-t border-white/10">
              <input
                type="checkbox"
                checked={showPathologyPins}
                onChange={(e) => setShowPathologyPins(e.target.checked)}
                className="rounded accent-emerald-500 w-4 h-4 cursor-pointer"
              />
              <span className="text-gray-300 text-xs font-semibold">
                Show 3D Pathology Inspection Pins
              </span>
            </label>
          </div>
        )}
      </div>
    </div>
  );
};
