const mongoose = require("mongoose");
const crypto = require("crypto");

const helpRequestSchema = new mongoose.Schema(
    {
        // Registered user or guest
        requester: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        requesterType: {
            type: String,
            enum: ["registered", "guest"],
            required: true
        },

        // Contact information
        fullName: {
            type: String,
            required: true,
            trim: true
        },

        phone: {
            type: String,
            required: true,
            trim: true
        },

        // Emergency information
        category: {
            type: String,
            required: true,
            enum: [
                "medical",
                "food",
                "water",
                "rescue",
                "shelter",
                "missing-person",
                "other"
            ]
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 1000
        },

        peopleAffected: {
            type: Number,
            required: true,
            min: 1
        },

        // Location information
        location: {
            type: String,
            required: true,
            trim: true
        },

        latitude: {
            type: Number,
            default: null
        },

        longitude: {
            type: Number,
            default: null
        },

        // Optional connection to a reported disaster
        disaster: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Disaster",
            default: null
        },

        // Unique tracking reference
        trackingId: {
            type: String,
            unique: true,
            index: true
        },

        // Request management
        status: {
            type: String,
            enum: [
                "pending",
                "verified",
                "assigned",
                "in-progress",
                "completed",
                "rejected"
            ],
            default: "pending"
        },

        rejectionReason: {
            type: String,
            trim: true,
            default: null
        }
    },
    {
        timestamps: true
    }
);

// Generate a unique tracking ID automatically
helpRequestSchema.pre("validate", function () {
    if (!this.trackingId) {
        this.trackingId = `RESQ-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
    }
});

// Ensure registered requests have a user account
helpRequestSchema.pre("validate", function () {
    if (this.requesterType === "registered" && !this.requester) {
        this.invalidate(
            "requester",
            "Registered requests must be associated with a user."
        );
    }

    if (this.requesterType === "guest" && this.requester) {
        this.invalidate(
            "requester",
            "Guest requests cannot be associated with a user."
        );
    }
});

const HelpRequest = mongoose.model("HelpRequest", helpRequestSchema);

module.exports = HelpRequest;