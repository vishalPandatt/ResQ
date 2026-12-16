
const Disaster = require("../models/Disaster");


const createDisaster = async (req, res) => {
    try {
        const {
            title,
            description,
            type,
            severity,
            location
        } = req.body;

        if (!title || !description || !type || !severity || !location) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        const disaster = await Disaster.create({
            title,
            description,
            type,
            severity,
            location
        });

        return res.status(201).json({
            success: true,
            message: "Disaster created successfully",
            disaster
        });

    } catch (error) {
        console.error("Create disaster error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const getAllDisasters = async (req, res) => {
    try {
        const disasters = await Disaster.find()
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalDisasters: disasters.length,
            disasters
        });

    } catch (error) {
        console.error("Get disasters error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


module.exports = {
    createDisaster,
    getAllDisasters
};
