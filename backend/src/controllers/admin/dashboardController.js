import User from "../../models/User.js"
import Product from "../../models/Product.js"
import Order from "../../models/Order.js"

export const getDashboardStats = async (req, res) => {
    const users = await User.countDocuments({ role: "user" })
    const products = await Product.countDocuments()
    const orders = await Order.countDocuments()
    const revenue = await Order.aggregate([
        { $match: { paymentStatus: "paid" } },
        { $group: { _id: null, total: { $sum: "$totalAmount" } } }
    ])

    res.json({
        users,
        products,
        orders,
        revenue: revenue[0]?.total || 0
    })
}
