// backend/src/routes/website/search.js
const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');
const Category = require('../../models/Category');
const Brand = require('../../models/Brand');

// ==================== SEARCH PRODUCTS ====================
router.get('/', async (req, res) => {
    try {
        const { q, category, brand, minPrice, maxPrice } = req.query;

        let filters = {};

        if (q) filters.name = { $regex: q, $options: 'i' }; // case-insensitive search by name
        if (category) filters.category = category;
        if (brand) filters.brand = brand;
        if (minPrice || maxPrice) {
            filters.price = {};
            if (minPrice) filters.price.$gte = parseFloat(minPrice);
            if (maxPrice) filters.price.$lte = parseFloat(maxPrice);
        }

        const products = await Product.find(filters)
            .populate('category', 'name')
            .populate('brand', 'name');

        res.json({ success: true, data: products });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
