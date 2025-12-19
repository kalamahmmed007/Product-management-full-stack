// backend/src/routes/website/reviews.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const Review = require('../../models/Review'); // your Review model
const Product = require('../../models/Product');
const User = require('../../models/User');

// ==================== CREATE REVIEW ====================
router.post(
    '/',
    [
        body('userId').notEmpty().withMessage('User ID is required'),
        body('productId').notEmpty().withMessage('Product ID is required'),
        body('rating')
            .isInt({ min: 1, max: 5 })
            .withMessage('Rating must be an integer between 1 and 5'),
        body('comment').optional().isString(),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const { userId, productId, rating, comment } = req.body;

            const user = await User.findById(userId);
            if (!user) return res.status(404).json({ success: false, message: 'User not found' });

            const product = await Product.findById(productId);
            if (!product)
                return res.status(404).json({ success: false, message: 'Product not found' });

            const review = new Review({ userId, productId, rating, comment });
            await review.save();

            res.status(201).json({ success: true, data: review });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== GET ALL REVIEWS FOR PRODUCT ====================
router.get('/product/:productId', async (req, res) => {
    try {
        const reviews = await Review.find({ productId: req.params.productId }).populate(
            'userId',
            'name'
        );
        res.json({ success: true, data: reviews });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== GET REVIEW BY ID ====================
router.get('/:id', async (req, res) => {
    try {
        const review = await Review.findById(req.params.id).populate('userId', 'name');
        if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
        res.json({ success: true, data: review });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== UPDATE REVIEW ====================
router.put('/:id', async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);
        if (!review) return res.status(404).json({ success: false, message: 'Review not found' });

        const { rating, comment } = req.body;

        if (rating) review.rating = rating;
        if (comment) review.comment = comment;

        await review.save();
        res.json({ success: true, data: review });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== DELETE REVIEW ====================
router.delete('/:id', async (req, res) => {
    try {
        const review = await Review.findByIdAndDelete(req.params.id);
        if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
        res.json({ success: true, data: review });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
