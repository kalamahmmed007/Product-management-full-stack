const express = require("express");
const router = express.Router();

// Import admin sub-routes
const authRoutes = require("./auth");
const dashboardRoutes = require("./dashboard");
const productRoutes = require("./products");
const categoryRoutes = require("./categories");
const brandRoutes = require("./brands");
const orderRoutes = require("./orders");
const userRoutes = require("./users");
const couponRoutes = require("./coupons");
const reviewRoutes = require("./reviews");
const settingsRoutes = require("./settings");
const reportRoutes = require("./reports");
const analyticsRoutes = require("./analytics");

// Use sub-routes
router.use("/auth", authRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/products", productRoutes);
router.use("/categories", categoryRoutes);
router.use("/brands", brandRoutes);
router.use("/orders", orderRoutes);
router.use("/users", userRoutes);
router.use("/coupons", couponRoutes);
router.use("/reviews", reviewRoutes);
router.use("/settings", settingsRoutes);
router.use("/reports", reportRoutes);
router.use("/analytics", analyticsRoutes);

module.exports = router; 