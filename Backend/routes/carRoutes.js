const express = require("express");
const carController = require("../controllers/carController");

const router = express.Router();

router.get("/", carController.getAllCars);
router.get("/:plateNumber", carController.getCarById);
router.post("/", carController.createCar);
router.put("/:plateNumber", carController.updateCar);
router.delete("/:plateNumber", carController.deleteCar);

module.exports = router;
