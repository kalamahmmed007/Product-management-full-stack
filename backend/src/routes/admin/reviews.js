import express from "express"
import { getReviews, deleteReview } from "../../controllers/admin/reviewController.js"

const router = express.Router()

router.get("/", getReviews)
router.delete("/:id", deleteReview)

export default router
