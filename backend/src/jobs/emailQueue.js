import Queue from "bull";
import { sendEmail } from "../services/emailService.js";

const emailQueue = new Queue("emailQueue", {
    redis: { host: "127.0.0.1", port: 6379 }
});

emailQueue.process(async (job) => {
    try {
        const { to, subject, html } = job.data;
        await sendEmail(to, subject, html);
        return Promise.resolve();
    } catch (err) {
        return Promise.reject(err);
    }
});

export default emailQueue;
