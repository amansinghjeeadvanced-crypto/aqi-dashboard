const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// WAQI API Token - Replace with your actual token
const WAQI_TOKEN = process.env.WAQI_TOKEN || 'YOUR_WAQI_API_TOKEN_HERE';

// Route to get AQI data
app.get('/api/aqi/:city', async (req, res) => {
    try {
        const city = req.params.city;
        const response = await axios.get(`https://api.waqi.info/feed/${city}/?token=${WAQI_TOKEN}`);

        if (response.data.status === 'ok') {
            const data = response.data.data;
            const result = {
                city: data.city.name,
                aqi: data.aqi,
                pollutants: {
                    pm25: data.iaqi.pm25 ? data.iaqi.pm25.v : null,
                    pm10: data.iaqi.pm10 ? data.iaqi.pm10.v : null,
                    co: data.iaqi.co ? data.iaqi.co.v : null,
                    no2: data.iaqi.no2 ? data.iaqi.no2.v : null
                },
                timestamp: data.time.iso
            };
            res.json(result);
        } else {
            res.status(404).json({ error: 'City not found' });
        }
    } catch (error) {
        console.error('Error fetching AQI data:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Route to get AQI stations for world map
app.get('/api/stations', async (req, res) => {
    try {
        // Fetch stations for world bounds
        const response = await axios.get(`https://api.waqi.info/map/bounds?token=${WAQI_TOKEN}&latlng=-90,-180,90,180`);
        if (response.data.status === 'ok') {
            res.json(response.data);
        } else {
            res.status(500).json({ error: 'Failed to fetch stations' });
        }
    } catch (error) {
        console.error('Error fetching stations:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
    console.log(`AQI Backend server running on port ${PORT}`);
    console.log(`Frontend available at http://localhost:${PORT}`);
});