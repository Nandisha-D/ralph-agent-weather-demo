# Weather CLI

A command-line tool that fetches and displays weather information for any city using the OpenWeatherMap API. Built with TypeScript, featuring colorful output and comprehensive error handling.

## Features

- Fetch current weather for any city worldwide
- Colorful, easy-to-read output with emojis
- Support for both metric and imperial units
- Comprehensive error handling with user-friendly messages
- Real-time data from OpenWeatherMap API

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Setup

1. Clone this repository or download the source code:

```bash
git clone <repository-url>
cd weather-cli
```

2. Install dependencies:

```bash
npm install
```

3. Get a free API key from OpenWeatherMap:
   - Visit [https://openweathermap.org/api](https://openweathermap.org/api)
   - Sign up for a free account
   - Navigate to your API keys section
   - Copy your API key

4. Create a `.env` file in the project root:

```bash
cp .env.example .env
```

5. Open the `.env` file and add your API key:

```
OPENWEATHER_API_KEY=your_api_key_here
```

6. Build the project:

```bash
npm run build
```

## Usage

### Basic Usage

Get weather for a city (defaults to metric units - Celsius):

```bash
npm start get "New York"
```

### With Imperial Units

Get weather in Fahrenheit and mph:

```bash
npm start get "London" --units imperial
```

### With Metric Units (Explicit)

Get weather in Celsius and m/s:

```bash
npm start get "Tokyo" --units metric
```

## Command Reference

```
weather get <city> [options]

Arguments:
  city                Name of the city to get weather for

Options:
  -u, --units <type>  Temperature units (metric or imperial) (default: "metric")
  -h, --help          Display help for command
  -V, --version       Output the version number
```

## Example Output

```
Weather Information

📍 Location: London, GB

🌡️  Temperature: 15°C
🤔 Feels Like: 13°C

🌤️  Condition: Clouds ☁️
📝 Description: scattered clouds

💧 Humidity: 72%
💨 Wind Speed: 3.5 m/s
```

## Example Commands

Here are some example commands to try:

```bash
# Get weather for Paris in metric units
npm start get "Paris"

# Get weather for Los Angeles in imperial units
npm start get "Los Angeles" --units imperial

# Get weather for multiple-word cities
npm start get "San Francisco" --units imperial

# Get weather for cities in different countries
npm start get "Tokyo"
npm start get "Sydney"
npm start get "Dubai"
```

## Error Handling

The CLI provides helpful error messages for common issues:

- **Invalid city name**: "City not found. Please check the spelling and try again."
- **Missing API key**: "API key not found. Please set OPENWEATHER_API_KEY in your .env file."
- **Network errors**: "Network error. Please check your internet connection."
- **Rate limits**: "API rate limit exceeded. Please try again later."

## Development

### Available Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the CLI (must build first)
- `npm run dev` - Run directly with ts-node (for development)

### Project Structure

```
weather-cli/
├── src/
│   ├── index.ts           # CLI entry point
│   ├── display.ts         # Weather display formatting
│   └── services/
│       └── weather.ts     # Weather API service
├── dist/                  # Compiled JavaScript (generated)
├── .env                   # Environment variables (not in git)
├── .env.example           # Environment variables template
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

## Technologies Used

- **TypeScript** - Type-safe JavaScript
- **Node.js** - Runtime environment
- **Commander.js** - CLI framework
- **Axios** - HTTP client for API requests
- **Chalk** - Terminal string styling
- **dotenv** - Environment variable management
- **OpenWeatherMap API** - Weather data provider

## License

MIT

## Author

Built with TypeScript and Claude Code
