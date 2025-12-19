import mongoose from "mongoose"

const settingSchema = new mongoose.Schema({
    siteName: String,
    logo: String,
    currency: String,
    shippingCharge: Number
})

export default mongoose.model("Setting", settingSchema)
