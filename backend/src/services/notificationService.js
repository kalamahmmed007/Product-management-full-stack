import { sendEmail } from "./emailService.js";
import { sendSMS } from "./smsService.js";

export const notifyUser = async (user, { email, sms }) => {
    if (email) await sendEmail({ to: user.email, subject: email.subject, html: email.html });
    if (sms) await sendSMS(user.phone, sms.body);
};
