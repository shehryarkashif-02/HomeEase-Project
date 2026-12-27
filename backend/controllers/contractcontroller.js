// backend/controllers/contractController.js
const { createContract, getUserContracts, updateContractStatus } = require("../models/contractModels");
const pdfGenerator = require("../utils/pdfGenerator"); // Utility for generating PDF

// Employer creates a contract for the employee
const createContractRecord = async (req, res) => {
  const { employeeId, employerName, employeeName, employerCnic, employeeCnic, service, salary, jobType, location, startDate, endDate } = req.body;
  const employerId = req.user.id; // From JWT payload

  try {
    if (!employeeId || !service || !salary || !jobType || !location || !startDate || !endDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create the contract in the database
    const contract = await createContract(employerId, employeeId, employerName, employeeName, employerCnic, employeeCnic, service, salary, jobType, location, startDate, endDate);
    
    // Generate the contract PDF
    const pdfBuffer = await pdfGenerator.generateContractPdf(contract.insertId, employerName, employeeName, service, salary, jobType, location, startDate, endDate);

    // Send the PDF buffer as a download
    const fileName = `Contract_${contract.insertId}.pdf`;
    res.status(201).json({
      message: "Contract created successfully",
      contractId: contract.insertId,
      pdfBuffer
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all contracts for the current user (employer or employee)
const getContracts = async (req, res) => {
  const userId = req.user.id;

  try {
    const contracts = await getUserContracts(userId);
    res.json(contracts);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin/Employer: Update contract status (approve/reject)
const manageContractStatus = async (req, res) => {
  const { contractId } = req.params;
  const { status } = req.body;

  try {
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status (approved/rejected)" });
    }

    const result = await updateContractStatus(contractId, status);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Contract not found" });
    }

    res.json({ message: `Contract status updated to ${status}` });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createContractRecord, getContracts, manageContractStatus };
