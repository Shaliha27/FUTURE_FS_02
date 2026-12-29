const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
router.use(verifyToken);

const {
  getLeads,
  addLead,
  updateLeadStatus,
  addLeadNote,
  getLeadNotes,
  deleteLead,
} = require("../controllers/leadController");

router.get("/", getLeads);
router.post("/", addLead);
router.put("/:id/status", updateLeadStatus);
router.post("/:id/notes", addLeadNote);
router.get("/:id/notes", getLeadNotes);
router.delete("/:id", deleteLead);

module.exports = router;