import mongoose from "mongoose"

const shippingSchema = new mongoose.Schema({
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
    address: Object,
    courier: String,
    trackingId: String,
    status: String
}, { timestamps: true })

export default mongoose.model("Shipping", shippingSchema)
