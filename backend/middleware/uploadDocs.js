// backend/middleware/uploadDocs.js
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure upload folder exists
const uploadDir = path.join(__dirname, "..", "uploads", "docs");
fs.mkdirSync(uploadDir, { recursive: true });

// File filter (only allow JPEG/PNG)
function fileFilter(req, file, cb) {
  const allowed = ["image/jpeg", "image/png"];
  if (!allowed.includes(file.mimetype)) {
    return cb(new Error("Only PNG/JPEG images are allowed"), false);
  }
  cb(null, true);
}

// Storage setup: unique filenames
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const name = Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
    cb(null, name);
  },
});

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 } // 2 MB limit
});

module.exports = upload;
