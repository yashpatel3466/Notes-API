require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const noteRoutes = require("./routes/noteRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Version 1 API routes
app.use("/api/v1/notes", noteRoutes);
app.use("/api/v1/users", userRoutes);

app.get("/", (req, res) => {
    res.send("Notes API is running");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();