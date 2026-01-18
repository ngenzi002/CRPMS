const express = require("express");
const serviceController = require("../controllers/serviceController");

const router = express.Router();

router.get("/", serviceController.getAllServices);
router.get("/:serviceCode", serviceController.getServiceById);
router.post("/", serviceController.createService);
router.put("/:serviceCode", serviceController.updateService);
router.delete("/:serviceCode", serviceController.deleteService);

module.exports = router;
