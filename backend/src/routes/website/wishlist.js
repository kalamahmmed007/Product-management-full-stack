// backend/src/routes/website/wishlist.js
const express = require('express');
const router = express.Router();
const Wishlist = require('../../models/Wishlist'); // your Wishlist model
const Product = require('../../models/Product');
const User = require('../../models/User');

// ==================== ADD TO WISHLIST ====================
router.post('/', async (req, res) => {
    try {
        const { userId, productId } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({ success: false, message: 'User ID and Product ID are required' });
        }

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

        let wishlist = await Wishlist.findOne({ userId });
        if (!wishlist) {
            wishlist = new Wishlist({ userId, products: [productId] });
        } else {
            if (wishlist.products.includes(productId))
                return res.status(400).json({ success: false, message: 'Product already in wishlist' });
            wishlist.products.push(productId);
        }

        await wishlist.save();
        res.status(201).json({ success: true, data: wishlist });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== GET USER WISHLIST ====================
router.get('/:userId', async (req, res) => {
    try {
        const wishlist = await Wishlist.findOne({ userId: req.params.userId }).populate('products');
        if (!wishlist) return res.json({ success: true, data: [] });
        res.json({ success: true, data: wishlist.products });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== REMOVE FROM WISHLIST ====================
router.delete('/', async (req, res) => {
    try {
        const { userId, productId } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({ success: false, message: 'User ID and Product ID are required' });
        }

        const wishlist = await Wishlist.findOne({ userId });
        if (!wishlist) return res.status(404).json({ success: false, message: 'Wishlist not found' });

        wishlist.products = wishlist.products.filter(
            (id) => id.toString() !== productId.toString()
        );

        await wishlist.save();
        res.json({ success: true, data: wishlist });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
