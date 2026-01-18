const Service = require("../models/Service");

exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.getAll();
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: "Error fetching services", error: error.message });
  }
};

exports.getServiceById = async (req, res) => {
  try {
    const { serviceCode } = req.params;
    const service = await Service.getById(serviceCode);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: "Error fetching service", error: error.message });
  }
};

exports.createService = async (req, res) => {
  try {
    const { serviceCode, serviceName, servicePrice } = req.body;

    if (!serviceCode || !serviceName || !servicePrice) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await Service.create(serviceCode, serviceName, servicePrice);
    res.status(201).json({ message: "Service created successfully", id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Error creating service", error: error.message });
  }
};

exports.updateService = async (req, res) => {
  try {
    const { serviceCode } = req.params;
    const { serviceName, servicePrice } = req.body;

    if (!serviceName || !servicePrice) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await Service.update(serviceCode, serviceName, servicePrice);
    res.json({ message: "Service updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating service", error: error.message });
  }
};

exports.deleteService = async (req, res) => {
  try {
    const { serviceCode } = req.params;
    await Service.delete(serviceCode);
    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting service", error: error.message });
  }
};
