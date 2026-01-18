const ServiceRecord = require("../models/ServiceRecord");

exports.getAllRecords = async (req, res) => {
  try {
    const records = await ServiceRecord.getAll();
    // Fetch services for each record
    const recordsWithServices = await Promise.all(
      records.map(async (record) => ({
        ...record,
        services: await ServiceRecord.getServices(record.RecordNumber),
      }))
    );
    res.json(recordsWithServices);
  } catch (error) {
    res.status(500).json({ message: "Error fetching records", error: error.message });
  }
};

exports.getRecordById = async (req, res) => {
  try {
    const { recordNumber } = req.params;
    const record = await ServiceRecord.getById(recordNumber);
    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }
    const services = await ServiceRecord.getServices(recordNumber);
    res.json({ ...record, services });
  } catch (error) {
    res.status(500).json({ message: "Error fetching record", error: error.message });
  }
};

exports.createRecord = async (req, res) => {
  try {
    const { plateNumber, serviceCodes, serviceDate, totalAmount } = req.body;

    if (!plateNumber || !serviceDate || !serviceCodes || serviceCodes.length === 0) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    const result = await ServiceRecord.create(plateNumber, serviceDate, totalAmount || 0);
    const recordNumber = result.insertId;

    // Add services to the record
    for (const serviceCode of serviceCodes) {
      await ServiceRecord.addService(recordNumber, serviceCode);
    }

    res.status(201).json({ message: "Service record created successfully", recordNumber: recordNumber });
  } catch (error) {
    res.status(500).json({ message: "Error creating record", error: error.message });
  }
};

exports.updateRecord = async (req, res) => {
  try {
    const { recordNumber } = req.params;
    const { plateNumber, serviceCodes, serviceDate, totalAmount } = req.body;

    if (!plateNumber || !serviceDate) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    await ServiceRecord.update(recordNumber, plateNumber, serviceDate, totalAmount || 0);

    // Update services if provided
    if (serviceCodes && serviceCodes.length > 0) {
      // Remove old services
      const oldServices = await ServiceRecord.getServices(recordNumber);
      for (const service of oldServices) {
        await ServiceRecord.removeService(recordNumber, service.ServiceCode);
      }
      // Add new services
      for (const serviceCode of serviceCodes) {
        await ServiceRecord.addService(recordNumber, serviceCode);
      }
    }

    res.json({ message: "Service record updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating record", error: error.message });
  }
};

exports.deleteRecord = async (req, res) => {
  try {
    const { recordNumber } = req.params;
    await ServiceRecord.delete(recordNumber);
    res.json({ message: "Service record deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting record", error: error.message });
  }
};

exports.getRecordsByPlateNumber = async (req, res) => {
  try {
    const { plateNumber } = req.params;
    const records = await ServiceRecord.getByPlateNumber(plateNumber);
    const recordsWithServices = await Promise.all(
      records.map(async (record) => ({
        ...record,
        services: await ServiceRecord.getServices(record.RecordNumber),
      }))
    );
    res.json(recordsWithServices);
  } catch (error) {
    res.status(500).json({ message: "Error fetching records", error: error.message });
  }
};

