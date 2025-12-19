import mongoose from "mongoose"

const couponSchema = new mongoose.Schema({
    code: String,
    discount: Number,
    expiresAt: Date,
    minAmount: Number,
    isActive: { type: Boolean, default: true }
})

export default mongoose.model("Coupon", couponSchema)
