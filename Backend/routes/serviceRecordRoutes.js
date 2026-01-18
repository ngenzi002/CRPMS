const express = require("express");
const serviceRecordController = require("../controllers/serviceRecordController");

const router = express.Router();

router.get("/", serviceRecordController.getAllRecords);
router.get("/:recordNumber", serviceRecordController.getRecordById);
router.post("/", serviceRecordController.createRecord);
router.put("/:recordNumber", serviceRecordController.updateRecord);
router.delete("/:recordNumber", serviceRecordController.deleteRecord);
router.get("/car/:plateNumber", serviceRecordController.getRecordsByPlateNumber);

module.exports = router;
