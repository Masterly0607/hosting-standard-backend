const express = require("express");
const mysql = require("mysql2/promise");
const app = express();

const PORT = process.env.PORT || 4000;
const APP_ENV = process.env.APP_ENV || "local";

const pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "lab_db",
    waitForConnections: true,
    connectionLimit: 10 // 
});

app.get("/", (req, res) => {
    res.json({ message: "Hello from Docker + Portainer!", env: APP_ENV });
});

// Note: GET /health ហើយ pool.query(...) រត់, ទើប Pool យក Credentials ទាំងនោះ (db, root, rootpassword, lab_db) ទៅបើក Connection ភ្ជាប់ db service រត់ SELECT NOW(), ហើយទុក Connection នោះក្នុង Pool ឱ្យ Request ក្រោយៗខ្ចីប្រើបន្ត!
app.get("/health", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT NOW() AS db_time");
        res.status(200).json({ status: "UP", db: "connected", db_time: rows[0].db_time });
    } catch (err) {
        res.status(500).json({ status: "DOWN", error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`API running on port ${PORT} in [${APP_ENV}] mode`);
});