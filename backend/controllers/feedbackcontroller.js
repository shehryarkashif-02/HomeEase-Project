// backend/controllers/feedbackController.js
const {
  createFeedback,
  getFeedbackById,
  getFeedbackByJobId,
  getFeedbackForEmployee,
  getFeedbackForEmployer
} = require('../models/feedbackModel');  // Import functions from feedback model

// Controller to create feedback
const submitFeedback = async (req, res) => {
  const { employer_id, employee_id, booking_id, rating, comments } = req.body;
  try {
    const feedbackId = await createFeedback(employer_id, employee_id, booking_id, rating, comments);
    res.status(201).json({ message: 'Feedback submitted successfully', feedbackId });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting feedback', error: error.message });
  }
};

// Controller to get feedback by ID
const fetchFeedbackById = async (req, res) => {
  const { feedbackId } = req.params;
  try {
    const feedback = await getFeedbackById(feedbackId);
    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }
    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching feedback', error: error.message });
  }
};

// Controller to get feedback for a specific job
const fetchFeedbackByJobId = async (req, res) => {
  const { jobId } = req.params;
  try {
    const feedback = await getFeedbackByJobId(jobId);
    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching feedback for job', error: error.message });
  }
};

// Controller to get feedback for a specific employee
const fetchFeedbackForEmployee = async (req, res) => {
  const { employeeId } = req.params;
  try {
    const feedback = await getFeedbackForEmployee(employeeId);
    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching feedback for employee', error: error.message });
  }
};

// Controller to get feedback for a specific employer
const fetchFeedbackForEmployer = async (req, res) => {
  const { employerId } = req.params;
  try {
    const feedback = await getFeedbackForEmployer(employerId);
    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching feedback for employer', error: error.message });
  }
};

module.exports = {
  submitFeedback,
  fetchFeedbackById,
  fetchFeedbackByJobId,
  fetchFeedbackForEmployee,
  fetchFeedbackForEmployer
};
