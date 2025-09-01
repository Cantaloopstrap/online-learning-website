import { Router } from "express";
import { pool } from "../db.js";
export const router = Router();

// Get all online courses
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT oc.*, p.title AS program_title 
       FROM online_courses oc
       LEFT JOIN programs p ON p.id = oc.program_id
       ORDER BY oc.id ASC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Error fetching online courses:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get online course by id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    
    const [[course]] = await pool.query(
      `SELECT oc.*, p.title AS program_title 
       FROM online_courses oc
       LEFT JOIN programs p ON p.id = oc.program_id
       WHERE oc.id = ?`,
      [id]
    );
    
    if (!course) {
      return res.status(404).json({ message: "Online course not found" });
    }
    
    res.json(course);
  } catch (error) {
    console.error("Error fetching online course by id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get online courses by program_id
router.get("/program/:program_id", async (req, res) => {
  try {
    const program_id = req.params.program_id;
    
    const [rows] = await pool.query(
      `SELECT oc.*, p.title AS program_title 
       FROM online_courses oc
       LEFT JOIN programs p ON p.id = oc.program_id
       WHERE oc.program_id = ?
       ORDER BY oc.id ASC`,
      [program_id]
    );
    
    res.json(rows);
  } catch (error) {
    console.error("Error fetching online courses by program_id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get online courses by platform
router.get("/platform/:platform", async (req, res) => {
  try {
    const platform = req.params.platform;
    
    const [rows] = await pool.query(
      `SELECT oc.*, p.title AS program_title 
       FROM online_courses oc
       LEFT JOIN programs p ON p.id = oc.program_id
       WHERE oc.platform = ?
       ORDER BY oc.id ASC`,
      [platform]
    );
    
    res.json(rows);
  } catch (error) {
    console.error("Error fetching online courses by platform:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Create a new online course
router.post("/", async (req, res) => {
  try {
    const { program_id, title, description, url, platform, instructor, difficulty_level } = req.body;
    
    if (!program_id || !title || !url || !platform) {
      return res.status(400).json({ 
        message: "Program ID, title, URL, and platform are required" 
      });
    }
    
    const [r] = await pool.query(
      "INSERT INTO online_courses(program_id, title, description, url, platform, instructor, difficulty_level) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [program_id, title, description, url, platform, instructor, difficulty_level]
    );
    
    const [[row]] = await pool.query(
      `SELECT oc.*, p.title AS program_title 
       FROM online_courses oc
       LEFT JOIN programs p ON p.id = oc.program_id
       WHERE oc.id = ?`,
      [r.insertId]
    );
    
    res.status(201).json(row);
  } catch (error) {
    console.error("Error creating online course:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update an online course
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { program_id, title, description, url, platform, instructor, difficulty_level } = req.body;
    
    if (!program_id || !title || !url || !platform) {
      return res.status(400).json({ 
        message: "Program ID, title, URL, and platform are required" 
      });
    }
    
    await pool.query(
      "UPDATE online_courses SET program_id = ?, title = ?, description = ?, url = ?, platform = ?, instructor = ?, difficulty_level = ? WHERE id = ?",
      [program_id, title, description, url, platform, instructor, difficulty_level, id]
    );
    
    const [[row]] = await pool.query(
      `SELECT oc.*, p.title AS program_title 
       FROM online_courses oc
       LEFT JOIN programs p ON p.id = oc.program_id
       WHERE oc.id = ?`,
      [id]
    );
    
    if (!row) {
      return res.status(404).json({ message: "Online course not found" });
    }
    
    res.json(row);
  } catch (error) {
    console.error("Error updating online course:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete an online course
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    
    const [[course]] = await pool.query("SELECT * FROM online_courses WHERE id = ?", [id]);
    
    if (!course) {
      return res.status(404).json({ message: "Online course not found" });
    }
    
    await pool.query("DELETE FROM online_courses WHERE id = ?", [id]);
    
    res.json({ message: "Online course deleted successfully" });
  } catch (error) {
    console.error("Error deleting online course:", error);
    res.status(500).json({ message: "Server error" });
  }
});