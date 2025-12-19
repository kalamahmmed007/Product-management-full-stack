import mongoose from "mongoose"

const addressSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: String,
    phone: String,
    addressLine: String,
    city: String,
    area: String,
    postalCode: String,
    country: String,
    isDefault: { type: Boolean, default: false }
}, { timestamps: true })

export default mongoose.model("Address", addressSchema)
