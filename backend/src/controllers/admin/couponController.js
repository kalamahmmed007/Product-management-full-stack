import Coupon from "../../models/Coupon.js"

export const getCoupons = async (_, res) => {
    res.json(await Coupon.find())
}

export const createCoupon = async (req, res) => {
    res.status(201).json(await Coupon.create(req.body))
}

export const deleteCoupon = async (req, res) => {
    await Coupon.findByIdAndDelete(req.params.id)
    res.json({ message: "Coupon deleted" })
}
