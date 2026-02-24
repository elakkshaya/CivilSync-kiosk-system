// CivicSync Backend Server (Basic Structure)

const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('CivicSync Backend Running');
});

// Mock API Endpoint
app.get('/api/services', (req, res) => {
    res.json({
        services: ['Electricity', 'Gas', 'Municipal']
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
