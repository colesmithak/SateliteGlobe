const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS so your browser allows the request
app.use(cors());

app.get('/satellites', async (req, res) => {
    try {
        console.log("Fetching live data from CelesTrak...");
        // Using the JSON endpoint for structured data
        const targetUrl = 'https://celestrak.org/CCSDS/bulk.php?GROUP=active&FORMAT=JSON';

        // We fetch the data from CelesTrak
        const response = await axios.get(targetUrl);

        // Send the JSON data directly back to the browser
        res.json(response.data);
    } catch (error) {
        console.error("Error fetching data:", error.message);
        res.status(500).json({ error: "Failed to fetch satellite data from CelesTrak" });
    }
});

app.listen(PORT, () => {
    console.log(`Satellite Proxy running on port ${PORT}`);
});
