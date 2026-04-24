const express = require("express");
const multer = require("multer");
const path = require("path");
const { authMiddleware } = require("../middleware/auth");
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, unique + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = [".stl", ".step", ".stp", ".dxf", ".dwg", ".pdf"];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.includes(ext)) cb(null, true);
  else cb(new Error("Invalid file type. Allowed: STL, STEP, DXF, DWG, PDF"), false);
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 50 * 1024 * 1024 } });

router.post("/", authMiddleware, upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  res.json({
    fileName: req.file.originalname,
    storedName: req.file.filename,
    size: req.file.size,
    path: `/uploads/${req.file.filename}`,
  });
});

module.exports = router;
