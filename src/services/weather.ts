import axios from 'axios';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * TypeScript interfaces for OpenWeatherMap API response
 */
export interface WeatherData {
  name: string;
  sys: {
    country: string;
  };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: Array<{
    main: string;
    description: string;
  }>;
  wind: {
    speed: number;
  };
}

export interface WeatherResponse {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  description: string;
  condition: string;
  windSpeed: number;
}

/**
 * Fetches weather data for a given city from OpenWeatherMap API
 * @param city - The name of the city to fetch weather for
 * @param units - Temperature units (metric or imperial), defaults to metric
 * @returns Promise with formatted weather data
 * @throws Error if API call fails or city is not found
 */
export async function getWeatherByCity(
  city: string,
  units: 'metric' | 'imperial' = 'metric'
): Promise<WeatherResponse> {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    throw new Error(
      'API key not found. Please set OPENWEATHER_API_KEY in your .env file.\n' +
      'Get a free API key at: https://openweathermap.org/api'
    );
  }

  if (!city || city.trim() === '') {
    throw new Error('City name cannot be empty');
  }

  try {
    const url = 'https://api.openweathermap.org/data/2.5/weather';
    const response = await axios.get<WeatherData>(url, {
      params: {
        q: city,
        appid: apiKey,
        units: units
      }
    });

    const data = response.data;

    // Validate response data to handle malformed responses
    if (!data) {
      throw new Error('Received empty response from weather API');
    }

    if (!data.name || !data.sys?.country) {
      throw new Error('Invalid response: missing location information');
    }

    if (!data.main || typeof data.main.temp !== 'number' || typeof data.main.feels_like !== 'number' || typeof data.main.humidity !== 'number') {
      throw new Error('Invalid response: missing or malformed temperature data');
    }

    if (!data.weather || !Array.isArray(data.weather) || data.weather.length === 0) {
      throw new Error('Invalid response: missing weather condition data');
    }

    if (!data.weather[0].main || !data.weather[0].description) {
      throw new Error('Invalid response: incomplete weather condition information');
    }

    if (!data.wind || typeof data.wind.speed !== 'number') {
      throw new Error('Invalid response: missing wind data');
    }

    // Format and return the weather data
    return {
      city: data.name,
      country: data.sys.country,
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      description: data.weather[0].description,
      condition: data.weather[0].main,
      windSpeed: data.wind.speed
    };
  } catch (error: any) {
    // Handle different types of errors
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
      } else if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check your OPENWEATHER_API_KEY in .env file.');
      } else if (error.response?.status === 429) {
        throw new Error('API rate limit exceeded. Please try again later.');
      } else if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
        throw new Error('Network error. Please check your internet connection.');
      }
      throw new Error(`API Error: ${error.message}`);
    }
    throw new Error(`Failed to fetch weather data: ${error.message}`);
  }
}
