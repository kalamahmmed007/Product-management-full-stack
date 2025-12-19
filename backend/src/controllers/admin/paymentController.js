const PaymentService = require("../../services/paymentService");
const { validationResult } = require("express-validator");

class AdminPaymentController {
    /** Checkout / Initiate Payment by Admin */
    async initiatePayment(req, res) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(422).json({ errors: errors.array() });
            }

            const { amount, method, invoiceId, phone } = req.body;
            let response;

            switch (method) {
                case "bkash":
                    response = await PaymentService.payWithBkash(amount, invoiceId, phone);
                    break;
                case "nagad":
                    response = await PaymentService.payWithNagad(amount, invoiceId, phone);
                    break;
                case "bankCard":
                    response = await PaymentService.payWithBankCard(amount, invoiceId);
                    break;
                default:
                    return res.status(400).json({ message: "Invalid payment method" });
            }

            res.json({ success: true, payment: response });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
}

module.exports = new AdminPaymentController();
