import Order from "../models/Order.js";
import OrderItem from "../models/OrderItem.js";
import Product from "../models/Product.js";

export const createOrder = async (userId, items, paymentInfo) => {
    const order = await Order.create({ user: userId, paymentInfo });

    const orderItems = await Promise.all(items.map(async item => {
        const product = await Product.findById(item.productId);
        product.stock -= item.quantity;
        await product.save();

        return OrderItem.create({
            order: order._id,
            product: product._id,
            quantity: item.quantity,
            price: product.price,
        });
    }));

    order.items = orderItems.map(i => i._id);
    await order.save();
    return order;
};
