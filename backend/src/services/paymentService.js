const axios = require("axios");
const bkashConfig = require("../config/bkash");
const nagadConfig = require("../config/nagad");
const bankCardConfig = require("../config/bankCard");

/**
 * PaymentService
 * Handles bKash, Nagad, Bank Card payments
 */
class PaymentService {
    constructor() { }

    /** ================= bKash Payment ================= */
    async payWithBkash(amount, invoiceId, phoneNumber) {
        try {
            // Step 1: Get bKash token
            const tokenRes = await axios.post(
                `${bkashConfig.baseURL}/tokenized/checkout/token/grant`,
                {
                    app_key: bkashConfig.appKey,
                    app_secret: bkashConfig.appSecret,
                    username: bkashConfig.username,
                    password: bkashConfig.password,
                },
                {
                    headers: { "Content-Type": "application/json" },
                }
            );

            const token = tokenRes.data.id_token;

            // Step 2: Create payment
            const paymentRes = await axios.post(
                `${bkashConfig.baseURL}/tokenized/checkout/create`,
                {
                    amount: amount.toString(),
                    invoice: invoiceId,
                    intent: "sale",
                    merchantInvoiceNumber: invoiceId,
                },
                {
                    headers: {
                        Authorization: token,
                        "X-APP-Key": bkashConfig.appKey,
                        "Content-Type": "application/json",
                    },
                }
            );

            return paymentRes.data;
        } catch (err) {
            throw new Error("bKash payment failed: " + err.message);
        }
    }

    /** ================= Nagad Payment ================= */
    async payWithNagad(amount, invoiceId, customerMobile) {
        try {
            const payload = {
                merchantId: nagadConfig.merchantId,
                invoice: invoiceId,
                amount: amount,
                customerMobile: customerMobile,
                callbackUrl: nagadConfig.callbackURL,
            };

            // Generate Nagad payment URL
            const res = await axios.post(`${nagadConfig.baseURL}/checkout/initiate/`, payload, {
                headers: { "Content-Type": "application/json" },
            });

            return res.data; // contains payment URL
        } catch (err) {
            throw new Error("Nagad payment failed: " + err.message);
        }
    }

    /** ================= Bank Card / SSLCommerz ================= */
    async payWithBankCard(amount, invoiceId) {
        try {
            const payload = {
                store_id: bankCardConfig.storeId,
                store_passwd: bankCardConfig.storePassword,
                total_amount: amount,
                currency: "BDT",
                tran_id: invoiceId,
                success_url: bankCardConfig.successURL,
                fail_url: bankCardConfig.failURL,
                cancel_url: bankCardConfig.cancelURL,
                ipn_url: bankCardConfig.successURL,
            };

            const res = await axios.post(`${bankCardConfig.baseURL}/gwprocess/v4/api.php`, payload, {
                headers: { "Content-Type": "application/json" },
            });

            return res.data; // contains redirect URL for payment
        } catch (err) {
            throw new Error("Bank Card payment failed: " + err.message);
        }
    }
}

module.exports = new PaymentService();
