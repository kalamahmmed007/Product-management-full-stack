import express from "express"
import {
    createBrand,
    getBrands,
    deleteBrand
} from "../../controllers/admin/brandController.js"

const router = express.Router()

router.get("/", getBrands)
router.post("/", createBrand)
router.delete("/:id", deleteBrand)

export default router
