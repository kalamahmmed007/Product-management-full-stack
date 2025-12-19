import express from "express"
import {
    getUsers,
    blockUser
} from "../../controllers/admin/userController.js"

const router = express.Router()

router.get("/", getUsers)
router.put("/:id/block", blockUser)

export default router
