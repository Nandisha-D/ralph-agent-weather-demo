#!/usr/bin/env node

import { Command } from 'commander';
import { getWeatherByCity } from './services/weather';

const program = new Command();

/**
 * Main CLI program configuration
 */
program
  .name('weather')
  .description('A command-line tool that fetches and displays weather information for any city')
  .version('1.0.0');

/**
 * Get weather command
 * Usage: weather get <city> [--units metric|imperial]
 */
program
  .command('get')
  .description('Fetch current weather for a city')
  .argument('<city>', 'Name of the city to get weather for')
  .option('-u, --units <type>', 'Temperature units (metric or imperial)', 'metric')
  .action(async (city: string, options: { units: string }) => {
    try {
      // Validate units option
      if (options.units !== 'metric' && options.units !== 'imperial') {
        console.error('Error: Units must be either "metric" or "imperial"');
        process.exit(1);
      }

      // Fetch weather data
      const weather = await getWeatherByCity(city, options.units as 'metric' | 'imperial');

      // Display weather data (will be formatted with Chalk in Task 4)
      console.log('\n=== Weather Information ===');
      console.log(`City: ${weather.city}, ${weather.country}`);
      console.log(`Temperature: ${weather.temperature}°${options.units === 'metric' ? 'C' : 'F'}`);
      console.log(`Feels Like: ${weather.feelsLike}°${options.units === 'metric' ? 'C' : 'F'}`);
      console.log(`Condition: ${weather.condition} - ${weather.description}`);
      console.log(`Humidity: ${weather.humidity}%`);
      console.log(`Wind Speed: ${weather.windSpeed} ${options.units === 'metric' ? 'm/s' : 'mph'}`);
      console.log('===========================\n');
    } catch (error: any) {
      console.error(`Error: ${error.message}`);
      process.exit(1);
    }
  });

// Handle case where no command is provided
program.on('command:*', function () {
  console.error('Invalid command. Use --help to see available commands.');
  process.exit(1);
});

// Parse command line arguments
program.parse(process.argv);

// Show help if no arguments provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
