import { Router } from "express";
import { pool } from "../db.js";
export const router = Router();

// Get all certifications with program title
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.*, p.title AS program_title 
       FROM certifications c
       LEFT JOIN programs p ON p.id = c.program_id
       ORDER BY c.id ASC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Error fetching certifications:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get certification by id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    
    const [[certification]] = await pool.query(
      `SELECT c.*, p.title AS program_title 
       FROM certifications c
       LEFT JOIN programs p ON p.id = c.program_id
       WHERE c.id = ?`,
      [id]
    );
    
    if (!certification) {
      return res.status(404).json({ message: "Certification not found" });
    }
    
    res.json(certification);
  } catch (error) {
    console.error("Error fetching certification by id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get certifications by program_id
router.get("/program/:program_id", async (req, res) => {
  try {
    const program_id = req.params.program_id;
    
    const [rows] = await pool.query(
      `SELECT c.*, p.title AS program_title 
       FROM certifications c
       LEFT JOIN programs p ON p.id = c.program_id
       WHERE c.program_id = ?
       ORDER BY c.id ASC`,
      [program_id]
    );
    
    res.json(rows);
  } catch (error) {
    console.error("Error fetching certifications by program_id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get certifications by issuer
router.get("/issuer/:issuer", async (req, res) => {
  try {
    const issuer = req.params.issuer;
    
    const [rows] = await pool.query(
      `SELECT c.*, p.title AS program_title 
       FROM certifications c
       LEFT JOIN programs p ON p.id = c.program_id
       WHERE c.issuer = ?
       ORDER BY c.id ASC`,
      [issuer]
    );
    
    res.json(rows);
  } catch (error) {
    console.error("Error fetching certifications by issuer:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Create new certification
router.post("/", async (req, res) => {
  try {
    const { program_id, title, issuer, description } = req.body;

    if (!program_id || !title || !issuer) {
      return res
        .status(400)
        .json({ message: "program_id, title, and issuer are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO certifications (program_id, title, issuer, description) VALUES (?, ?, ?, ?)",
      [program_id, title, issuer, description]
    );

    const [[newCertification]] = await pool.query(
      "SELECT * FROM certifications WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json(newCertification);
  } catch (error) {
    console.error("Error creating certification:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update certification
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { program_id, title, issuer, description } = req.body;

    if (!program_id || !title || !issuer) {
      return res
        .status(400)
        .json({ message: "program_id, title, and issuer are required" });
    }

    const [result] = await pool.query(
      "UPDATE certifications SET program_id = ?, title = ?, issuer = ?, description = ? WHERE id = ?",
      [program_id, title, issuer, description, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Certification not found" });
    }

    const [[updatedCertification]] = await pool.query(
      "SELECT * FROM certifications WHERE id = ?",
      [id]
    );

    res.json(updatedCertification);
  } catch (error) {
    console.error("Error updating certification:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete certification
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [result] = await pool.query(
      "DELETE FROM certifications WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Certification not found" });
    }

    res.json({ message: "Certification deleted successfully" });
  } catch (error) {
    console.error("Error deleting certification:", error);
    res.status(500).json({ message: "Server error" });
  }
});
