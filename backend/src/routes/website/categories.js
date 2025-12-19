// backend/src/routes/website/categories.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const Category = require('../../models/Category'); // your Category model

// ==================== CREATE CATEGORY ====================
router.post(
    '/',
    [body('name').notEmpty().withMessage('Category name is required')],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const { name } = req.body;

            const existingCategory = await Category.findOne({ name });
            if (existingCategory)
                return res.status(400).json({ success: false, message: 'Category already exists' });

            const category = new Category({ name });
            await category.save();

            res.status(201).json({ success: true, data: category });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== GET ALL CATEGORIES ====================
router.get('/', async (req, res) => {
    try {
        const categories = await Category.find();
        res.json({ success: true, data: categories });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== GET CATEGORY BY ID ====================
router.get('/:id', async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
        res.json({ success: true, data: category });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== UPDATE CATEGORY ====================
router.put(
    '/:id',
    [body('name').notEmpty().withMessage('Category name is required')],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const category = await Category.findById(req.params.id);
            if (!category) return res.status(404).json({ success: false, message: 'Category not found' });

            category.name = req.body.name;
            await category.save();

            res.json({ success: true, data: category });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== DELETE CATEGORY ====================
router.delete('/:id', async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);
        if (!category) return res.status(404).json({ success: false, message: 'Category not found' });

        res.json({ success: true, data: category });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
