#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { getWeatherByCity } from './services/weather';
import { displayWeather } from './display';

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
        console.error(chalk.red.bold('\n❌ Error: ') + 'Units must be either "metric" or "imperial"');
        console.error(chalk.gray('Example: weather get London --units metric\n'));
        process.exit(1);
      }

      // Fetch weather data
      const weather = await getWeatherByCity(city, options.units as 'metric' | 'imperial');

      // Display weather data with colored formatting
      displayWeather(weather, options.units as 'metric' | 'imperial');
    } catch (error: any) {
      console.error(chalk.red.bold('\n❌ Error: ') + error.message + '\n');
      process.exit(1);
    }
  });

// Handle case where no command is provided
program.on('command:*', function () {
  console.error(chalk.red.bold('\n❌ Error: ') + 'Invalid command.');
  console.error(chalk.gray('Use --help to see available commands.\n'));
  process.exit(1);
});

// Parse command line arguments
program.parse(process.argv);

// Show help if no arguments provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
