import express from "express"
import {
    createCoupon,
    getCoupons,
    deleteCoupon
} from "../../controllers/admin/couponController.js"

const router = express.Router()

router.get("/", getCoupons)
router.post("/", createCoupon)
router.delete("/:id", deleteCoupon)

export default router
