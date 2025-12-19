// backend/src/routes/website/cart.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const Cart = require('../../models/Cart'); // your Cart model
const Product = require('../../models/Product'); // optional: validate product
const User = require('../../models/User'); // optional: validate user

// ==================== ADD ITEM TO CART ====================
router.post(
    '/',
    [
        body('userId').notEmpty().withMessage('User ID is required'),
        body('productId').notEmpty().withMessage('Product ID is required'),
        body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be greater than 0'),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const { userId, productId, quantity } = req.body;

            // Optional: validate user
            const user = await User.findById(userId);
            if (!user) return res.status(404).json({ success: false, message: 'User not found' });

            // Optional: validate product
            const product = await Product.findById(productId);
            if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

            // Check if user already has this product in cart
            let cartItem = await Cart.findOne({ userId, productId });
            if (cartItem) {
                cartItem.quantity += quantity;
                await cartItem.save();
            } else {
                cartItem = new Cart({ userId, productId, quantity });
                await cartItem.save();
            }

            res.status(201).json({ success: true, data: cartItem });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== GET USER CART ====================
router.get('/:userId', async (req, res) => {
    try {
        const cartItems = await Cart.find({ userId: req.params.userId }).populate('productId');
        res.json({ success: true, data: cartItems });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== UPDATE CART ITEM ====================
router.put('/:id', async (req, res) => {
    try {
        const cartItem = await Cart.findById(req.params.id);
        if (!cartItem) return res.status(404).json({ success: false, message: 'Cart item not found' });

        const { quantity } = req.body;
        if (quantity) cartItem.quantity = quantity;

        await cartItem.save();
        res.json({ success: true, data: cartItem });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== DELETE CART ITEM ====================
router.delete('/:id', async (req, res) => {
    try {
        const cartItem = await Cart.findByIdAndDelete(req.params.id);
        if (!cartItem) return res.status(404).json({ success: false, message: 'Cart item not found' });

        res.json({ success: true, data: cartItem });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
