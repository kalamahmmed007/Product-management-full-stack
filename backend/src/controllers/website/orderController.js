// backend/src/controllers/website/orderController.js

import Order from "../../models/Order.js";
import Cart from "../../models/Cart.js";
import Product from "../../models/Product.js";

/**
 * ➕ Place a new order
 */
export const placeOrder = async (req, res) => {
    try {
        const { items, shippingAddress, paymentMethod } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: "No items in order" });
        }

        // Calculate total price
        let totalPrice = 0;
        for (const i of items) {
            const product = await Product.findById(i.product);
            if (!product) return res.status(404).json({ message: "Product not found" });
            if (product.stock < i.quantity) return res.status(400).json({ message: `Out of stock: ${product.name}` });

            totalPrice += product.price * i.quantity;
            product.stock -= i.quantity;
            await product.save();
        }

        // Create the order
        const order = await Order.create({
            user: req.user.id,
            items,
            shippingAddress,
            paymentMethod,
            totalPrice,
            status: "pending",
        });

        // Clear user's cart
        await Cart.findOneAndDelete({ user: req.user.id });

        res.status(201).json({ message: "Order placed successfully", order });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * 🧾 Get all orders of logged-in user
 */
export const myOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id })
            .populate("items.product", "name price images")
            .sort({ createdAt: -1 });

        res.json({ orders });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * 🔄 Update order status (admin only)
 */
export const updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;

        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ message: "Order not found" });

        order.status = status;
        await order.save();

        res.json({ message: "Order status updated", order });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
