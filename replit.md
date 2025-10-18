# Quantum-Enhanced Fog Prediction Alert System

## Project Overview
A cutting-edge automotive safety prototype built for Volkswagen i.Mobilothon that predicts fog formation using AI-powered weather analysis with quantum-inspired optimization. The system provides real-time fog probability predictions and AR-style visual alerts for drivers.

## Tech Stack

### Frontend
- **React** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** + **Shadcn UI** for styling
- **Three.js** for 3D AR road visualization
- **Chart.js** + **react-chartjs-2** for data visualization
- **TanStack Query** for data fetching and caching
- **Wouter** for routing

### Backend
- **Express.js** (Node.js)
- **OpenWeatherMap API** for real-time weather data
- **In-memory storage** for data caching
- Simulated LSTM fog prediction model
- Simulated quantum optimization

## Features

### Core Functionality
1. **Real-time Weather Monitoring**
   - Temperature, humidity, visibility, wind speed
   - Live data from OpenWeatherMap API
   - 30-second automatic refresh

2. **AI Fog Prediction**
   - Classical ML model using weather parameters
   - Quantum-optimized model with enhanced accuracy
   - Real-time fog probability (0-100%)
   - Distance-based alerts (meters ahead)
   - Severity levels: none, light, moderate, heavy

3. **Quantum vs Classical Comparison**
   - Side-by-side performance metrics
   - Accuracy, RMSE, inference time comparisons
   - Visual improvement indicators
   - Toggle between optimization modes

4. **AR Road View**
   - Immersive 3D road scene with Three.js
   - Dynamic fog particle effects
   - HUD overlays with real-time data
   - Distance-based warning system
   - Severity-coded visual alerts

5. **Data Visualization**
   - Live fog probability gauge with color-coded risk levels
   - Time-series prediction charts (24 predictions)
   - Performance comparison bar charts
   - Historical weather data tracking

## API Endpoints

### GET /api/weather
Returns current weather data and historical records
```json
{
  "current": {
    "timestamp": number,
    "temperature": number,
    "humidity": number,
    "visibility": number,
    "windSpeed": number,
    "pressure": number,
    "description": string,
    "location": string
  },
  "history": WeatherData[]
}
```

### GET /api/predict?model=quantum
Returns fog predictions for both classical and quantum models
```json
{
  "classical": FogPrediction,
  "quantum": FogPrediction,
  "activeModel": "classical" | "quantum"
}
```

### GET /api/metrics
Returns performance metrics comparison
```json
{
  "classical": PerformanceMetrics,
  "quantum": PerformanceMetrics,
  "improvement": {
    "accuracy": number,
    "rmse": number,
    "inferenceTime": number
  }
}
```

### GET /api/history
Returns historical prediction data (last 24 predictions)

## Design System

### Colors
- **Primary (VW Blue)**: 211 100% 50% - Interactive elements, branding
- **Success (Clear)**: 142 71% 45% - No fog, safe conditions
- **Warning (Fog Risk)**: 38 92% 50% - Moderate fog probability
- **Danger (High Risk)**: 0 84% 60% - Critical fog alerts
- **Quantum Accent**: 280 100% 70% - Quantum mode indicator

### Typography
- **Primary**: Inter - Clean, technical UI font
- **Monospace**: JetBrains Mono - Data displays, metrics

### Key Components
- **FogGauge**: Circular progress indicator with severity colors
- **WeatherCard**: Glass-morphism cards for weather metrics
- **PredictionChart**: Dual-line time series chart
- **MetricsComparison**: Horizontal bar comparisons
- **ARRoadView**: Full-screen 3D canvas with HUD

## Data Flow
1. Weather service fetches data from OpenWeatherMap every 30 seconds
2. Fog prediction service analyzes weather parameters
3. Both classical and quantum models generate predictions
4. Performance metrics are calculated and cached
5. Historical data is maintained (last 24 predictions)
6. Frontend polls endpoints every 10-30 seconds for updates

## Environment Variables
- `OPENWEATHERMAP_API_KEY`: Required for weather data fetching
- `SESSION_SECRET`: Session management (auto-configured)

## Development
- Frontend binds to **0.0.0.0:5000**
- Backend API routes prefixed with `/api`
- Dark mode enabled by default for automotive dashboard aesthetic
- Real-time updates via polling (no websockets for simplicity)

## Project Structure
```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── FogGauge.tsx
│   │   │   ├── WeatherCard.tsx
│   │   │   ├── PredictionChart.tsx
│   │   │   ├── MetricsComparison.tsx
│   │   │   └── ARRoadView.tsx
│   │   ├── pages/
│   │   │   └── Home.tsx
│   │   ├── App.tsx
│   │   └── index.css
│   └── index.html
├── server/
│   ├── services/
│   │   ├── weatherService.ts
│   │   └── fogPredictionService.ts
│   ├── routes.ts
│   └── storage.ts
├── shared/
│   └── schema.ts
└── design_guidelines.md
```

## Notes
- Fog prediction uses simplified meteorological formulas (dew point, humidity, visibility)
- Quantum optimization is simulated for demonstration purposes
- Designed for VW i.Mobilothon automotive safety prototype
- Emphasizes safety-first design with high-contrast alerts
- Optimized for in-vehicle dashboard displays
