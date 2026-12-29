
const db = require("../config/db");

// Get all leads
const getLeads = (req, res) => {
    const sql = "SELECT * FROM leads ORDER BY created_at DESC";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching leads"
            });
        }

        res.json(results);
    });
};

// Add a new lead
const addLead = (req, res) => {
    const { name, email, source } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const sql = "INSERT INTO leads (name, email, source) VALUES (?, ?, ?)";

    db.query(sql, [name, email, source], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error adding lead"
            });
        }

        res.status(201).json({
            message: "Lead added successfully",
            leadId: result.insertId
        });
    });
};

// Update lead status
const updateLeadStatus = (req, res) => {
    const { status } = req.body;
    const { id } = req.params;

    const allowedStatuses = ["new", "contacted", "converted"];

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid lead status"
        });
    }

    const sql = "UPDATE leads SET status = ? WHERE id = ?";

    db.query(sql, [status, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error updating lead status"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        res.json({
            message: "Lead status updated successfully"
        });
    });
};

// Add a note and follow-up date
const addLeadNote = (req, res) => {
    const { note, follow_up_date } = req.body;
    const { id } = req.params;

    if (!note) {
        return res.status(400).json({
            message: "Note is required"
        });
    }

    const sql = "INSERT INTO lead_notes (lead_id, note, follow_up_date) VALUES (?, ?, ?)";

    db.query(sql, [id, note, follow_up_date || null], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error adding note"
            });
        }

        res.status(201).json({
            message: "Note added successfully",
            noteId: result.insertId
        });
    });
};

// Get notes for a lead
const getLeadNotes = (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM lead_notes WHERE lead_id = ? ORDER BY created_at DESC";

    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching notes"
            });
        }

        res.json(results);
    });
};

// Delete lead
const deleteLead = (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM leads WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("Delete Lead Error:", err);
            return res.status(500).json({
                message: "Error deleting lead"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        res.json({
            message: "Lead deleted successfully!"
        });
    });
};

module.exports = {
    getLeads,
    addLead,
    updateLeadStatus,
    addLeadNote,
    getLeadNotes,
    deleteLead,
};
