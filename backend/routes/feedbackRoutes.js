// backend/routes/feedbackRoutes.js
const express = require('express');
const router = express.Router();
const {
  submitFeedback,
  fetchFeedbackById,
  fetchFeedbackByJobId,
  fetchFeedbackForEmployee,
  fetchFeedbackForEmployer
} = require('../controllers/feedbackcontroller');

// Route to submit feedback
router.post('/', submitFeedback);

// Route to get feedback by ID
router.get('/:feedbackId', fetchFeedbackById);

// Route to get feedback by Job ID
router.get('/job/:jobId', fetchFeedbackByJobId);

// Route to get feedback for a specific employee
router.get('/employee/:employeeId', fetchFeedbackForEmployee);

// Route to get feedback for a specific employer
router.get('/employer/:employerId', fetchFeedbackForEmployer);

module.exports = router;
