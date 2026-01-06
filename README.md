# Weather App ⛅

A modern, responsive weather application built with React and Material-UI that provides real-time weather information for any city worldwide using the OpenWeatherMap API.

## Features

- 🌍 Search weather by city name
- 🌡️ Display current temperature, feels-like temperature, min/max temperatures
- 💧 Show humidity levels and atmospheric pressure
- 💨 Wind speed information
- 🌅 Sunrise and sunset times
- 🖼️ Dynamic weather-themed images based on conditions
- 🎨 Beautiful Material-UI design with responsive cards
- ⚡ Built with Vite for fast development and optimized builds
- 🎭 Weather-specific icons (Thunderstorm, Hot, Cold, Clear)

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Material-UI (MUI)** - Component library and styling
- **OpenWeatherMap API** - Weather data provider

## Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- npm or yarn
- An OpenWeatherMap API key ([Get one free here](https://openweathermap.org/api))

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-app
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
   - Copy `.env.example` to `.env`
   - Add your OpenWeatherMap API key:
```bash
cp .env.example .env
```

4. Edit `.env` and replace the placeholder with your actual API key:
```env
VITE_WEATHER_API_KEY=your_actual_api_key_here
VITE_WEATHER_API_URL=https://api.openweathermap.org/data/2.5/weather
```

## Usage

### Development Mode
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## Project Structure

```
weather-app/
├── src/
│   ├── App.jsx              # Main app component
│   ├── WeatherApp.jsx       # Weather app container
│   ├── Searchbox.jsx        # Search input component
│   ├── InfoBox.jsx          # Weather info display component
│   ├── Searchbox.css        # Search box styles
│   ├── main.jsx             # Entry point
│   └── assets/              # Images (HOT, COLD, RAINY, CLEAR)
├── .env                     # Environment variables (not in git)
├── .env.example             # Environment template
├── package.json             # Dependencies and scripts
└── vite.config.js          # Vite configuration
```

## Components

### WeatherApp
Main container component that manages weather state and coordinates between Searchbox and InfoBox.

### Searchbox
Handles city search input with Material-UI TextField and Button. Makes API calls to OpenWeatherMap and handles errors.

### InfoBox
Displays weather information in a beautiful Material-UI Card with:
- Dynamic weather-themed images
- Temperature details with icons
- Humidity and pressure indicators
- Wind speed
- Sunrise/sunset times

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_WEATHER_API_KEY` | Your OpenWeatherMap API key |
| `VITE_WEATHER_API_URL` | OpenWeatherMap API endpoint |

**Note:** In Vite, environment variables must be prefixed with `VITE_` to be exposed to client-side code.

## API Reference

This app uses the [OpenWeatherMap Current Weather Data API](https://openweathermap.org/current):
- Endpoint: `https://api.openweathermap.org/data/2.5/weather`
- Units: Metric (Celsius)

## Contributing

Feel free to fork this project and submit pull requests for improvements!

## License

MIT

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- UI components from [Material-UI](https://mui.com/)
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)
