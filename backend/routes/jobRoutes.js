const express = require("express");
const Job = require("../models/Job");
const { protect, recruiterOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const { search, location, jobType } = req.query;
        const filter = {};

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { company: { $regex: search, $options: "i" } },
                { skills: { $regex: search, $options: "i" } }
            ];
        }

        if (location) filter.location = { $regex: location, $options: "i" };
        if (jobType) filter.jobType = jobType;

        const jobs = await Job.find(filter)
            .populate("recruiter", "name")
            .sort({ createdAt: -1 });

        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: "Could not fetch jobs." });
    }
});

router.post("/", protect, recruiterOnly, async (req, res) => {
    try {
        const { title, company, location, description, salary, jobType, skills } = req.body;

        if (!title || !company || !location || !description) {
            return res.status(400).json({ message: "Required fields are missing." });
        }

        const job = await Job.create({
            title, company, location, description,
            salary, jobType, skills,
            recruiter: req.user._id
        });

        res.status(201).json(job);
    } catch (error) {
        res.status(500).json({ message: "Could not create job." });
    }
});

router.put("/:id", protect, recruiterOnly, async (req, res) => {
    try {
        const job = await Job.findOneAndUpdate(
            { _id: req.params.id, recruiter: req.user._id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!job) return res.status(404).json({ message: "Job not found." });

        res.json(job);
    } catch (error) {
        res.status(400).json({ message: "Invalid job data or ID." });
    }
});

router.delete("/:id", protect, recruiterOnly, async (req, res) => {
    try {
        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            recruiter: req.user._id
        });

        if (!job) return res.status(404).json({ message: "Job not found." });

        res.json({ message: "Job deleted successfully." });
    } catch (error) {
        res.status(400).json({ message: "Invalid job ID." });
    }
});

module.exports = router;