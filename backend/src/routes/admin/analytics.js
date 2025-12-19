import express from "express"
import { analyticsData } from "../../controllers/admin/analyticsController.js"

const router = express.Router()
router.get("/", analyticsData)

export default router
