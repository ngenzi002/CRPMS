const Car = require("../models/Car");

exports.getAllCars = async (req, res) => {
  try {
    const cars = await Car.getAll();
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: "Error fetching cars", error: error.message });
  }
};

exports.getCarById = async (req, res) => {
  try {
    const { plateNumber } = req.params;
    const car = await Car.getById(plateNumber);
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: "Error fetching car", error: error.message });
  }
};

exports.createCar = async (req, res) => {
  try {
    const { plateNumber, type, model, manufacturingYear, driverPhone, mechanicName } = req.body;

    if (!plateNumber || !type || !model || !manufacturingYear || !driverPhone || !mechanicName) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await Car.create(plateNumber, type, model, manufacturingYear, driverPhone, mechanicName);
    res.status(201).json({ message: "Car created successfully", id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Error creating car", error: error.message });
  }
};

exports.updateCar = async (req, res) => {
  try {
    const { plateNumber } = req.params;
    const { type, model, manufacturingYear, driverPhone, mechanicName } = req.body;

    if (!type || !model || !manufacturingYear || !driverPhone || !mechanicName) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await Car.update(plateNumber, type, model, manufacturingYear, driverPhone, mechanicName);
    res.json({ message: "Car updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating car", error: error.message });
  }
};

exports.deleteCar = async (req, res) => {
  try {
    const { plateNumber } = req.params;
    await Car.delete(plateNumber);
    res.json({ message: "Car deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting car", error: error.message });
  }
};
