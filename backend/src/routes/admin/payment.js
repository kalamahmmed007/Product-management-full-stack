const router = require("express").Router();
const AdminPaymentController = require("../../controllers/admin/paymentController");

router.post("/initiate", AdminPaymentController.initiatePayment);

module.exports = router;
