const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const { body, validationResult } = require('express-validator');
const Payment = require('../../models/Payment');

// ==================== STRIPE FACTORY ====================
const getStripe = () => {
    if (!process.env.STRIPE_SECRET_KEY) {
        throw new Error('❌ STRIPE_SECRET_KEY missing in environment variables');
    }
    return new Stripe(process.env.STRIPE_SECRET_KEY);
};

// ==================== CREATE PAYMENT INTENT ====================
router.post(
    '/create-intent',
    [
        body('amount')
            .isFloat({ gt: 0 })
            .withMessage('Amount must be greater than 0'),
        body('currency')
            .notEmpty()
            .withMessage('Currency is required'),
        body('userId')
            .notEmpty()
            .withMessage('User ID is required'),
        body('orderId')
            .notEmpty()
            .withMessage('Order ID is required'),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res
                    .status(400)
                    .json({ success: false, errors: errors.array() });
            }

            const { amount, currency, userId, orderId } = req.body;

            const stripe = getStripe();

            const paymentIntent = await stripe.paymentIntents.create({
                amount: Math.round(amount * 100), // cents
                currency,
                metadata: {
                    userId,
                    orderId,
                },
                automatic_payment_methods: {
                    enabled: true,
                },
            });

            res.status(200).json({
                success: true,
                clientSecret: paymentIntent.client_secret,
            });
        } catch (err) {
            console.error('Stripe create-intent error:', err.message);
            res.status(500).json({
                success: false,
                message: err.message || 'Payment intent failed',
            });
        }
    }
);

// ==================== CONFIRM PAYMENT (SAVE RECORD) ====================
router.post(
    '/confirm',
    [
        body('userId').notEmpty().withMessage('User ID is required'),
        body('orderId').notEmpty().withMessage('Order ID is required'),
        body('paymentIntentId')
            .notEmpty()
            .withMessage('Payment Intent ID is required'),
        body('amount')
            .isFloat({ gt: 0 })
            .withMessage('Amount must be greater than 0'),
        body('currency')
            .notEmpty()
            .withMessage('Currency is required'),
        body('status')
            .notEmpty()
            .withMessage('Status is required'),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res
                    .status(400)
                    .json({ success: false, errors: errors.array() });
            }

            const {
                userId,
                orderId,
                paymentIntentId,
                amount,
                currency,
                status,
            } = req.body;

            const payment = await Payment.create({
                userId,
                orderId,
                paymentIntentId,
                amount,
                currency,
                status,
            });

            res.status(201).json({
                success: true,
                data: payment,
            });
        } catch (err) {
            console.error('Payment confirm error:', err.message);
            res.status(500).json({
                success: false,
                message: 'Payment confirmation failed',
            });
        }
    }
);

module.exports = router;
