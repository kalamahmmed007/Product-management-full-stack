import twilio from "twilio";

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

export const sendSMS = async (to, body) => {
    try {
        await client.messages.create({ body, from: process.env.TWILIO_FROM, to });
    } catch (err) {
        console.error("SMS send error:", err);
        throw new Error("SMS could not be sent");
    }
};
