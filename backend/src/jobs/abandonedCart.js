import Cart from "../models/Cart.js";
import { sendEmail } from "../services/emailService.js";

export const sendAbandonedCartEmails = async () => {
    try {
        const carts = await Cart.find({ updatedAt: { $lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } }).populate("user items.product");
        for (const cart of carts) {
            const html = `<p>Hey ${cart.user.name}, you left some items in your cart!</p>`;
            await sendEmail(cart.user.email, "Complete your purchase", html);
        }
        console.log("Abandoned cart emails sent");
    } catch (err) {
        console.error(err);
    }
};
