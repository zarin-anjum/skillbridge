import express from "express";
import Job from "../models/Job.js";
import User from "../models/User.js";
import { verifyToken } from "../middleware/auth.js";
import Application from "../models/Application.js";

const router = express.Router();

// GET /api/jobs — get all open listings (public)
router.get("/", async (req, res) => {
  try {
    const { domain, search } = req.query;
    const filter = { isOpen: true };

    if (domain) filter.domain = domain;
    if (search) filter.title = { $regex: search, $options: "i" };

    const jobs = await Job.find(filter).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/jobs/company — logged-in company's listings
router.get("/company", verifyToken, async (req, res) => {
  try {
    const company = await User.findOne({ uid: req.user.uid });

    if (!company || company.role !== "company") {
      return res.status(403).json({ message: "Forbidden" });
    }

    const jobs = await Job.find({ companyId: company._id }).lean();

    for (const job of jobs) {
      job.applicantCount = await Application.countDocuments({
        jobId: job._id,
      });
    }

    res.json(jobs);

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/jobs/:id — get single listing (public)
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Listing not found" });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/jobs — create listing (company only)
router.post("/", verifyToken, async (req, res) => {
  try {
    const company = await User.findOne({ uid: req.user.uid });
    if (!company || company.role !== "company") {
      return res
        .status(403)
        .json({ message: "Only companies can post listings" });
    }
    if (!company.isVerified) {
      return res
        .status(403)
        .json({ message: "Your company is pending verification" });
    }

    const job = await Job.create({
      ...req.body,
      companyId: company._id,
      companyName: company.companyName,
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/jobs/:id — edit listing (company only)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const company = await User.findOne({ uid: req.user.uid });
    const job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ message: "Listing not found" });
    if (job.companyId.toString() !== company._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to edit this listing" });
    }

    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/jobs/:id — close/delete listing (company only)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const company = await User.findOne({ uid: req.user.uid });
    const job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ message: "Listing not found" });
    if (job.companyId.toString() !== company._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Listing deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
