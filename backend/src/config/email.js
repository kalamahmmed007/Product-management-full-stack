const nodemailer = require("nodemailer");

// Nodemailer transporter setup
// SendGrid ব্যবহার করলে: service: 'SendGrid', auth: { user, pass }
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: process.env.EMAIL_PORT || 587,
    secure: process.env.EMAIL_SECURE === "true", // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER || "your_email@example.com",
        pass: process.env.EMAIL_PASS || "your_email_password"
    }
});

// Verify connection configuration
transporter.verify((err, success) => {
    if (err) {
        console.error("Email connection error:", err);
    } else {
        console.log("Email server is ready to take messages:", success);
    }
});

/**
 * Send email
 * @param {string} to - Recipient email
 * @param {string} subject - Email subject
 * @param {string} html - HTML content of the email
 */
const sendEmail = async (to, subject, html) => {
    try {
        const info = await transporter.sendMail({
            from: process.env.EMAIL_FROM || '"E-Commerce" <no-reply@ecommerce.com>',
            to,
            subject,
            html
        });
        return info;
    } catch (error) {
        console.error("Email send error:", error);
        throw error;
    }
};

module.exports = {
    transporter,
    sendEmail
};
