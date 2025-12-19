// src/config/bankCard.js
module.exports = {
    provider: process.env.BANK_PROVIDER || "sslcommerz", // Or any other
    storeId: process.env.BANK_STORE_ID || "your-store-id",
    storePassword: process.env.BANK_STORE_PASSWORD || "your-store-password",
    baseURL: process.env.BANK_BASE_URL || "https://sandbox.sslcommerz.com", // Sandbox or live
    successURL: process.env.BANK_SUCCESS_URL || "https://yourdomain.com/api/payment/success",
    failURL: process.env.BANK_FAIL_URL || "https://yourdomain.com/api/payment/fail",
    cancelURL: process.env.BANK_CANCEL_URL || "https://yourdomain.com/api/payment/cancel",
};
