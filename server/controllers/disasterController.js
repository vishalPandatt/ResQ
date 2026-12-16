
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
        const { type, severity, status, location } = req.query;

        // Build dynamic filter
        const filter = {};

        if (type) {
            filter.type = type.toLowerCase();
        }

        if (severity) {
            filter.severity = severity.toLowerCase();
        }

        if (status) {
            filter.status = status.toLowerCase();
        }

        if (location) {
            filter.location = {
                $regex: location,
                $options: "i"
            };
        }

        const disasters = await Disaster.find(filter)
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



const getDisasterById = async (req, res) => {
    try {
        const { id } = req.params;

        // Find disaster by ID
        const disaster = await Disaster.findById(id);

        if (!disaster) {
            return res.status(404).json({
                success: false,
                message: "Disaster not found"
            });
        }

        return res.status(200).json({
            success: true,
            disaster
        });

    } catch (error) {
        console.error("Get disaster error:", error);

        // Handle invalid MongoDB ID
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid disaster ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const updateDisaster = async (req, res) => {
    try {
        const { id } = req.params;

        const allowedFields = [
            "title",
            "description",
            "type",
            "severity",
            "location",
            "status"
        ];

        const updates = {};

        // Accept only allowed fields
        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one field to update"
            });
        }

        const disaster = await Disaster.findByIdAndUpdate(
            id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!disaster) {
            return res.status(404).json({
                success: false,
                message: "Disaster not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Disaster updated successfully",
            disaster
        });

    } catch (error) {
        console.error("Update disaster error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid disaster ID"
            });
        }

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


const deleteDisaster = async (req, res) => {
    try {
        const { id } = req.params;

        const disaster = await Disaster.findByIdAndDelete(id);

        if (!disaster) {
            return res.status(404).json({
                success: false,
                message: "Disaster not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Disaster deleted successfully"
        });

    } catch (error) {
        console.error("Delete disaster error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid disaster ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


module.exports = {
    createDisaster,
    getAllDisasters,
    getDisasterById,
    updateDisaster,
    deleteDisaster
};