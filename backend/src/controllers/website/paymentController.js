import Order from "../../models/Order.js"

export const createPaymentIntent = async (req, res) => {
    const { orderId, method } = req.body

    const order = await Order.findById(orderId)
    if (!order) return res.status(404).json({ message: "Order not found" })

    // demo response (replace with Stripe / SSLCommerz)
    res.json({
        paymentUrl: "https://payment-gateway-url.com",
        method,
        amount: order.totalAmount
    })
}

export const paymentSuccess = async (req, res) => {
    const { orderId } = req.body

    await Order.findByIdAndUpdate(orderId, {
        paymentStatus: "paid",
        orderStatus: "processing"
    })

    res.json({ message: "Payment successful" })
}

export const paymentFail = async (req, res) => {
    const { orderId } = req.body

    await Order.findByIdAndUpdate(orderId, {
        paymentStatus: "failed"
    })

    res.json({ message: "Payment failed" })
}
