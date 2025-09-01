import { Router } from "express";
import { pool } from "../db.js";
export const router = Router();

// Get all programs
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM programs ORDER BY id ASC"
    );
    res.json(rows);
  } catch (error) {
    console.error("Error fetching programs:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get program by id with related data
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    
    // Get program details
    const [[program]] = await pool.query(
      "SELECT * FROM programs WHERE id = ?",
      [id]
    );
    
    if (!program) {
      return res.status(404).json({ message: "Program not found" });
    }
    
    // Get modules for this program
    const [modules] = await pool.query(
      "SELECT * FROM modules WHERE program_id = ? ORDER BY module_order ASC",
      [id]
    );
    
    // Get online courses for this program
    const [online_courses] = await pool.query(
      "SELECT * FROM online_courses WHERE program_id = ? ORDER BY id ASC",
      [id]
    );
    
    // Get certifications for this program
    const [certifications] = await pool.query(
      "SELECT * FROM certifications WHERE program_id = ? ORDER BY id ASC",
      [id]
    );
    
    res.json({ program, modules, online_courses, certifications });
  } catch (error) {
    console.error("Error fetching program by id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get programs by category
router.get("/category/:category", async (req, res) => {
  try {
    const category = req.params.category;
    
    const [rows] = await pool.query(
      "SELECT * FROM programs WHERE category = ? ORDER BY id ASC",
      [category]
    );
    
    res.json(rows);
  } catch (error) {
    console.error("Error fetching programs by category:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get programs by difficulty level
router.get("/difficulty/:level", async (req, res) => {
  try {
    const level = req.params.level;
    
    const [rows] = await pool.query(
      "SELECT * FROM programs WHERE difficulty_level = ? ORDER BY id ASC",
      [level]
    );
    
    res.json(rows);
  } catch (error) {
    console.error("Error fetching programs by difficulty level:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Create a new program
router.post("/", async (req, res) => {
  try {
    const { title, description, image_url, category, difficulty_level } = req.body;
    
    if (!title) {
      return res.status(400).json({ 
        message: "Title is required" 
      });
    }
    
    const [r] = await pool.query(
      "INSERT INTO programs(title, description, image_url, category, difficulty_level) VALUES (?, ?, ?, ?, ?)",
      [title, description, image_url, category, difficulty_level]
    );
    
    const [[row]] = await pool.query(
      "SELECT * FROM programs WHERE id = ?",
      [r.insertId]
    );
    
    res.status(201).json(row);
  } catch (error) {
    console.error("Error creating program:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update a program
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description, image_url, category, difficulty_level } = req.body;
    
    if (!title) {
      return res.status(400).json({ 
        message: "Title is required" 
      });
    }
    
    await pool.query(
      "UPDATE programs SET title = ?, description = ?, image_url = ?, category = ?, difficulty_level = ? WHERE id = ?",
      [title, description, image_url, category, difficulty_level, id]
    );
    
    const [[row]] = await pool.query(
      "SELECT * FROM programs WHERE id = ?",
      [id]
    );
    
    if (!row) {
      return res.status(404).json({ message: "Program not found" });
    }
    
    res.json(row);
  } catch (error) {
    console.error("Error updating program:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete a program
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    
    const [[program]] = await pool.query("SELECT * FROM programs WHERE id = ?", [id]);
    
    if (!program) {
      return res.status(404).json({ message: "Program not found" });
    }
    
    await pool.query("DELETE FROM programs WHERE id = ?", [id]);
    
    res.json({ message: "Program deleted successfully" });
  } catch (error) {
    console.error("Error deleting program:", error);
    res.status(500).json({ message: "Server error" });
  }
});
