import Order from "../../models/Order.js"

export const getAllOrders = async (_, res) => {
    const orders = await Order.find().populate("user", "name email")
    res.json(orders)
}

export const updateOrderStatus = async (req, res) => {
    const { status } = req.body
    const order = await Order.findByIdAndUpdate(
        req.params.id,
        { orderStatus: status },
        { new: true }
    )
    res.json(order)
}
