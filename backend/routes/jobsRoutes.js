const express = require('express');
const { postJob, getAvailableJobs, changeJobStatus } = require('../controllers/jobcontroller');
const authMiddleware = require('../middleware/auth'); // Ensure only authenticated users can post jobs
const router = express.Router();

// POST: Create a new job (Only employers can post jobs)
router.post('/', authMiddleware, postJob);

// GET: Retrieve jobs based on filters (city, service_id)
router.get('/', getAvailableJobs);

// PUT: Update job status (Only employers can update job status)
router.put('/:id', authMiddleware, changeJobStatus);

module.exports = router;
