import chalk from 'chalk';
import { WeatherResponse } from './services/weather';

/**
 * Get color for temperature based on value
 * @param temp - Temperature value
 * @param units - Temperature units (metric or imperial)
 * @returns Chalk color function
 */
function getTemperatureColor(temp: number, units: 'metric' | 'imperial'): (text: string) => string {
  // Convert to Celsius for consistent comparison
  const tempC = units === 'imperial' ? (temp - 32) * 5 / 9 : temp;

  if (tempC < 0) return chalk.blue.bold;
  if (tempC < 10) return chalk.cyan;
  if (tempC < 20) return chalk.green;
  if (tempC < 30) return chalk.yellow;
  return chalk.red.bold;
}

/**
 * Get color and emoji for weather condition
 * @param condition - Weather condition (Clear, Clouds, Rain, etc.)
 * @returns Object with color function and emoji
 */
function getConditionStyle(condition: string): { color: (text: string) => string; emoji: string } {
  const conditionLower = condition.toLowerCase();

  if (conditionLower.includes('clear') || conditionLower.includes('sun')) {
    return { color: chalk.yellow.bold, emoji: '☀️' };
  } else if (conditionLower.includes('cloud')) {
    return { color: chalk.gray, emoji: '☁️' };
  } else if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
    return { color: chalk.blue, emoji: '🌧️' };
  } else if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
    return { color: chalk.magenta.bold, emoji: '⛈️' };
  } else if (conditionLower.includes('snow')) {
    return { color: chalk.white.bold, emoji: '❄️' };
  } else if (conditionLower.includes('mist') || conditionLower.includes('fog') || conditionLower.includes('haze')) {
    return { color: chalk.gray, emoji: '🌫️' };
  }

  return { color: chalk.white, emoji: '🌤️' };
}

/**
 * Display formatted weather information with colors
 * @param weather - Weather data to display
 * @param units - Temperature units (metric or imperial)
 */
export function displayWeather(weather: WeatherResponse, units: 'metric' | 'imperial'): void {
  const tempColor = getTemperatureColor(weather.temperature, units);
  const feelsLikeColor = getTemperatureColor(weather.feelsLike, units);
  const conditionStyle = getConditionStyle(weather.condition);
  const unitSymbol = units === 'metric' ? '°C' : '°F';
  const speedUnit = units === 'metric' ? 'm/s' : 'mph';

  // Display header
  console.log('\n' + chalk.bold.underline('Weather Information'));
  console.log('');

  // Display location
  console.log(chalk.bold('📍 Location: ') + chalk.cyan.bold(`${weather.city}, ${weather.country}`));
  console.log('');

  // Display temperature
  console.log(chalk.bold('🌡️  Temperature: ') + tempColor(`${weather.temperature}${unitSymbol}`));
  console.log(chalk.bold('🤔 Feels Like: ') + feelsLikeColor(`${weather.feelsLike}${unitSymbol}`));
  console.log('');

  // Display condition
  console.log(
    chalk.bold('🌤️  Condition: ') +
    conditionStyle.color(`${weather.condition} ${conditionStyle.emoji}`)
  );
  console.log(chalk.bold('📝 Description: ') + chalk.italic(weather.description));
  console.log('');

  // Display additional info
  console.log(chalk.bold('💧 Humidity: ') + chalk.blue(`${weather.humidity}%`));
  console.log(chalk.bold('💨 Wind Speed: ') + chalk.cyan(`${weather.windSpeed} ${speedUnit}`));

  console.log('');
}
