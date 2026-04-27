const Job = require('../models/jobModel'); // Import the Job model
const { Op } = require('sequelize'); // Sequelize operators for advanced queries

// POST: Create a new job (Employer posts a job)
const postJob = async (req, res) => {
  const { title, serviceId, city, description } = req.body;
  const employerId = req.user.id; // Get the employer's ID from JWT payload

  try {
    if (!serviceId || !city) {
      return res.status(400).json({ message: "Service ID and city are required" });
    }

    // Create a new job
    const job = await Job.create({
      title,
      service_id: serviceId,
      city,
      description,
      employer_id: employerId
    });

    res.status(201).json({ message: "Job posted successfully", jobId: job.id });
  } catch (err) {
    console.error("Error posting job:", err);
    res.status(500).json({ message: "Error posting job" });
  }
};

// GET: Retrieve jobs based on filters (city, service_id)
const getAvailableJobs = async (req, res) => {
  const { city, serviceId } = req.query;

  try {
    const filter = {};
    if (city) filter.city = city;
    if (serviceId) filter.service_id = serviceId;

    // Get jobs based on filters
    const jobs = await Job.findAll({
      where: filter,
      include: [
        { model: Service, as: 'Service', attributes: ['name'] },
        { model: User, as: 'Employer', attributes: ['name'] }
      ]
    });

    res.status(200).json(jobs);
  } catch (err) {
    console.error("Error retrieving jobs:", err);
    res.status(500).json({ message: "Error fetching jobs" });
  }
};

// PUT: Update job status (open/closed)
const changeJobStatus = async (req, res) => {
  const { status } = req.body;
  const jobId = req.params.id;

  try {
    if (!['open', 'closed'].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    // Find and update the job status
    const job = await Job.findByPk(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    job.status = status;
    await job.save();

    res.status(200).json({ message: "Job status updated" });
  } catch (err) {
    console.error("Error updating job status:", err);
    res.status(500).json({ message: "Error updating job status" });
  }
};

module.exports = { postJob, getAvailableJobs, changeJobStatus };
