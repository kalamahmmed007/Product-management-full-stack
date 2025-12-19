// src/config/nagad.js
module.exports = {
    merchantId: process.env.NAGAD_MERCHANT_ID || "your-nagad-merchant-id",
    merchantSecret: process.env.NAGAD_MERCHANT_SECRET || "your-nagad-secret",
    baseURL: process.env.NAGAD_BASE_URL || "https://sandbox.mynagad.com", // sandbox or production
    callbackURL: process.env.NAGAD_CALLBACK_URL || "https://yourdomain.com/api/payment/nagad/callback",
};
