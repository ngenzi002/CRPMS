const express = require("express");
const paymentController = require("../controllers/paymentController");

const router = express.Router();

router.get("/", paymentController.getAllPayments);
router.get("/:paymentNumber", paymentController.getPaymentById);
router.post("/", paymentController.createPayment);
router.put("/:paymentNumber", paymentController.updatePayment);
router.delete("/:paymentNumber", paymentController.deletePayment);
router.get("/report/daily", paymentController.getDailyReport);
router.get("/bill/:paymentNumber", paymentController.generateBill);

module.exports = router;
