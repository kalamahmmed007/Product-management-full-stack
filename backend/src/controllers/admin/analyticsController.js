import Order from "../../models/Order.js"

export const analyticsData = async (_, res) => {
    const data = await Order.aggregate([
        { $group: { _id: "$orderStatus", count: { $sum: 1 } } }
    ])
    res.json(data)
}
