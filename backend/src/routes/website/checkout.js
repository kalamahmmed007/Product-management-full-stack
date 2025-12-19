// backend/src/routes/website/checkout.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const Checkout = require('../../models/Checkout'); // make sure you have a Checkout model
const User = require('../../models/User'); // optional: validate user
const Product = require('../../models/Product'); // optional: validate products

// ==================== CREATE CHECKOUT ====================
router.post(
    '/',
    [
        body('userId').notEmpty().withMessage('User ID is required'),
        body('cartItems').isArray({ min: 1 }).withMessage('Cart items are required'),
        body('totalAmount').isFloat({ gt: 0 }).withMessage('Total amount must be greater than 0'),
        body('shippingAddress').notEmpty().withMessage('Shipping address is required'),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ success: false, errors: errors.array() });
            }

            const { userId, cartItems, totalAmount, shippingAddress } = req.body;

            // Optional: validate user exists
            const user = await User.findById(userId);
            if (!user) return res.status(404).json({ success: false, message: 'User not found' });

            // Optional: validate products exist
            for (let item of cartItems) {
                const product = await Product.findById(item.productId);
                if (!product) return res.status(404).json({ success: false, message: `Product ${item.productId} not found` });
            }

            const newCheckout = new Checkout({
                userId,
                cartItems,
                totalAmount,
                shippingAddress,
                createdAt: new Date(),
            });

            await newCheckout.save();
            res.status(201).json({ success: true, data: newCheckout });
        } catch (error) {
            console.error(error);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== GET ALL CHECKOUTS ====================
router.get('/', async (req, res) => {
    try {
        const checkouts = await Checkout.find();
        res.json({ success: true, data: checkouts });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== GET CHECKOUT BY ID ====================
router.get('/:id', async (req, res) => {
    try {
        const checkout = await Checkout.findById(req.params.id);
        if (!checkout) return res.status(404).json({ success: false, message: 'Checkout not found' });
        res.json({ success: true, data: checkout });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== UPDATE CHECKOUT ====================
router.put('/:id', async (req, res) => {
    try {
        const checkout = await Checkout.findById(req.params.id);
        if (!checkout) return res.status(404).json({ success: false, message: 'Checkout not found' });

        const { cartItems, totalAmount, shippingAddress } = req.body;
        checkout.cartItems = cartItems || checkout.cartItems;
        checkout.totalAmount = totalAmount || checkout.totalAmount;
        checkout.shippingAddress = shippingAddress || checkout.shippingAddress;

        await checkout.save();
        res.json({ success: true, data: checkout });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== DELETE CHECKOUT ====================
router.delete('/:id', async (req, res) => {
    try {
        const checkout = await Checkout.findByIdAndDelete(req.params.id);
        if (!checkout) return res.status(404).json({ success: false, message: 'Checkout not found' });
        res.json({ success: true, data: checkout });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
