🌫️ Air Quality Dashboard

A modern interactive web dashboard that displays real-time Air Quality Index (AQI) data for cities around the world.
The dashboard provides pollution metrics, interactive charts, and a global AQI map.

🌍 Live Website

🔗 https://aqi-dashboard-syk6.onrender.com

```
Project 1/
├── frontend/
│   └── index.html          # Main dashboard UI
└── backend/
    ├── server.js           # Express server
    ├── package.json        # Backend dependencies
    ├── README.md          # Backend setup instructions
    └── .env.example       # Environment variables template
```

## Quick Start

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   # Edit .env file and replace the demo token with your real WAQI API token
   # Get your free token from https://aqicn.org/api/
   ```

4. Start the backend server:
   ```bash
   npm start
   ```

### Frontend

Open your browser and go to `http://localhost:3000`. The dashboard will load and connect to the backend automatically.

## Troubleshooting

- **Charts not loading**: Ensure Chart.js CDN is accessible
- **API errors**: Check that your WAQI token is valid in `.env`
- **Server not starting**: Make sure port 3000 is available
- **CORS issues**: The backend now serves the frontend, so open via `http://localhost:3000` instead of file://

## Features

- **Real-time AQI Data**: Fetches live air quality data from WAQI API
- **Modern UI**: Responsive design with smooth animations
- **Multiple Pollutants**: Displays AQI, PM2.5, PM10, CO, and NO2 levels
- **Loading States**: Visual feedback during data fetching
- **Error Handling**: Graceful handling of API errors and invalid cities

## API

The backend provides a simple REST API:

- `GET /api/health` - Server health check
- `GET /api/aqi/:city` - Get AQI data for a specific city

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **API**: WAQI (World Air Quality Index)

## License

This project is for educational purposes.
