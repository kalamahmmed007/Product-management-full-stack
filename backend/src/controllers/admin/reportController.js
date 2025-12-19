import Order from "../../models/Order.js"

export const salesReport = async (req, res) => {
    const report = await Order.find({ paymentStatus: "paid" })
    res.json(report)
}
