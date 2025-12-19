// backend/src/routes/website/auth.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../../models/User'); // your User model

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

// ==================== REGISTER ====================
router.post(
    '/register',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email is required'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const { name, email, password } = req.body;

            let user = await User.findOne({ email });
            if (user) return res.status(400).json({ success: false, message: 'Email already exists' });

            const hashedPassword = await bcrypt.hash(password, 10);

            user = new User({
                name,
                email,
                password: hashedPassword,
            });

            await user.save();

            const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });

            res.status(201).json({ success: true, token, user: { id: user._id, name, email } });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== LOGIN ====================
router.post(
    '/login',
    [
        body('email').isEmail().withMessage('Valid email is required'),
        body('password').notEmpty().withMessage('Password is required'),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const { email, password } = req.body;

            const user = await User.findOne({ email });
            if (!user) return res.status(400).json({ success: false, message: 'Invalid credentials' });

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) return res.status(400).json({ success: false, message: 'Invalid credentials' });

            const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });

            res.json({ success: true, token, user: { id: user._id, name: user.name, email } });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== GET CURRENT USER ====================
const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ success: false, message: 'No token provided' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

router.get('/me', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        res.json({ success: true, user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
