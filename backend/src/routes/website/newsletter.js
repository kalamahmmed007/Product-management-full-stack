// backend/src/routes/website/newsletter.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const Newsletter = require('../../models/Newsletter'); // your Newsletter model

// ==================== SUBSCRIBE ====================
router.post(
    '/subscribe',
    [body('email').isEmail().withMessage('Valid email is required')],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const { email } = req.body;

            let subscriber = await Newsletter.findOne({ email });
            if (subscriber)
                return res.status(400).json({ success: false, message: 'Email already subscribed' });

            subscriber = new Newsletter({ email });
            await subscriber.save();

            res.status(201).json({ success: true, message: 'Subscribed successfully', data: subscriber });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== UNSUBSCRIBE ====================
router.post(
    '/unsubscribe',
    [body('email').isEmail().withMessage('Valid email is required')],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty())
                return res.status(400).json({ success: false, errors: errors.array() });

            const { email } = req.body;

            const subscriber = await Newsletter.findOneAndDelete({ email });
            if (!subscriber)
                return res.status(404).json({ success: false, message: 'Email not found' });

            res.json({ success: true, message: 'Unsubscribed successfully', data: subscriber });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: 'Server error' });
        }
    }
);

// ==================== GET ALL SUBSCRIBERS ====================
router.get('/', async (req, res) => {
    try {
        const subscribers = await Newsletter.find();
        res.json({ success: true, data: subscribers });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
