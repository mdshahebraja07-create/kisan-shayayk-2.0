import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CloudRain,
  Sun,
  Flame,
  Wind,
  Droplets,
  Thermometer,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Compass,
  Navigation,
  RefreshCw,
  Bell,
  BellRing,
  Volume2,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  Info,
  Layers,
  Sprout,
  Waves
} from 'lucide-react';
import { AgriWeatherData, AgriWeatherAlert, AgriLocation } from '../types/weather';
import { MAJOR_AGRI_LOCATIONS } from '../config/agriLocations';
import { LanguageConfig } from '../types/languages';
import { saveCachedWeather, getCachedWeather } from '../utils/offlineStorage';

interface AgriWeatherTrackerProps {
  currentLanguage: LanguageConfig;
  onAskAIAboutWeather: (query: string) => void;
}

export const AgriWeatherTracker: React.FC<AgriWeatherTrackerProps> = ({
  currentLanguage,
  onAskAIAboutWeather,
}) => {
  const [selectedLocation, setSelectedLocation] = useState<AgriLocation>(MAJOR_AGRI_LOCATIONS[0]);
  const [weatherData, setWeatherData] = useState<AgriWeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [selectedCropFilter, setSelectedCropFilter] = useState('Wheat');
  const [activeTab, setActiveTab] = useState<'overview' | 'hourly' | 'daily' | 'advisory'>('overview');

  // AI Advisory state
  const [aiAdvisory, setAiAdvisory] = useState<string | null>(null);
  const [isGeneratingAdvisory, setIsGeneratingAdvisory] = useState(false);

  // Fetch weather data for currently selected coordinates with offline caching
  const fetchWeather = async (loc: AgriLocation) => {
    setIsLoading(true);
    setLocationError(null);
    try {
      const res = await fetch(
        `/api/weather?lat=${loc.latitude}&lon=${loc.longitude}&district=${encodeURIComponent(
          loc.district
        )}&state=${encodeURIComponent(loc.state)}&zone=${encodeURIComponent(loc.zone)}`
      );
      if (!res.ok) throw new Error('Failed to load agricultural weather');
      const data: AgriWeatherData = await res.json();
      setWeatherData(data);
      saveCachedWeather(data);

      // Trigger browser notification if user allowed and severe heatwave or rain alert exists
      if (notificationsEnabled && 'Notification' in window && Notification.permission === 'granted') {
        const criticalAlert = data.alerts.find((a) => a.severity === 'Critical' || a.type === 'rain' || a.type === 'heatwave');
        if (criticalAlert) {
          new Notification(`[Kisan Sahayak AI] ${criticalAlert.title}`, {
            body: `${loc.district}: ${criticalAlert.message}`,
            icon: '/pwa-192x192.svg',
          });
        }
      }
    } catch (err: any) {
      console.warn('Weather fetch failed, falling back to cached forecast:', err);
      const cached = getCachedWeather();
      if (cached) {
        setWeatherData(cached.data);
        const timeStr = new Date(cached.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setLocationError(`Offline Mode: Displaying cached radar advisory (saved at ${timeStr}).`);
      } else {
        setLocationError('Offline: Live weather feed unreachable. Connect to network to refresh radar.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(selectedLocation);
  }, [selectedLocation]);

  // Request browser notification permissions
  const handleToggleNotifications = async () => {
    if (!('Notification' in window)) {
      alert('Browser notifications are not supported on this device.');
      return;
    }
    if (Notification.permission === 'granted') {
      setNotificationsEnabled(!notificationsEnabled);
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      setNotificationsEnabled(true);
      new Notification('Kisan Sahayak Agri-Weather Alerts Enabled', {
        body: `You will receive proactive notifications for rainstorms and heatwaves in ${selectedLocation.district}.`,
      });
    }
  };

  // Browser Geolocation Detection
  const handleDetectGPSLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('GPS geolocation is not supported by your browser.');
      return;
    }
    setIsDetectingLocation(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        // Attempt reverse geocoding or match nearest Indian district
        let nearestLoc = MAJOR_AGRI_LOCATIONS[0];
        let minDistance = Infinity;

        for (const loc of MAJOR_AGRI_LOCATIONS) {
          const dist = Math.hypot(loc.latitude - latitude, loc.longitude - longitude);
          if (dist < minDistance) {
            minDistance = dist;
            nearestLoc = loc;
          }
        }

        const customLoc: AgriLocation = {
          district: `${nearestLoc.district} (GPS Farm Location)`,
          state: nearestLoc.state,
          latitude: parseFloat(latitude.toFixed(4)),
          longitude: parseFloat(longitude.toFixed(4)),
          zone: nearestLoc.zone,
          majorCrops: nearestLoc.majorCrops,
        };

        setSelectedLocation(customLoc);
        setIsDetectingLocation(false);
      },
      (err) => {
        console.warn('Geolocation error:', err);
        setIsDetectingLocation(false);
        setLocationError('GPS access was denied or timed out. Please select your district from the dropdown.');
      },
      { timeout: 8000 }
    );
  };

  // Text-To-Speech alert playback in farmer's selected language
  const speakAlert = (alertText: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(alertText);
      utterance.lang = currentLanguage.code;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Generate AI Agro-Meteorological Advisory
  const handleGenerateAiAdvisory = async () => {
    if (!weatherData) return;
    setIsGeneratingAdvisory(true);
    try {
      const res = await fetch('/api/weather/advisory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weatherSummary: {
            temperature: weatherData.current.temperature,
            humidity: weatherData.current.humidity,
            windSpeed: weatherData.current.windSpeedKmH,
            soilMoisture: weatherData.current.soilMoisturePercent,
            condition: weatherData.current.conditionText,
            et0: weatherData.todayAgriIndices.evapotranspirationEt0,
            sprayStatus: weatherData.todayAgriIndices.sprayWindowStatus,
            upcomingRain: weatherData.dailyForecast[0]?.precipProbMax,
          },
          district: selectedLocation.district,
          state: selectedLocation.state,
          crops: selectedCropFilter,
          language: currentLanguage.name,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setAiAdvisory(data.advisory);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingAdvisory(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 select-none">
      {/* Top Banner with Location Detection & Notification Controls */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-950 via-emerald-950 to-stone-950 p-6 sm:p-8 text-white shadow-2xl border border-sky-500/30">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold border border-sky-400/40 flex items-center space-x-1.5 backdrop-blur-xs">
                <CloudRain className="w-3.5 h-3.5" />
                <span>Agricultural Climate & Proactive Weather Intelligence</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-medium border border-emerald-400/30">
                ICAR / FAO-56 Evapotranspiration
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Farm Weather & Early Warning Radar
            </h1>
            <p className="text-sm text-gray-300 leading-relaxed">
              Track local agricultural weather, soil moisture, spraying windows, and receive proactive alerts before upcoming heatwaves or heavy downpours hit your fields.
            </p>
          </div>

          {/* Location Selector & GPS Detect Button */}
          <div className="bg-stone-900/90 p-3 sm:p-4 rounded-2xl border border-sky-500/30 backdrop-blur-md space-y-3 min-w-[280px]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400 font-semibold flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>Farm District / Zone:</span>
              </span>
              <button
                onClick={handleDetectGPSLocation}
                disabled={isDetectingLocation}
                className="text-[11px] font-bold text-sky-300 hover:text-sky-200 flex items-center space-x-1 cursor-pointer disabled:opacity-50"
                title="Use device GPS to locate closest agricultural zone"
              >
                <Navigation className={`w-3 h-3 ${isDetectingLocation ? 'animate-spin' : ''}`} />
                <span>{isDetectingLocation ? 'Locating...' : 'Detect GPS'}</span>
              </button>
            </div>

            {/* District Dropdown */}
            <select
              value={selectedLocation.district}
              onChange={(e) => {
                const found = MAJOR_AGRI_LOCATIONS.find((l) => l.district === e.target.value);
                if (found) setSelectedLocation(found);
              }}
              className="w-full bg-stone-800 text-white border border-stone-700 rounded-xl px-3 py-2 text-xs font-bold focus:outline-hidden focus:border-sky-400 cursor-pointer"
            >
              {MAJOR_AGRI_LOCATIONS.map((loc) => (
                <option key={loc.district} value={loc.district}>
                  {loc.district}, {loc.state} ({loc.zone})
                </option>
              ))}
            </select>

            {/* Notification Toggle Button */}
            <button
              onClick={handleToggleNotifications}
              className={`w-full py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                notificationsEnabled
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40'
                  : 'bg-stone-800 text-gray-300 hover:bg-stone-700'
              }`}
            >
              {notificationsEnabled ? (
                <>
                  <BellRing className="w-3.5 h-3.5 text-yellow-300 animate-bounce" />
                  <span>Proactive Alerts Enabled</span>
                </>
              ) : (
                <>
                  <Bell className="w-3.5 h-3.5 text-gray-400" />
                  <span>Enable Push Notifications</span>
                </>
              )}
            </button>
          </div>
        </div>

        {locationError && (
          <div className="mt-4 p-3 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{locationError}</span>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* PROACTIVE AGRICULTURAL ALERTS (RAIN / HEATWAVE / SPRAYING HAZARD)         */}
      {/* ========================================================================= */}
      {weatherData && weatherData.alerts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            <h2 className="text-lg font-black text-gray-900">
              Proactive Farm Climate Warnings ({selectedLocation.district})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weatherData.alerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-5 rounded-3xl border shadow-lg relative overflow-hidden flex flex-col justify-between ${
                  alert.severity === 'Critical'
                    ? 'bg-red-50 border-red-300 text-red-950'
                    : alert.type === 'heatwave'
                    ? 'bg-amber-50 border-amber-300 text-amber-950'
                    : 'bg-sky-50 border-sky-300 text-sky-950'
                }`}
              >
                {/* Decorative background watermark icon */}
                <div className="absolute -right-4 -bottom-4 opacity-10 pointer-events-none">
                  {alert.type === 'heatwave' ? (
                    <Flame className="w-32 h-32" />
                  ) : alert.type === 'rain' ? (
                    <CloudRain className="w-32 h-32" />
                  ) : (
                    <ShieldAlert className="w-32 h-32" />
                  )}
                </div>

                <div className="space-y-3 relative z-10">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`p-2 rounded-2xl ${
                          alert.severity === 'Critical'
                            ? 'bg-red-600 text-white'
                            : alert.type === 'heatwave'
                            ? 'bg-amber-600 text-white'
                            : 'bg-sky-600 text-white'
                        }`}
                      >
                        {alert.type === 'heatwave' ? (
                          <Flame className="w-5 h-5" />
                        ) : alert.type === 'rain' ? (
                          <CloudRain className="w-5 h-5" />
                        ) : (
                          <ShieldAlert className="w-5 h-5" />
                        )}
                      </span>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                              alert.severity === 'Critical'
                                ? 'bg-red-200 text-red-900'
                                : 'bg-amber-200 text-amber-900'
                            }`}
                          >
                            {alert.severity} Alert
                          </span>
                          <span className="text-[11px] font-mono text-gray-600">
                            {alert.timing}
                          </span>
                        </div>
                        <h3 className="text-base font-black leading-tight mt-0.5">
                          {alert.title}
                        </h3>
                        <p className="text-xs font-semibold text-gray-600">
                          {alert.hindiTitle}
                        </p>
                      </div>
                    </div>

                    {/* Audio read-aloud button */}
                    <button
                      onClick={() => speakAlert(`${alert.hindiTitle}. ${alert.hindiMessage}`)}
                      className="p-2 rounded-xl bg-white hover:bg-stone-100 text-gray-700 shadow-xs border border-stone-200 transition-colors"
                      title="Listen to this alert in your language"
                    >
                      <Volume2 className="w-4 h-4 text-emerald-700" />
                    </button>
                  </div>

                  <p className="text-xs leading-relaxed text-gray-800 bg-white/70 p-3 rounded-2xl border border-white/60">
                    {alert.message}
                  </p>

                  {/* Immediate Action Steps */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-bold text-gray-700 uppercase tracking-wider block">
                      Recommended Preventive Actions:
                    </span>
                    <ul className="space-y-1">
                      {alert.actionSteps.map((step, sIdx) => (
                        <li key={sIdx} className="text-xs flex items-start space-x-2 text-gray-900">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Consult Assistant button */}
                <button
                  onClick={() =>
                    onAskAIAboutWeather(
                      `मेरे क्षेत्र (${selectedLocation.district}) में मौसम विभाग द्वारा "${alert.title}" की चेतावनी जारी की गई है। इस स्थिति में ${selectedCropFilter} की फसल को नुकसान से बचाने के लिए तुरंत क्या उपाय करने चाहिए?`
                    )
                  }
                  className="mt-4 w-full py-2 px-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors shadow-sm cursor-pointer"
                >
                  <span>Ask Assistant About This Warning</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* REAL-TIME METEOROLOGICAL & SOIL SENSOR METRICS                             */}
      {/* ========================================================================= */}
      {weatherData && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Weather Card */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                    Live Agrometeorological Observation
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                    {selectedLocation.district}, {selectedLocation.state}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Agro-Zone: {selectedLocation.zone} • Updated at {weatherData.lastUpdated}
                  </p>
                </div>

                <button
                  onClick={() => fetchWeather(selectedLocation)}
                  disabled={isLoading}
                  className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-gray-700 transition-colors cursor-pointer"
                  title="Refresh live weather feed"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {/* Big Temperature & Condition Display */}
              <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 rounded-3xl bg-radial from-amber-400/20 to-sky-500/10 border border-amber-300/40 flex items-center justify-center shadow-lg">
                    {weatherData.current.temperature >= 38 ? (
                      <Flame className="w-10 h-10 text-amber-500 animate-pulse" />
                    ) : weatherData.current.precipitationMm > 0 ? (
                      <CloudRain className="w-10 h-10 text-sky-600 animate-bounce" />
                    ) : (
                      <Sun className="w-10 h-10 text-amber-500" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-5xl font-black text-gray-900 tracking-tight">
                        {weatherData.current.temperature}°C
                      </span>
                      <span className="text-sm font-semibold text-gray-500">
                        Feels like {weatherData.current.feelsLike}°C
                      </span>
                    </div>
                    <span className="text-sm font-bold text-gray-800 block mt-1">
                      {weatherData.current.conditionText}
                    </span>
                  </div>
                </div>

                {/* Day High / Low and Rain Prob */}
                <div className="flex items-center space-x-6 sm:border-l sm:border-stone-200 sm:pl-6">
                  <div>
                    <span className="text-[11px] font-bold text-gray-500 block uppercase">Today's Range</span>
                    <span className="text-base font-extrabold text-gray-900">
                      {weatherData.dailyForecast[0]?.tempMax}° / {weatherData.dailyForecast[0]?.tempMin}°C
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-gray-500 block uppercase">Rain Chance</span>
                    <span className="text-base font-extrabold text-sky-700">
                      {weatherData.dailyForecast[0]?.precipProbMax}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Sensor Grid (Humidity, Wind, Soil Temp, Soil Moisture) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-stone-100">
                {/* Relative Humidity */}
                <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100 space-y-1">
                  <div className="flex items-center space-x-1.5 text-sky-800 text-xs font-semibold">
                    <Droplets className="w-4 h-4 text-sky-600" />
                    <span>Relative Humidity</span>
                  </div>
                  <div className="text-xl font-black text-sky-950">
                    {weatherData.current.humidity}%
                  </div>
                  <span className="text-[10px] text-sky-700 block">
                    {weatherData.current.humidity > 75 ? 'High (Fungal Spore Risk)' : 'Normal Transpiration'}
                  </span>
                </div>

                {/* Wind Speed & Direction */}
                <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
                  <div className="flex items-center space-x-1.5 text-stone-800 text-xs font-semibold">
                    <Wind className="w-4 h-4 text-emerald-600" />
                    <span>Canopy Wind</span>
                  </div>
                  <div className="text-xl font-black text-stone-900">
                    {weatherData.current.windSpeedKmH} <span className="text-xs font-normal">km/h</span>
                  </div>
                  <span className="text-[10px] text-gray-500 block">
                    {weatherData.current.windSpeedKmH < 15 ? 'Safe for Sprays' : 'High Drift Risk'}
                  </span>
                </div>

                {/* Soil Temperature */}
                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-100 space-y-1">
                  <div className="flex items-center space-x-1.5 text-amber-900 text-xs font-semibold">
                    <Thermometer className="w-4 h-4 text-amber-600" />
                    <span>Soil Temp (0-7cm)</span>
                  </div>
                  <div className="text-xl font-black text-amber-950">
                    {weatherData.current.soilTempC}°C
                  </div>
                  <span className="text-[10px] text-amber-800 block">
                    {weatherData.current.soilTempC > 32 ? 'High Root Heat Stress' : 'Favorable Microbial Activity'}
                  </span>
                </div>

                {/* Soil Moisture */}
                <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-1">
                  <div className="flex items-center space-x-1.5 text-emerald-900 text-xs font-semibold">
                    <Waves className="w-4 h-4 text-emerald-600" />
                    <span>Soil Moisture</span>
                  </div>
                  <div className="text-xl font-black text-emerald-950">
                    {weatherData.current.soilMoisturePercent}%
                  </div>
                  <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden mt-1">
                    <div
                      className={`h-full rounded-full ${
                        weatherData.current.soilMoisturePercent < 30
                          ? 'bg-amber-500'
                          : weatherData.current.soilMoisturePercent > 70
                          ? 'bg-blue-600'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${weatherData.current.soilMoisturePercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Navigation Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-100">
              <div className="flex items-center space-x-1 bg-stone-100 p-1 rounded-xl">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'overview' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-600'
                  }`}
                >
                  Agri Indices
                </button>
                <button
                  onClick={() => setActiveTab('hourly')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'hourly' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-600'
                  }`}
                >
                  Hourly Spraying
                </button>
                <button
                  onClick={() => setActiveTab('daily')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'daily' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-600'
                  }`}
                >
                  7-Day Forecast
                </button>
              </div>

              <button
                onClick={() =>
                  onAskAIAboutWeather(
                    `कृपया ${selectedLocation.district} के आज के मौसम (${weatherData.current.temperature}°C, नमी ${weatherData.current.humidity}%, हवा ${weatherData.current.windSpeedKmH} km/h) के अनुसार कृषि सलाह दें।`
                  )
                }
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-xs"
              >
                <span>Ask AI in {currentLanguage.nativeName}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Farm Decision Engine Card */}
          <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-800 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <Sprout className="w-4 h-4" />
                </span>
                <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">
                  Farm Decision Engine (Today)
                </h4>
              </div>

              {/* 1. Spray Window Card */}
              <div className="p-4 rounded-2xl bg-stone-800/80 border border-stone-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-semibold">Agrochemical Spray Window</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                      weatherData.todayAgriIndices.sprayWindowStatus === 'Optimal'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : weatherData.todayAgriIndices.sprayWindowStatus === 'Caution'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-red-500/20 text-red-400 border border-red-500/40'
                    }`}
                  >
                    {weatherData.todayAgriIndices.sprayWindowStatus}
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-snug">
                  {weatherData.todayAgriIndices.sprayWindowReason}
                </p>
              </div>

              {/* 2. Irrigation Advice */}
              <div className="p-4 rounded-2xl bg-stone-800/80 border border-stone-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-semibold">Irrigation (FAO-56 ET0)</span>
                  <span className="text-xs font-mono text-sky-400">
                    ET0: {weatherData.todayAgriIndices.evapotranspirationEt0} mm/day
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-extrabold text-sky-300">
                  <Droplets className="w-4 h-4 text-sky-400" />
                  <span>{weatherData.todayAgriIndices.irrigationRecommendation}</span>
                </div>
                <p className="text-[11px] text-gray-400">
                  Calculated based on solar radiation, crop transpiration, and 48-hour rain likelihood.
                </p>
              </div>

              {/* 3. Heat & Disease Stress Indices */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-xl bg-stone-800/50 border border-stone-700/60">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold block">Thermal Stress</span>
                  <span
                    className={`text-xs font-black ${
                      weatherData.todayAgriIndices.heatStressIndex.includes('Heatwave') ||
                      weatherData.todayAgriIndices.heatStressIndex.includes('Extreme')
                        ? 'text-red-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {weatherData.todayAgriIndices.heatStressIndex}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-stone-800/50 border border-stone-700/60">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold block">Pathogen Spore Risk</span>
                  <span
                    className={`text-xs font-black ${
                      weatherData.todayAgriIndices.foliarDiseaseRisk.includes('High')
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {weatherData.todayAgriIndices.foliarDiseaseRisk}
                  </span>
                </div>
              </div>
            </div>

            {/* AI Advisory Generator Button */}
            <div className="space-y-2 pt-2 border-t border-stone-800">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Crop Focus:</span>
                <select
                  value={selectedCropFilter}
                  onChange={(e) => setSelectedCropFilter(e.target.value)}
                  className="bg-stone-800 text-xs font-bold text-white rounded-lg px-2 py-1 border border-stone-700"
                >
                  {selectedLocation.majorCrops.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleGenerateAiAdvisory}
                disabled={isGeneratingAdvisory}
                className="w-full py-2.5 px-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-emerald-900/40 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className={`w-3.5 h-3.5 ${isGeneratingAdvisory ? 'animate-spin' : ''}`} />
                <span>
                  {isGeneratingAdvisory ? 'Generating ICAR Advisory...' : `Generate AI Advisory for ${selectedCropFilter}`}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* AI GENERATED AGRO-METEOROLOGICAL ADVISORY CARD                             */}
      {/* ========================================================================= */}
      {aiAdvisory && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-950 to-stone-950 text-white border border-emerald-500/40 shadow-2xl space-y-4"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/30">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-emerald-300 font-bold block">
                  Gemini 3.8 Flash • ICAR Agro-Advisory Bulletin
                </span>
                <h3 className="text-lg font-black text-white">
                  Custom Farm Weather Advisory for {selectedCropFilter} ({selectedLocation.district})
                </h3>
              </div>
            </div>

            <button
              onClick={() => speakAlert(aiAdvisory)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Read aloud advisory"
            >
              <Volume2 className="w-4 h-4 text-emerald-300" />
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-xs sm:text-sm leading-relaxed text-emerald-100 whitespace-pre-line font-medium">
            {aiAdvisory}
          </div>

          <div className="flex items-center justify-end">
            <button
              onClick={() =>
                onAskAIAboutWeather(
                  `Regarding the agro-weather advisory for ${selectedCropFilter} in ${selectedLocation.district}: "${aiAdvisory.slice(0, 150)}..." What additional organic treatments can I apply?`
                )
              }
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1"
            >
              <span>Ask follow-up questions in chat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}

      {/* ========================================================================= */}
      {/* HOURLY SPRAYING & WIND FORECAST (NEXT 24 HOURS)                           */}
      {/* ========================================================================= */}
      {weatherData && activeTab === 'hourly' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-stone-100">
            <div>
              <h3 className="text-lg font-black text-gray-900">
                Hourly Spray Suitability & Wind Window (Next 24 Hours)
              </h3>
              <p className="text-xs text-gray-500">
                Green hours indicate safe agrochemical spraying conditions (Wind &lt; 15 km/h, Rain probability &lt; 35%, Temperature &lt; 36°C).
              </p>
            </div>
            <span className="text-xs font-mono text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Optimal Spraying = Green Indicator
            </span>
          </div>

          <div className="overflow-x-auto pb-2 scrollbar-thin">
            <div className="flex space-x-3 min-w-max">
              {weatherData.hourlyForecast.map((h, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-2xl border text-center flex flex-col justify-between w-24 shrink-0 transition-all ${
                    h.isSafeToSpray
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950 shadow-xs'
                      : 'bg-stone-50 border-stone-200 text-gray-600'
                  }`}
                >
                  <span className="text-xs font-bold text-gray-700">{h.hour}</span>
                  <div className="py-2 space-y-0.5">
                    <span className="text-base font-black text-gray-900 block">{h.temp}°C</span>
                    <span className="text-[10px] text-gray-500 block">
                      {h.windSpeed} km/h wind
                    </span>
                    <span className="text-[10px] text-sky-700 block font-semibold">
                      {h.precipProb}% rain
                    </span>
                  </div>
                  <span
                    className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded-md ${
                      h.isSafeToSpray
                        ? 'bg-emerald-600 text-white'
                        : 'bg-stone-300 text-stone-700'
                    }`}
                  >
                    {h.isSafeToSpray ? 'Spray Safe' : 'Do Not Spray'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7-DAY AGROMETEOROLOGICAL FORECAST                                          */}
      {/* ========================================================================= */}
      {weatherData && (activeTab === 'daily' || activeTab === 'overview') && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-stone-100">
            <div>
              <h3 className="text-lg font-black text-gray-900">
                7-Day Agrometeorological Outlook & Water Demand
              </h3>
              <p className="text-xs text-gray-500">
                Plan harvesting, irrigation, and intercultural operations based on expected rainfall and thermal cycles.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3">
            {weatherData.dailyForecast.map((d, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 ${
                  idx === 0
                    ? 'bg-sky-50/70 border-sky-200 shadow-xs ring-2 ring-sky-400/40'
                    : 'bg-stone-50/70 border-stone-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-900">{d.dayName}</span>
                    <span className="text-[10px] font-mono text-gray-500">{d.date.slice(5)}</span>
                  </div>
                  <span className="text-[11px] font-medium text-gray-600 block truncate mt-1">
                    {d.condition}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline space-x-1">
                    <span className="text-xl font-black text-gray-900">{d.tempMax}°</span>
                    <span className="text-xs text-gray-500 font-semibold">/ {d.tempMin}°C</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-gray-500">Rain Prob:</span>
                    <span className="font-bold text-sky-700">{d.precipProbMax}%</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-gray-500">Rainfall:</span>
                    <span className="font-bold text-gray-900">{d.precipSumMm} mm</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-gray-500">ET0 Demand:</span>
                    <span className="font-mono text-emerald-800">{d.et0Mm} mm</span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold text-center py-1 rounded-lg block uppercase ${
                    d.spraySuitability === 'Optimal'
                      ? 'bg-emerald-100 text-emerald-800'
                      : d.spraySuitability === 'Caution'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  Spray: {d.spraySuitability}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
