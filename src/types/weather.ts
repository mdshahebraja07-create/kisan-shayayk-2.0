export interface AgriWeatherAlert {
  id: string;
  type: 'rain' | 'heatwave' | 'spray_warning' | 'disease_risk' | 'frost' | 'wind';
  severity: 'Warning' | 'Critical' | 'Advisory';
  title: string;
  hindiTitle: string;
  message: string;
  hindiMessage: string;
  actionSteps: string[];
  timing: string;
  icon: string;
}

export interface DailyForecast {
  date: string;
  dayName: string;
  weatherCode: number;
  condition: string;
  tempMax: number;
  tempMin: number;
  precipProbMax: number;
  precipSumMm: number;
  et0Mm: number;
  windSpeedMax: number;
  spraySuitability: 'Optimal' | 'Caution' | 'Unfavorable';
}

export interface HourlyForecast {
  time: string;
  hour: string;
  temp: number;
  humidity: number;
  precipProb: number;
  precipMm: number;
  windSpeed: number;
  isSafeToSpray: boolean;
}

export interface AgriLocation {
  district: string;
  state: string;
  latitude: number;
  longitude: number;
  zone: string;
  majorCrops: string[];
}

export interface AgriWeatherData {
  location: AgriLocation;
  current: {
    temperature: number;
    feelsLike: number;
    humidity: number;
    precipitationMm: number;
    windSpeedKmH: number;
    windDirectionDeg: number;
    soilTempC: number;
    soilMoisturePercent: number;
    weatherCode: number;
    conditionText: string;
    isDay: boolean;
  };
  todayAgriIndices: {
    evapotranspirationEt0: number; // mm/day
    sprayWindowStatus: 'Optimal' | 'Caution' | 'Unfavorable';
    sprayWindowReason: string;
    irrigationRecommendation: 'Irrigate Today' | 'Delay Irrigation' | 'No Irrigation Needed (Rain Ahead)' | 'Light Evening Spray';
    heatStressIndex: 'Low' | 'Moderate' | 'Severe (Heatwave)' | 'Extreme';
    foliarDiseaseRisk: 'Low' | 'Moderate' | 'High (High Humidity/Rain)';
  };
  alerts: AgriWeatherAlert[];
  dailyForecast: DailyForecast[];
  hourlyForecast: HourlyForecast[];
  lastUpdated: string;
}
