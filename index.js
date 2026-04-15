const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'Name Classifier API is running!' });
});

// Main classification endpoint
app.get('/api/classify', async (req, res) => {
    const { name } = req.query;

    // Error Case 1: Missing or empty name
    if (!name || name.trim() === '') {
        return res.status(400).json({
            status: 'error',
            message: 'Missing or empty name parameter'
        });
    }

    // Error Case 2: Name is not a string
    if (typeof name !== 'string') {
        return res.status(422).json({
            status: 'error',
            message: 'name is not a string'
        });
    }

    try {
        // Call Genderize API
        const response = await axios.get('https://api.genderize.io/', {
            params: { name: name },
            timeout: 5000
        });

        const genderizeData = response.data;

        // Error Case 3: No prediction available
        if (!genderizeData.gender || genderizeData.count === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'No prediction available for the provided name'
            });
        }

        // Transform the data
        const sample_size = genderizeData.count;
        const is_confident = (genderizeData.probability >= 0.7 && sample_size >= 100);
        const processed_at = new Date().toISOString();

        // Success response
        return res.status(200).json({
            status: 'success',
            data: {
                name: name,
                gender: genderizeData.gender,
                probability: genderizeData.probability,
                sample_size: sample_size,
                is_confident: is_confident,
                processed_at: processed_at
            }
        });

    } catch (error) {
        console.error('API Error:', error.message);

        if (error.code === 'ECONNABORTED' || error.code === 'ENOTFOUND' || error.response?.status === 502) {
            return res.status(502).json({
                status: 'error',
                message: 'Upstream service error'
            });
        }

        return res.status(500).json({
            status: 'error',
            message: 'Internal server error'
        });
    }
});

app.listen(PORT, () => {
    console.log("Server running on http://localhost:3000");
    console.log('Test with: http://localhost:3000/api/classify?name=john');
});