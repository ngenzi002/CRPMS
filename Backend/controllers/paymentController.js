const Payment = require("../models/Payment");
const ServiceRecord = require("../models/ServiceRecord");

exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.getAll();
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching payments", error: error.message });
  }
};

exports.getPaymentById = async (req, res) => {
  try {
    const { paymentNumber } = req.params;
    const payment = await Payment.getById(paymentNumber);
    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: "Error fetching payment", error: error.message });
  }
};

exports.createPayment = async (req, res) => {
  try {
    const { recordNumber, amountPaid, paymentDate, receiverName } = req.body;

    if (!recordNumber || !amountPaid || !paymentDate) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    // Verify record exists
    const record = await ServiceRecord.getById(recordNumber);
    if (!record) {
      return res.status(404).json({ message: "Service record not found" });
    }

    const result = await Payment.create(recordNumber, amountPaid, paymentDate, receiverName || "");
    res.status(201).json({ message: "Payment created successfully", paymentNumber: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Error creating payment", error: error.message });
  }
};

exports.updatePayment = async (req, res) => {
  try {
    const { paymentNumber } = req.params;
    const { recordNumber, amountPaid, paymentDate, receiverName } = req.body;

    if (!recordNumber || !amountPaid || !paymentDate) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    await Payment.update(paymentNumber, recordNumber, amountPaid, paymentDate, receiverName || "");
    res.json({ message: "Payment updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating payment", error: error.message });
  }
};

exports.deletePayment = async (req, res) => {
  try {
    const { paymentNumber } = req.params;
    await Payment.delete(paymentNumber);
    res.json({ message: "Payment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting payment", error: error.message });
  }
};

exports.getDailyReport = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: "Date parameter is required" });
    }

    const report = await Payment.getDailyReport(date);
    const totalAmount = report.reduce((sum, payment) => sum + parseFloat(payment.AmountPaid || 0), 0);

    res.json({
      date,
      totalPayments: report.length,
      totalAmount,
      payments: report,
    });
  } catch (error) {
    res.status(500).json({ message: "Error generating report", error: error.message });
  }
};

exports.generateBill = async (req, res) => {
  try {
    const { paymentNumber } = req.params;
    const payment = await Payment.getById(paymentNumber);

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    // Get services for this record
    const services = await ServiceRecord.getServices(payment.RecordNumber);

    const bill = {
      billNumber: payment.PaymentNumber,
      billDate: new Date().toLocaleDateString(),
      carModel: payment.Model,
      carPlate: payment.PlateNumber,
      driverPhone: payment.DriverPhone,
      services: services,
      amountPaid: payment.AmountPaid,
      paymentDate: payment.PaymentDate,
      receiverName: payment.ReceiverName || "SmartPark",
    };

    res.json(bill);
  } catch (error) {
    res.status(500).json({ message: "Error generating bill", error: error.message });
  }
};

