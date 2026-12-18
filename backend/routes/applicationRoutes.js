
const express = require("express");
const router = express.Router();

const Application = require("../models/Application");
const Job = require("../models/Job");
const { protect, recruiterOnly } = require("../middleware/authMiddleware");

// Apply for a job
router.post("/:jobId", protect, async (req, res) => {
  try {
    if (req.user.role !== "jobseeker") {
      return res.status(403).json({
        message: "Only job seekers can apply."
      });
    }

    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: "Job not found." });
    }

    const existing = await Application.findOne({
      job: job._id,
      applicant: req.user._id
    });

    if (existing) {
      return res.status(409).json({
        message: "You have already applied for this job."
      });
    }

    const application = await Application.create({
      job: job._id,
      applicant: req.user._id
    });

    res.status(201).json({
      message: "Application submitted successfully.",
      application
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// My applications
router.get("/my", protect, async (req, res) => {
  try {
    const applications = await Application.find({
      applicant: req.user._id
    }).populate("job");

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Recruiter applications
router.get("/recruiter", protect, recruiterOnly, async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter: req.user._id });
    const jobIds = jobs.map(job => job._id);

    const applications = await Application.find({
      job: { $in: jobIds }
    })
      .populate("job")
      .populate("applicant", "name email");

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update application status
router.patch("/:id/status", protect, recruiterOnly, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Accepted", "Rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }

    const application = await Application.findById(req.params.id)
      .populate("job");

    if (!application) {
      return res.status(404).json({ message: "Application not found." });
    }

    if (String(application.job.recruiter) !== String(req.user._id)) {
      return res.status(403).json({ message: "Not authorized." });
    }

    application.status = status;
    await application.save();

    res.json({
      message: "Application status updated.",
      application
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

console.log("Router inside applicationRoutes:", typeof router);

module.exports = router;
