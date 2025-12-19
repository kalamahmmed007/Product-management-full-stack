// backend/src/routes/website/profile.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const User = require('../../models/User'); // your User model

// ==================== GET USER PROFILE ====================
router.get('/:userId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).select('-password'); // exclude password
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        res.json({ success: true, data: user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==================== UPDATE USER PROFILE ====================
router.put(
    '/:userId',
    [
        body('name').optional().isString().withMessage('Name must be a string'),
        body('email').optional().isEmail().withMessage('Invalid email address'),
        body('phone').optional().isMobilePhone().withMessage('Invalid phone number'),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const user = await User.findById(req.params.userId);
            if (!user) return res.status(404).json({ success: false, message: 'User not found' });

            const { name, email, phone, address } = req.body;

            if (name) user.name = name;
            if (email) user.email = email;
            if (phone) user.phone = phone;
            if (address) user.address = address;

            await user.save();
            res.json({ success: true, data: user });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== DELETE USER PROFILE ====================
router.delete('/:userId', async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.userId);
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });

        res.json({ success: true, message: 'User profile deleted', data: user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
