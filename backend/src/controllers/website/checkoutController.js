const PaymentService = require("../../services/paymentService");
const { validationResult } = require("express-validator");

class CheckoutController {
    /** Customer Checkout Payment */
    async checkout(req, res) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(422).json({ errors: errors.array() });
            }

            const { amount, method, invoiceId, phone } = req.body;
            let paymentResponse;

            switch (method) {
                case "bkash":
                    paymentResponse = await PaymentService.payWithBkash(amount, invoiceId, phone);
                    break;
                case "nagad":
                    paymentResponse = await PaymentService.payWithNagad(amount, invoiceId, phone);
                    break;
                case "bankCard":
                    paymentResponse = await PaymentService.payWithBankCard(amount, invoiceId);
                    break;
                default:
                    return res.status(400).json({ message: "Invalid payment method" });
            }

            // Payment Response could include redirect URL, token, etc.
            res.json({ success: true, payment: paymentResponse });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }

    /** Payment Success Callback */
    async paymentSuccess(req, res) {
        const { tran_id, status } = req.query;
        // TODO: Update order status in DB
        res.json({ success: true, tran_id, status });
    }

    /** Payment Fail Callback */
    async paymentFail(req, res) {
        const { tran_id, status } = req.query;
        // TODO: Mark order as failed in DB
        res.json({ success: false, tran_id, status });
    }
}

module.exports = new CheckoutController();
