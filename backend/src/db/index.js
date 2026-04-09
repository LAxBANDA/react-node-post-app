const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.POSTGRES_USER || 'postgres',
    host: process.env.POSTGRES_HOST || 'localhost',
    database: process.env.POSTGRES_DB || 'postgres',
    password: process.env.POSTGRES_PASSWORD || 'miPassword',
    port: process.env.POSTGRES_PORT ? Number(process.env.POSTGRES_PORT) : 5432,
});

const ensureTables = async () => {
    const createPostsTableQuery = `
        CREATE TABLE IF NOT EXISTS posts (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            description TEXT
        )`;

    await pool.query(createPostsTableQuery);
    console.log('Ensured posts table exists');
};

const connectDB = async () => {
    try {
        await pool.connect();
        console.log('Connected to PostgreSQL database');
        await ensureTables();
    } catch (error) {
        console.error('Database connection error:', error);
        throw error;
    }
};

module.exports = {
    connectDB,
    pool,
};