
const mongoose = require("mongoose");

const disasterSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        type: {
            type: String,
            required: true,
            enum: [
                "flood",
                "earthquake",
                "fire",
                "cyclone",
                "landslide",
                "tsunami",
                "drought",
                "other"
            ]
        },

        severity: {
            type: String,
            required: true,
            enum: ["low", "medium", "high", "critical"]
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        reportedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: function () {
                return this.status === "reported";
            }
        },

        rejectionReason: {
            type: String,
            trim: true,
            default: null
        },

        status: {
            type: String,
            enum: ["reported", "active", "resolved", "rejected"],
            default: "active"
        },

        latitude: {
        type: Number,
        default: null,
        },
        
        longitude: {
        type: Number,
        default: null,
        },
    },
    {
        timestamps: true
    }
);

const Disaster = mongoose.model("Disaster", disasterSchema);

module.exports = Disaster;
