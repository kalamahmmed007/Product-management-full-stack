// backend/src/routes/website/brands.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const Brand = require('../../models/Brand'); // your Brand model

// ==================== CREATE BRAND ====================
router.post(
    '/',
    [body('name').notEmpty().withMessage('Brand name is required')],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const { name } = req.body;

            const existingBrand = await Brand.findOne({ name });
            if (existingBrand)
                return res.status(400).json({ success: false, message: 'Brand already exists' });

            const brand = new Brand({ name });
            await brand.save();

            res.status(201).json({ success: true, data: brand });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== GET ALL BRANDS ====================
router.get('/', async (req, res) => {
    try {
        const brands = await Brand.find();
        res.json({ success: true, data: brands });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== GET BRAND BY ID ====================
router.get('/:id', async (req, res) => {
    try {
        const brand = await Brand.findById(req.params.id);
        if (!brand) return res.status(404).json({ success: false, message: 'Brand not found' });
        res.json({ success: true, data: brand });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== UPDATE BRAND ====================
router.put(
    '/:id',
    [body('name').notEmpty().withMessage('Brand name is required')],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const brand = await Brand.findById(req.params.id);
            if (!brand) return res.status(404).json({ success: false, message: 'Brand not found' });

            brand.name = req.body.name;
            await brand.save();

            res.json({ success: true, data: brand });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== DELETE BRAND ====================
router.delete('/:id', async (req, res) => {
    try {
        const brand = await Brand.findByIdAndDelete(req.params.id);
        if (!brand) return res.status(404).json({ success: false, message: 'Brand not found' });

        res.json({ success: true, data: brand });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
