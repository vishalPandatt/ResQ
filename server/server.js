require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const volunteerRoutes = require("./routes/volunteerRoutes");
const disasterRoutes = require("./routes/disasterRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const newsRoutes = require("./routes/newsRoutes");

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/volunteer", volunteerRoutes);
app.use("/api/disasters", disasterRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/news", newsRoutes);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ResQ backend is running successfully"
    });
});

const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`ResQ server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();