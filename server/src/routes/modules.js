import { Router } from "express";
import { pool } from "../db.js";
export const router = Router();

// Get all modules with program title
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT m.*, p.title AS program_title 
       FROM modules m
       LEFT JOIN programs p ON p.id = m.program_id
       ORDER BY m.module_order ASC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Error fetching modules:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get module by id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    
    const [[module]] = await pool.query(
      `SELECT m.*, p.title AS program_title 
       FROM modules m
       LEFT JOIN programs p ON p.id = m.program_id
       WHERE m.id = ?`,
      [id]
    );
    
    if (!module) {
      return res.status(404).json({ message: "Module not found" });
    }
    
    res.json(module);
  } catch (error) {
    console.error("Error fetching module by id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get modules by program_id
router.get("/program/:program_id", async (req, res) => {
  try {
    const program_id = req.params.program_id;
    
    const [rows] = await pool.query(
      `SELECT m.*, p.title AS program_title 
       FROM modules m
       LEFT JOIN programs p ON p.id = m.program_id
       WHERE m.program_id = ?
       ORDER BY m.module_order ASC`,
      [program_id]
    );
    
    res.json(rows);
  } catch (error) {
    console.error("Error fetching modules by program_id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Create a new module
router.post("/", async (req, res) => {
  try {
    const { program_id, title, description, module_order, file_path } = req.body;
    
    if (!program_id || !title) {
      return res.status(400).json({ 
        message: "Program ID and title are required" 
      });
    }
    
    const [r] = await pool.query(
      "INSERT INTO modules(program_id, title, description, module_order, file_path) VALUES (?, ?, ?, ?, ?)",
      [program_id, title, description, module_order || 0, file_path]
    );
    
    const [[row]] = await pool.query(
      `SELECT m.*, p.title AS program_title 
       FROM modules m
       LEFT JOIN programs p ON p.id = m.program_id
       WHERE m.id = ?`,
      [r.insertId]
    );
    
    res.status(201).json(row);
  } catch (error) {
    console.error("Error creating module:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update a module
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { program_id, title, description, module_order, file_path } = req.body;
    
    if (!program_id || !title) {
      return res.status(400).json({ 
        message: "Program ID and title are required" 
      });
    }
    
    await pool.query(
      "UPDATE modules SET program_id = ?, title = ?, description = ?, module_order = ?, file_path = ? WHERE id = ?",
      [program_id, title, description, module_order, file_path, id]
    );
    
    const [[row]] = await pool.query(
      `SELECT m.*, p.title AS program_title 
       FROM modules m
       LEFT JOIN programs p ON p.id = m.program_id
       WHERE m.id = ?`,
      [id]
    );
    
    if (!row) {
      return res.status(404).json({ message: "Module not found" });
    }
    
    res.json(row);
  } catch (error) {
    console.error("Error updating module:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete a module
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    
    const [[module]] = await pool.query("SELECT * FROM modules WHERE id = ?", [id]);
    
    if (!module) {
      return res.status(404).json({ message: "Module not found" });
    }
    
    await pool.query("DELETE FROM modules WHERE id = ?", [id]);
    
    res.json({ message: "Module deleted successfully" });
  } catch (error) {
    console.error("Error deleting module:", error);
    res.status(500).json({ message: "Server error" });
  }
});
