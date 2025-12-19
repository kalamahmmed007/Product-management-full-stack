const express = require("express");
const router = express.Router();
const { getProducts, createProduct, updateProduct, deleteProduct } = require("../../controllers/admin/productController");
const adminAuth = require("../../middleware/adminAuth");

// All routes protected by adminAuth middleware
router.get("/", adminAuth, getProducts);
router.post("/", adminAuth, createProduct);
router.put("/:id", adminAuth, updateProduct);
router.delete("/:id", adminAuth, deleteProduct);

module.exports = router;
