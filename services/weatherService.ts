
import { saveToCache, getFromCache, CACHE_DURATION_DASHBOARD_MS } from './geminiService';

export interface HourlyForecast {
  time: string; // "HH:00" format
  tempC: string;
  weatherDesc: string;
}

export interface DailyForecast {
  day: string; // "내일"
  maxTempC: string;
  minTempC: string;
  weatherDesc: string;
}

export interface WeatherData {
  city: string;
  tempC: string;
  feelsLikeC: string;
  weatherDesc: string;
  maxTempC: string;
  minTempC: string;
  humidity: string;
  windSpeedKmph: string;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}

interface LocationData {
  city: string;
  lat: number;
  lon: number;
}

// Helper to convert WMO code to a readable Korean description
function wmoCodeToDescription(code: number): string {
    const descriptions: { [key: number]: string } = {
        0: '맑음',
        1: '대체로 맑음',
        2: '구름 조금',
        3: '흐림',
        45: '안개',
        48: '서리 안개',
        51: '가벼운 이슬비',
        53: '보통 이슬비',
        55: '강한 이슬비',
        56: '가벼운 어는 이슬비',
        57: '강한 어는 이슬비',
        61: '약한 비',
        63: '보통 비',
        65: '강한 비',
        66: '가벼운 어는 비',
        67: '강한 어는 비',
        71: '약한 눈',
        73: '보통 눈',
        75: '강한 눈',
        77: '싸락눈',
        80: '약한 소나기',
        81: '보통 소나기',
        82: '강한 소나기',
        85: '약한 눈 소나기',
        86: '강한 눈 소나기',
        95: '뇌우',
        96: '가벼운 우박 동반 뇌우',
        99: '강한 우박 동반 뇌우',
    };
    return descriptions[code] || '알 수 없음';
}

// --- Geolocation functions ---

// Helper function to get city name from coordinates using Nominatim
async function fetchCityName(lat: number, lon: number): Promise<string> {
  const REVERSE_GEOCODING_URL = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=ko`;
  try {
    const response = await fetch(REVERSE_GEOCODING_URL);
    if (!response.ok) {
      throw new Error(`Reverse geocoding failed with status: ${response.status}`);
    }
    const data = await response.json();
    const address = data.address;
    // Nominatim provides city name in various fields depending on the location's administrative level.
    // We check in order of preference.
    return address.city || address.town || address.village || address.county || '현재 위치';
  } catch (error) {
    console.error('Failed to fetch city name:', error);
    return '현재 위치'; // Return a generic name on failure
  }
}

// Promise wrapper for navigator.geolocation.getCurrentPosition
function getGeolocationPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }
    // Request position with options
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false, // Less battery, faster, and usually sufficient for weather.
      timeout: 10000,          // 10 seconds to get a position.
      maximumAge: 300000,      // Use a cached position if it's less than 5 minutes old.
    });
  });
}

// 1a. Fetch location from Browser's Geolocation API (Primary method)
async function fetchLocationByGeolocation(): Promise<LocationData> {
  try {
    const position = await getGeolocationPosition();
    const { latitude, longitude } = position.coords;
    const cityName = await fetchCityName(latitude, longitude);
    return { city: cityName, lat: latitude, lon: longitude };
  } catch (error) {
    // Handle GeolocationPositionError specifically to provide better feedback.
    if (typeof GeolocationPositionError !== 'undefined' && error instanceof GeolocationPositionError) {
        switch (error.code) {
            case error.PERMISSION_DENIED:
                // This is a user choice, not a critical error. Log as info.
                console.log('Geolocation info: User denied the request. Falling back to IP-based location.');
                break;
            case error.POSITION_UNAVAILABLE:
                console.warn('Geolocation warn: Location information is unavailable. Falling back to IP-based location.', `Details: ${error.message}`);
                break;
            case error.TIMEOUT:
                console.warn('Geolocation warn: The request to get user location timed out. Falling back to IP-based location.', `Details: ${error.message}`);
                break;
            default:
                console.warn(`Geolocation warn: An unknown error occurred (Code: ${error.code}). Falling back to IP-based location.`, `Details: ${error.message}`);
                break;
        }
    } else {
        // Log other types of errors as warnings.
        console.warn('An unexpected error occurred while fetching geolocation:', error);
    }
    // Re-throw to be caught by the caller, which will trigger the fallback mechanism.
    throw error;
  }
}


// 1b. Fetch location from IP (Fallback method)
async function fetchLocationByIp(): Promise<LocationData> {
  try {
    const IP_API_URL = 'https://ipwho.is/';
    const response = await fetch(IP_API_URL);
    if (!response.ok) {
      throw new Error(`IP 기반 위치 데이터를 가져오는 데 실패했습니다 (상태: ${response.status})`);
    }
    const data = await response.json();
    
    // Check if the request was successful and contains the necessary data.
    if (data.success !== true || !data.city || !data.latitude || !data.longitude) {
        console.warn('ipwho.is returned unsuccessful response. Falling back to Seoul.', data);
        return { city: '서울', lat: 37.5665, lon: 126.9780 };
    }
    return { city: data.city, lat: data.latitude, lon: data.longitude };
  } catch (error) {
    console.error('IP로 위치를 가져오는 중 오류 발생 (Fallback to Seoul):', error);
    // Return a default city on any fetch error (Seoul)
    return { city: '서울', lat: 37.5665, lon: 126.9780 };
  }
}

// 2. Fetch weather for the location using Open-Meteo
async function fetchWeatherForLocation(location: LocationData): Promise<WeatherData> {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current=temperature_2m,apparent_temperature,weather_code,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=2`;
  try {
    // Open-Meteo API supports CORS, so no proxy is needed.
    const response = await fetch(weatherUrl);
    if (!response.ok) {
      throw new Error(`${location.city}의 날씨 정보를 가져오는 데 실패했습니다.`);
    }
    const data = await response.json();
    
    if (!data.current || !data.daily || !data.hourly) {
        throw new Error('Open-Meteo로부터 잘못된 날씨 데이터 구조를 받았습니다.');
    }

    const { current, hourly, daily } = data;

    // Process hourly data
    const now = new Date();
    const currentHour = now.getHours();
    const hourlyForecasts: HourlyForecast[] = [];
    const startIndex = hourly.time.findIndex((t: string) => new Date(t).getHours() >= currentHour);

    if (startIndex !== -1) {
      // Get next 8 hours, stepping by 2 for a less cluttered view (4 items)
      for (let i = 0; i < 8; i += 2) {
        const index = startIndex + i + 1; // Start from the next hour
        if (index < hourly.time.length) {
          const time = new Date(hourly.time[index]);
          hourlyForecasts.push({
            time: `${time.getHours().toString().padStart(2, '0')}:00`,
            tempC: Math.round(hourly.temperature_2m[index]).toString(),
            weatherDesc: wmoCodeToDescription(hourly.weather_code[index]),
          });
        }
      }
    }

    // Process daily data for tomorrow
    const dailyForecasts: DailyForecast[] = [];
    if (daily.time.length > 1) { // Ensure we have tomorrow's data
        dailyForecasts.push({
            day: '내일',
            maxTempC: Math.round(daily.temperature_2m_max[1]).toString(),
            minTempC: Math.round(daily.temperature_2m_min[1]).toString(),
            weatherDesc: wmoCodeToDescription(daily.weather_code[1]),
        });
    }

    return {
      city: location.city,
      tempC: Math.round(current.temperature_2m).toString(),
      feelsLikeC: Math.round(current.apparent_temperature).toString(),
      weatherDesc: wmoCodeToDescription(current.weather_code),
      maxTempC: Math.round(daily.temperature_2m_max[0]).toString(),
      minTempC: Math.round(daily.temperature_2m_min[0]).toString(),
      humidity: Math.round(current.relative_humidity_2m).toString(),
      windSpeedKmph: Math.round(current.wind_speed_10m).toString(),
      hourly: hourlyForecasts,
      daily: dailyForecasts,
    };
  } catch (error) {
    console.error('날씨 정보를 가져오는 중 오류 발생:', error);
    throw error;
  }
}

// 3. Combined function to be exported
export const fetchWeatherData = async (): Promise<WeatherData> => {
  const cacheKey = 'weather_data_v2';
  const cached = getFromCache<WeatherData>(cacheKey, CACHE_DURATION_DASHBOARD_MS);
  if (cached) {
    return cached;
  }

  let location: LocationData;
  try {
    location = await fetchLocationByGeolocation();
  } catch (error) {
    console.warn("Geolocation API 사용에 실패했습니다. IP 기반 위치로 대체합니다.");
    location = await fetchLocationByIp();
  }
  const weatherData = await fetchWeatherForLocation(location);
  
  saveToCache(cacheKey, weatherData);
  return weatherData;
};
