const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { setPostRoutes } = require('./routes/posts');
const { connectDB, pool } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

const startServer = async () => {
    try {
        await connectDB();
        setPostRoutes(app, pool);
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();