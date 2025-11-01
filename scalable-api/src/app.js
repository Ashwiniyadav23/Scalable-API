const express = require('express');
const app = express();
const dataRoutes = require('./routes/dataRoutes');

app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.use('/api', dataRoutes);

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Welcome to the Scalable API!' });
});

app.use((req, res, next) => {
    res.status(404).json({ message: 'Route Not Found' });
});


app.use((err, req, res, next) => {
    console.error('Global error handler:', err.stack);
    res.status(500).json({
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
    });
});

module.exports = app;