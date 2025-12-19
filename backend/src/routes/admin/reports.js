import express from "express"
import { salesReport } from "../../controllers/admin/reportController.js"

const router = express.Router()
router.get("/sales", salesReport)

export default router
