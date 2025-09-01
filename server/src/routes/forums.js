import { Router } from "express";
import { pool } from "../db.js";
export const router = Router();

// Get all forums
router.get("/", async (_, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM forums ORDER BY id");
    res.json(rows);
  } catch (error) {
    console.error("Error fetching forums:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get forum by id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [[forum]] = await pool.query("SELECT * FROM forums WHERE id = ?", [id]);

    if (!forum) {
      return res.status(404).json({ message: "Forum not found" });
    }

    // Get posts for this forum
    const [posts] = await pool.query(
      `SELECT p.*, u.name AS user_name 
       FROM posts p 
       LEFT JOIN users u ON p.user_id = u.id 
       WHERE p.forum_id = ? 
       ORDER BY p.created_at DESC`,
      [id]
    );

    res.json({ forum, posts });
  } catch (error) {
    console.error("Error fetching forum by id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Create a new forum
router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;
    
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    
    const [r] = await pool.query(
      "INSERT INTO forums(title, description) VALUES(?, ?)",
      [title, description || null]
    );
    
    const [[row]] = await pool.query("SELECT * FROM forums WHERE id = ?", [
      r.insertId,
    ]);
    
    res.status(201).json(row);
  } catch (error) {
    console.error("Error creating forum:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update a forum
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description, is_active } = req.body;
    
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    
    await pool.query(
      "UPDATE forums SET title = ?, description = ?, is_active = ? WHERE id = ?",
      [title, description || null, is_active !== undefined ? is_active : true, id]
    );
    
    const [[row]] = await pool.query("SELECT * FROM forums WHERE id = ?", [id]);
    
    if (!row) {
      return res.status(404).json({ message: "Forum not found" });
    }
    
    res.json(row);
  } catch (error) {
    console.error("Error updating forum:", error);
    res.status(500).json({ message: "Server error" });
  }
});
