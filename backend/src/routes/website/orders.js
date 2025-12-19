// backend/src/routes/website/orders.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const Order = require('../../models/Order'); // your Order model
const User = require('../../models/User');
const Product = require('../../models/Product');

// ==================== CREATE ORDER ====================
router.post(
    '/',
    [
        body('userId').notEmpty().withMessage('User ID is required'),
        body('products').isArray({ min: 1 }).withMessage('At least one product is required'),
        body('totalPrice').isFloat({ gt: 0 }).withMessage('Total price must be greater than 0'),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const { userId, products, totalPrice, shippingAddress } = req.body;

            // Optional: validate user
            const user = await User.findById(userId);
            if (!user) return res.status(404).json({ success: false, message: 'User not found' });

            // Optional: validate products
            for (let item of products) {
                const product = await Product.findById(item.productId);
                if (!product)
                    return res
                        .status(404)
                        .json({ success: false, message: `Product not found: ${item.productId}` });
            }

            const order = new Order({
                userId,
                products,
                totalPrice,
                shippingAddress,
                status: 'Pending', // default status
            });

            await order.save();
            res.status(201).json({ success: true, data: order });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== GET USER ORDERS ====================
router.get('/:userId', async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId }).populate('products.productId');
        res.json({ success: true, data: orders });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== GET ORDER BY ID ====================
router.get('/order/:id', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('products.productId');
        if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
        res.json({ success: true, data: order });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== UPDATE ORDER STATUS ====================
router.put('/:id/status', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

        const { status } = req.body;
        if (status) order.status = status;

        await order.save();
        res.json({ success: true, data: order });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== DELETE ORDER ====================
router.delete('/:id', async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);
        if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

        res.json({ success: true, data: order });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
