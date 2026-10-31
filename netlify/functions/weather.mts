const WMO_CODE_MAP: Record<number, string> = {
  0: 'Clear Sky / Sunny',
  1: 'Mainly Clear',
  2: 'Partly Cloudy',
  3: 'Overcast',
  45: 'Fog / Mist',
  48: 'Depositing Rime Fog',
  51: 'Light Drizzle',
  53: 'Moderate Drizzle',
  55: 'Dense Drizzle',
  61: 'Slight Rain',
  63: 'Moderate Rain',
  65: 'Heavy Rain Downpour',
  71: 'Slight Snow Fall',
  75: 'Heavy Snow Fall',
  80: 'Slight Rain Showers',
  81: 'Moderate Rain Showers',
  82: 'Violent Rain Showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with Hail',
};

export default async (req: Request, context?: Record<string, any>) => {
  const url = new URL(req.url);
  const lat = parseFloat(url.searchParams.get('lat') || '30.9010');
  const lon = parseFloat(url.searchParams.get('lon') || '75.8573');
  const district = url.searchParams.get('district') || 'Ludhiana';
  const state = url.searchParams.get('state') || 'Punjab';

  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  };

  try {
    const fetchUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code,wind_speed_10m,wind_direction_10m,soil_temperature_0cm,soil_moisture_0_to_1cm&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,et0_fao_evapotranspiration,wind_speed_10m_max&timezone=auto&forecast_days=7`;

    const weatherRes = await fetch(fetchUrl);
    if (!weatherRes.ok) {
      throw new Error(`Open-Meteo HTTP ${weatherRes.status}`);
    }

    const data = await weatherRes.json();
    const current = data.current || {};
    const daily = data.daily || {};
    const hourly = data.hourly || {};

    const tempNow = current.temperature_2m ?? 31.5;
    const feelsLikeNow = current.apparent_temperature ?? tempNow;
    const rhNow = current.relative_humidity_2m ?? 65;
    const windSpeedNow = current.wind_speed_10m ?? 8.5;
    const windDirNow = current.wind_direction_10m ?? 180;
    const precipNow = current.precipitation ?? 0;
    const soilTempNow = current.soil_temperature_0cm ?? (tempNow - 1.5);
    const soilMoistureNow = current.soil_moisture_0_to_1cm ? Math.round(current.soil_moisture_0_to_1cm * 100) : 42;
    const weatherCodeNow = current.weather_code ?? 0;
    const conditionText = WMO_CODE_MAP[weatherCodeNow] || 'Fair Weather';

    // Daily Forecast
    const dailyForecast = (daily.time || []).map((dateStr: string, idx: number) => {
      const date = new Date(dateStr);
      const dayName = idx === 0 ? 'Today' : idx === 1 ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'short' });
      const wCode = daily.weather_code?.[idx] ?? 0;
      const tMax = daily.temperature_2m_max?.[idx] ?? tempNow;
      const tMin = daily.temperature_2m_min?.[idx] ?? (tempNow - 8);
      const pProb = daily.precipitation_probability_max?.[idx] ?? 0;
      const pSum = daily.precipitation_sum?.[idx] ?? 0;
      const et0 = daily.et0_fao_evapotranspiration?.[idx] ?? 4.2;
      const wMax = daily.wind_speed_10m_max?.[idx] ?? 12;

      let spraySuit: 'Optimal' | 'Caution' | 'Unfavorable' = 'Optimal';
      if (pProb > 50 || pSum > 4 || wMax > 18) {
        spraySuit = 'Unfavorable';
      } else if (pProb > 30 || wMax > 12 || tMax > 38) {
        spraySuit = 'Caution';
      }

      return {
        date: dateStr,
        dayName,
        weatherCode: wCode,
        condition: WMO_CODE_MAP[wCode] || 'Clear',
        tempMax: Math.round(tMax),
        tempMin: Math.round(tMin),
        precipProbMax: pProb,
        precipSumMm: parseFloat(pSum.toFixed(1)),
        et0Mm: parseFloat(et0.toFixed(1)),
        windSpeedMax: Math.round(wMax),
        spraySuitability: spraySuit,
      };
    });

    // Hourly next 24h
    const currentHourIdx = new Date().getHours();
    const hourlyForecast = [];
    const hourlyTimes = hourly.time || [];
    for (let i = currentHourIdx; i < Math.min(currentHourIdx + 24, hourlyTimes.length); i++) {
      const tStr = hourlyTimes[i];
      const hDate = new Date(tStr);
      const hourStr = hDate.toLocaleTimeString([], { hour: 'numeric', hour12: true });
      const hTemp = hourly.temperature_2m?.[i] ?? tempNow;
      const hHum = hourly.relative_humidity_2m?.[i] ?? rhNow;
      const hProb = hourly.precipitation_probability?.[i] ?? 0;
      const hMm = hourly.precipitation?.[i] ?? 0;
      const hWind = hourly.wind_speed_10m?.[i] ?? windSpeedNow;
      const safeSpray = hProb < 35 && hWind < 15 && hTemp < 36 && hMm === 0;

      hourlyForecast.push({
        time: tStr,
        hour: hourStr,
        temp: Math.round(hTemp),
        humidity: Math.round(hHum),
        precipProb: hProb,
        precipMm: parseFloat(hMm.toFixed(1)),
        windSpeed: Math.round(hWind),
        isSafeToSpray: safeSpray,
      });
    }

    const todayMaxTemp = dailyForecast[0]?.tempMax || tempNow;
    const tomorrowMaxTemp = dailyForecast[1]?.tempMax || tempNow;
    const maxUpcomingTemp = Math.max(todayMaxTemp, tomorrowMaxTemp);

    const alerts: any[] = [];
    if (maxUpcomingTemp >= 40) {
      alerts.push({
        id: 'alert-heatwave-netlify',
        type: 'heatwave',
        severity: maxUpcomingTemp >= 42 ? 'Critical' : 'Warning',
        title: `Heatwave Warning (${maxUpcomingTemp}°C Expected)`,
        hindiTitle: `लू एवं भीषण गर्मी की चेतावनी (${maxUpcomingTemp}°C संभावित)`,
        message: `High thermal stress predicted across ${district}. Ensure evening irrigation.`,
        hindiMessage: `${district} में लू की संभावना। शाम को हल्की सिंचाई करें।`,
        actionSteps: [
          'Apply light, frequent evening sprinkler irrigation to lower canopy temperature.',
          'Spray 1% Potassium Nitrate (13:0:45) to build osmotic stress tolerance.',
        ],
        timing: 'Next 24 to 72 hours',
        icon: 'Flame',
      });
    }

    const payload = {
      location: {
        district,
        state,
        latitude: lat,
        longitude: lon,
        zone: 'Agricultural Plains',
        majorCrops: ['Wheat', 'Paddy', 'Mustard', 'Vegetables'],
      },
      current: {
        temperature: Math.round(tempNow),
        feelsLike: Math.round(feelsLikeNow),
        humidity: Math.round(rhNow),
        precipitationMm: precipNow,
        windSpeedKmH: Math.round(windSpeedNow),
        windDirectionDeg: windDirNow,
        soilTempC: Math.round(soilTempNow),
        soilMoisturePercent: soilMoistureNow,
        weatherCode: weatherCodeNow,
        conditionText,
        isDay: current.is_day === 1,
      },
      todayAgriIndices: {
        evapotranspirationEt0: dailyForecast[0]?.et0Mm || 4.2,
        sprayWindowStatus: windSpeedNow > 15 ? 'Unfavorable' : 'Optimal',
        sprayWindowReason: windSpeedNow > 15 ? 'Wind speed exceeds 15 km/h' : 'Gentle wind and clear skies',
        irrigationRecommendation: 'Irrigate Today',
        heatStressIndex: maxUpcomingTemp >= 40 ? 'Severe (Heatwave)' : 'Moderate',
        foliarDiseaseRisk: rhNow >= 75 ? 'High (High Humidity/Rain)' : 'Low',
      },
      alerts,
      dailyForecast,
      hourlyForecast,
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    return new Response(JSON.stringify(payload), { status: 200, headers });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: 'Weather failed', details: error?.message }), {
      status: 500,
      headers,
    });
  }
};
