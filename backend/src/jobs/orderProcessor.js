import Queue from "bull";
import Order from "../models/Order.js";
import { updateInventory } from "../services/inventoryService.js";

const orderQueue = new Queue("orderQueue", { redis: { host: "127.0.0.1", port: 6379 } });

orderQueue.process(async (job) => {
    try {
        const { orderId } = job.data;
        const order = await Order.findById(orderId).populate("items.product");
        if (!order) throw new Error("Order not found");

        await updateInventory(order.items);
        order.status = "processing";
        await order.save();
        return Promise.resolve(order);
    } catch (err) {
        return Promise.reject(err);
    }
});

export default orderQueue;
