// backend/src/routes/website/products.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const Product = require('../../models/Product'); // your Product model

// ==================== CREATE PRODUCT ====================
router.post(
    '/',
    [
        body('name').notEmpty().withMessage('Product name is required'),
        body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0'),
        body('category').notEmpty().withMessage('Category is required'),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const { name, description, price, category, brand, images } = req.body;

            const product = new Product({
                name,
                description,
                price,
                category,
                brand,
                images: images || [],
            });

            await product.save();
            res.status(201).json({ success: true, data: product });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== GET ALL PRODUCTS ====================
router.get('/', async (req, res) => {
    try {
        const products = await Product.find()
            .populate('category', 'name')
            .populate('brand', 'name');
        res.json({ success: true, data: products });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== GET PRODUCT BY ID ====================
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate('category', 'name')
            .populate('brand', 'name');

        if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

        res.json({ success: true, data: product });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== UPDATE PRODUCT ====================
router.put('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

        const { name, description, price, category, brand, images } = req.body;

        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price || product.price;
        product.category = category || product.category;
        product.brand = brand || product.brand;
        product.images = images || product.images;

        await product.save();
        res.json({ success: true, data: product });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== DELETE PRODUCT ====================
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

        res.json({ success: true, data: product });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
