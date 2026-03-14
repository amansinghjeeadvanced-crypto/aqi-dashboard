# AQI Dashboard Backend

A Node.js backend server for the Air Quality Index (AQI) Dashboard that proxies requests to the WAQI API.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Get a WAQI API token:
   - Sign up at https://aqicn.org/api/
   - Get your free API token

3. Set your API token:
   - Create a `.env` file in the backend directory:
     ```
     WAQI_TOKEN=your_actual_token_here
     ```
   - Or set the environment variable `WAQI_TOKEN`

4. Start the server:
   ```bash
   npm start
   ```
   For development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/aqi/:city` - Get AQI data for a city

Example response:
```json
{
  "city": "Delhi, India",
  "aqi": 150,
  "pollutants": {
    "pm25": 85,
    "pm10": 120,
    "co": 1.2,
    "no2": 25
  },
  "timestamp": "2026-03-14T10:00:00.000Z"
}
```

## Frontend Integration

Update your frontend to call `http://localhost:3000/api/aqi/{city}` instead of the WAQI API directly.