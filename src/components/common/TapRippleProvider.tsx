import React, { useState, useEffect, useCallback } from 'react';

interface RipplePoint {
  id: number;
  x: number;
  y: number;
  color: string;
}

interface TapRippleProviderProps {
  children: React.ReactNode;
}

/**
 * Global Tap/Click Ripple Provider
 * Spawns organic, fluid expanding ripples at exact touch/click coordinates
 * giving farmers and users delightful, tactile feedback on all devices.
 */
export const TapRippleProvider: React.FC<TapRippleProviderProps> = ({ children }) => {
  const [ripples, setRipples] = useState<RipplePoint[]>([]);

  const handlePointerDown = useCallback((e: PointerEvent) => {
    // Exclude interactions on range sliders or fast drag elements if needed
    const target = e.target as HTMLElement | null;
    if (target?.tagName === 'INPUT' && (target as HTMLInputElement).type === 'range') {
      return;
    }

    // Determine color based on context (defaulting to lush emerald with subtle sun-gold hue)
    const isAmberTarget = target?.closest('.bg-amber-500, .bg-amber-600, .text-amber-600');
    const color = isAmberTarget
      ? 'rgba(245, 158, 11, 0.45)'
      : 'rgba(16, 185, 129, 0.45)';

    const newRipple: RipplePoint = {
      id: Date.now() + Math.random(),
      x: e.clientX,
      y: e.clientY,
      color,
    };

    setRipples((prev) => [...prev.slice(-12), newRipple]);

    // Optional haptic vibration on mobile
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(8);
      } catch (err) {
        // Ignored if user hasn't interacted or unsupported
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [handlePointerDown]);

  const removeRipple = (id: number) => {
    setRipples((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <>
      {children}

      {/* Ripple Animation Overlay */}
      <div className="fixed inset-0 pointer-events-none z-9999 overflow-hidden">
        {ripples.map((ripple) => (
          <div
            key={ripple.id}
            onAnimationEnd={() => removeRipple(ripple.id)}
            style={{
              left: ripple.x,
              top: ripple.y,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute rounded-full"
          >
            {/* Primary expanding wave */}
            <span
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full animate-tap-wave"
              style={{
                borderColor: ripple.color,
                boxShadow: `0 0 16px ${ripple.color}`,
              }}
            />
            {/* Secondary concentric subtle glow */}
            <span
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full animate-tap-glow"
              style={{
                backgroundColor: ripple.color,
              }}
            />
          </div>
        ))}
      </div>
    </>
  );
};
