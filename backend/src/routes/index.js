// backend/src/routes/index.js
const express = require('express');
const router = express.Router();

// ------------------- HELPER TO SAFELY IMPORT ROUTES -------------------
function safeRouteImport(path, name) {
    try {
        const route = require(path);
        if (!route || typeof route !== 'function') {
            console.warn(`⚠️  Route "${name}" does not export a valid router function.`);
            return null;
        }
        return route;
    } catch (err) {
        console.warn(`⚠️  Route file "${name}" not found at path: ${path}`);
        return null;
    }
}

// ==================== ADMIN ROUTES ====================
const adminRoutes = {
    auth: safeRouteImport('./admin/auth', 'admin/auth'),
    dashboard: safeRouteImport('./admin/dashboard', 'admin/dashboard'),
    products: safeRouteImport('./admin/products', 'admin/products'),
    categories: safeRouteImport('./admin/categories', 'admin/categories'),
    brands: safeRouteImport('./admin/brands', 'admin/brands'),
    orders: safeRouteImport('./admin/orders', 'admin/orders'),
    customers: safeRouteImport('./admin/users', 'admin/users'),
    coupons: safeRouteImport('./admin/coupons', 'admin/coupons'),
    reviews: safeRouteImport('./admin/reviews', 'admin/reviews'),
    settings: safeRouteImport('./admin/settings', 'admin/settings'),
    reports: safeRouteImport('./admin/reports', 'admin/reports'),
    analytics: safeRouteImport('./admin/analytics', 'admin/analytics'),
};

// Mount admin routes safely
Object.entries(adminRoutes).forEach(([key, route]) => {
    if (route) router.use(`/admin/${key}`, route);
});

// ==================== WEBSITE ROUTES ====================
const websiteRoutes = {
    auth: safeRouteImport('./website/auth', 'website/auth'),
    addresses: safeRouteImport('./website/addresses', 'website/addresses'),
    products: safeRouteImport('./website/products', 'website/products'),
    categories: safeRouteImport('./website/categories', 'website/categories'),
    brands: safeRouteImport('./website/brands', 'website/brands'),
    cart: safeRouteImport('./website/cart', 'website/cart'),
    wishlist: safeRouteImport('./website/wishlist', 'website/wishlist'),
    orders: safeRouteImport('./website/orders', 'website/orders'),
    reviews: safeRouteImport('./website/reviews', 'website/reviews'),
    profile: safeRouteImport('./website/profile', 'website/profile'),
    payment: safeRouteImport('./website/payment', 'website/payment'),
    search: safeRouteImport('./website/search', 'website/search'),
    newsletter: safeRouteImport('./website/newsletter', 'website/newsletter'),
    checkout: safeRouteImport('./website/checkout', 'website/checkout'),
};

// Mount website routes safely
Object.entries(websiteRoutes).forEach(([key, route]) => {
    console.log(key, route);
    if (route) router.use(`/${key}`, route);
});

// ==================== API INFO ROUTE ====================
router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'E-commerce API',
        version: '1.0.0',
        endpoints: {
            admin: Object.keys(adminRoutes).map((k) => `/api/admin/${k}`),
            website: Object.keys(websiteRoutes).map((k) => `/api/${k}`),
        },
    });
});

module.exports = router;
