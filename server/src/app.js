
const express = require("express");
const cors = require("cors");
const config = require("./config/env");
const app = express();

// Middleware
app.use(cors({
    origin: config.clientUrl,
    credentials: true
}));
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Smart Incident Management API is running!"
    });
});

module.exports = app;
