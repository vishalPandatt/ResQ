
const Disaster = require("../models/Disaster");


const createDisaster = async (req, res) => {
    try {
        const {
            title,
            description,
            type,
            severity,
            location,
            latitude,
            longitude,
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
            location,
            latitude,
            longitude,
            reportedBy: req.user._id,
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
        const {
            type,
            severity,
            status,
            location,
            page = 1,
            limit = 10
        } = req.query;

        const filter = {};

        if (type) filter.type = type.toLowerCase();
        if (severity) filter.severity = severity.toLowerCase();
        if (status) filter.status = status.toLowerCase();

        if (location) {
            filter.location = {
                $regex: location,
                $options: "i"
            };
        }

        const currentPage = Math.max(1, parseInt(page, 10) || 1);
        const perPage = Math.min(
            100,
            Math.max(1, parseInt(limit, 10) || 10)
        );

        const skip = (currentPage - 1) * perPage;

        const totalDisasters = await Disaster.countDocuments(filter);

        const disasters = await Disaster.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(perPage);

        return res.status(200).json({
            success: true,
            totalDisasters,
            currentPage,
            totalPages: Math.ceil(totalDisasters / perPage),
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


const getDisasterStats = async (req, res) => {
    try {
        const [
            totalDisasters,
            activeDisasters,
            resolvedDisasters,
            severityStats,
            typeStats
        ] = await Promise.all([
            Disaster.countDocuments(),

            Disaster.countDocuments({ status: "active" }),

            Disaster.countDocuments({ status: "resolved" }),

            Disaster.aggregate([
                {
                    $group: {
                        _id: "$severity",
                        count: { $sum: 1 }
                    }
                }
            ]),

            Disaster.aggregate([
                {
                    $group: {
                        _id: "$type",
                        count: { $sum: 1 }
                    }
                }
            ])
        ]);

        return res.status(200).json({
            success: true,
            statistics: {
                totalDisasters,
                activeDisasters,
                resolvedDisasters,
                severityStats,
                typeStats
            }
        });

    } catch (error) {
        console.error("Disaster statistics error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const createDisasterReport = async (req, res) => {
    try {
        const {
            title,
            description,
            type,
            severity,
            location,
            latitude,
            longitude,
        } = req.body;

        // Validate required fields
        if (!title || !description || !type || !severity || !location) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        // Create report
                const disaster = await Disaster.create({
            title,
            description,
            type,
            severity,
            location,
            latitude,
            longitude,
            status: "reported",
            reportedBy: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Disaster report submitted successfully. Waiting for admin verification.",
            disaster
        });

    } catch (error) {
        console.error("Create disaster report error:", error);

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


const approveDisasterReport = async (req, res) => {
    try {
        const { id } = req.params;

        const disaster = await Disaster.findById(id);

        if (!disaster) {
            return res.status(404).json({
                success: false,
                message: "Disaster report not found"
            });
        }

        // Only pending reports can be approved
        if (disaster.status !== "reported") {
            return res.status(400).json({
                success: false,
                message: "This report is not pending approval"
            });
        }

        // Approve the report
        disaster.status = "active";

        await disaster.save();

        return res.status(200).json({
            success: true,
            message: "Disaster report approved successfully",
            disaster
        });

    } catch (error) {
        console.error("Approve disaster report error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid disaster report ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const getPendingDisasterReports = async (req, res) => {
    try {
        const reports = await Disaster.find({
            status: "reported"
        })
            .populate("reportedBy", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalReports: reports.length,
            reports
        });

    } catch (error) {
        console.error("Get pending reports error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const rejectDisasterReport = async (req, res) => {
    try {
        const { id } = req.params;
        const { rejectionReason } = req.body;

        // Validate rejection reason
        if (!rejectionReason || !rejectionReason.trim()) {
            return res.status(400).json({
                success: false,
                message: "Rejection reason is required"
            });
        }

        // Find disaster report
        const disaster = await Disaster.findById(id);

        if (!disaster) {
            return res.status(404).json({
                success: false,
                message: "Disaster report not found"
            });
        }

        // Only pending reports can be rejected
        if (disaster.status !== "reported") {
            return res.status(400).json({
                success: false,
                message: "Only pending reports can be rejected"
            });
        }

        // Update report
        disaster.status = "rejected";
        disaster.rejectionReason = rejectionReason.trim();

        await disaster.save();

        return res.status(200).json({
            success: true,
            message: "Disaster report rejected successfully",
            disaster
        });

    } catch (error) {
        console.error("Reject disaster report error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid disaster report ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const getMyDisasterReports = async (req, res) => {
    try {
        const reports = await Disaster.find({
            reportedBy: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalReports: reports.length,
            reports
        });

    } catch (error) {
        console.error("Get my disaster reports error:", error);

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
    deleteDisaster,
    getDisasterStats,
    createDisasterReport,
    approveDisasterReport,
    getPendingDisasterReports,
    rejectDisasterReport,
    getMyDisasterReports
};