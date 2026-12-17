
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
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
} = require("../controllers/disasterController");


console.log("=== DISASTER ROUTE DEBUG ===");

console.log("protect:", typeof protect);
console.log("authorizeRoles:", typeof authorizeRoles);
console.log("getAllDisasters:", typeof getAllDisasters);
console.log("getDisasterStats:", typeof getDisasterStats);
console.log("getPendingDisasterReports:", typeof getPendingDisasterReports);
console.log("getMyDisasterReports:", typeof getMyDisasterReports);
console.log("getDisasterById:", typeof getDisasterById);

console.log("============================");



// ==========================================
// PUBLIC GET ROUTES
// ==========================================

// Get all disasters
router.get("/", getAllDisasters);

// Get disaster statistics (Admin only)
router.get(
    "/stats",
    protect,
    authorizeRoles("admin"),
    getDisasterStats
);

// Get pending disaster reports (Admin only)
router.get(
    "/pending",
    protect,
    authorizeRoles("admin"),
    getPendingDisasterReports
);

// Get logged-in user's disaster reports
router.get(
    "/my-reports",
    protect,
    getMyDisasterReports
);

// Get single disaster by ID (keep last among GET routes)
router.get("/:id", getDisasterById);


// ==========================================
// POST ROUTES
// ==========================================

// Create disaster (Admin only)
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createDisaster
);

// Submit disaster report (Logged-in users)
router.post(
    "/report",
    protect,
    createDisasterReport
);


// ==========================================
// PATCH ROUTES
// ==========================================

// Approve disaster report (Admin only)
router.patch(
    "/:id/approve",
    protect,
    authorizeRoles("admin"),
    approveDisasterReport
);

// Reject disaster report (Admin only)
router.patch(
    "/:id/reject",
    protect,
    authorizeRoles("admin"),
    rejectDisasterReport
);

// Update disaster (Admin only)
router.patch(
    "/:id",
    protect,
    authorizeRoles("admin"),
    updateDisaster
);


// ==========================================
// DELETE ROUTE
// ==========================================

router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteDisaster
);

module.exports = router;
