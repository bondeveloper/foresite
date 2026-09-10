const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;
const FORESITE_CV_API =
    process.env.FORESITE_CV_API || "http://127.0.0.1:8000";


// ============================================================
// MIDDLEWARE
// ============================================================

app.use(cors());
app.use(express.json());


// ============================================================
// HEALTH CHECK
// ============================================================

app.get("/api/health", (req, res) => {

    res.json({
        system: "Foresite Application",
        status: "online",
        cv_api: FORESITE_CV_API
    });

});


// ============================================================
// CURRENT OPERATIONS
// ============================================================

app.get("/api/operations/current", async (req, res) => {

    try {

        const response = await axios.get(
            `${FORESITE_CV_API}/api/operations/current`,
            {
                timeout: 3000
            }
        );

        res.json(response.data);

    } catch (error) {

        console.error(
            "Unable to connect to Foresite CV API:",
            error.message
        );

        res.status(503).json({

            status: "unavailable",

            message:
                "Foresite CV engine is currently unavailable."

        });

    }

});


// ============================================================
// ZONES
// ============================================================

app.get("/api/operations/zones", async (req, res) => {

    try {

        const response = await axios.get(
            `${FORESITE_CV_API}/api/operations/zones`
        );

        res.json(response.data);

    } catch (error) {

        res.status(503).json({

            status: "unavailable",

            message:
                "Zone data is currently unavailable."

        });

    }

});


// ============================================================
// FLOW
// ============================================================

app.get("/api/operations/flow", async (req, res) => {

    try {

        const response = await axios.get(
            `${FORESITE_CV_API}/api/operations/flow`
        );

        res.json(response.data);

    } catch (error) {

        res.status(503).json({

            status: "unavailable",

            message:
                "Flow data is currently unavailable."

        });

    }

});


// ============================================================
// EVENTS
// ============================================================

app.get("/api/operations/events", async (req, res) => {

    try {

        const response = await axios.get(
            `${FORESITE_CV_API}/api/operations/events`
        );

        res.json(response.data);

    } catch (error) {

        res.status(503).json({

            status: "unavailable",

            message:
                "Event data is currently unavailable."

        });

    }

});


// ============================================================
// START SERVER
// ============================================================

app.listen(PORT, () => {

    console.log("");
    console.log("=================================");
    console.log("       FORESITE APPLICATION");
    console.log("=================================");
    console.log(`Application API: http://localhost:${PORT}`);
    console.log(`CV Engine API:    ${FORESITE_CV_API}`);
    console.log("=================================");
    console.log("");

});