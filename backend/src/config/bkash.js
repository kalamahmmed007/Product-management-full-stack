// src/config/bkash.js
module.exports = {
    appKey: process.env.BKASH_APP_KEY || "your-bkash-app-key",
    appSecret: process.env.BKASH_APP_SECRET || "your-bkash-app-secret",
    username: process.env.BKASH_USERNAME || "your-bkash-username",
    password: process.env.BKASH_PASSWORD || "your-bkash-password",
    baseURL: process.env.BKASH_BASE_URL || "https://tokenized.sandbox.bkash.com", // sandbox or production
};
