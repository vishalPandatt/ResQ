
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

        status: {
            type: String,
            enum: ["active", "resolved"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

const Disaster = mongoose.model("Disaster", disasterSchema);

module.exports = Disaster;
