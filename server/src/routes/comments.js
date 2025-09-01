import { Router } from "express";
import { pool } from "../db.js";
export const router = Router();

// Get all comments
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.*, u.name AS user_name, p.title AS post_title 
       FROM comments c
       LEFT JOIN users u ON u.id = c.user_id
       JOIN posts p ON p.id = c.post_id
       ORDER BY c.created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Error fetching comments:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get comments by post_id
router.get("/post/:post_id", async (req, res) => {
  try {
    const post_id = req.params.post_id;
    
    const [comments] = await pool.query(
      `SELECT c.*, u.name AS user_name 
       FROM comments c
       LEFT JOIN users u ON u.id = c.user_id 
       WHERE c.post_id = ? 
       ORDER BY c.created_at ASC`,
      [post_id]
    );
    
    res.json(comments);
  } catch (error) {
    console.error("Error fetching comments by post_id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Create a new comment
router.post("/", async (req, res) => {
  try {
    const { post_id, user_id, content } = req.body;
    
    if (!post_id || !content) {
      return res.status(400).json({ 
        message: "Post ID and content are required" 
      });
    }
    
    const [r] = await pool.query(
      "INSERT INTO comments(post_id, user_id, content) VALUES (?, ?, ?)",
      [post_id, user_id ?? null, content]
    );
    
    // Increment comment count in posts table
    await pool.query(
      "UPDATE posts SET comment_count = comment_count + 1 WHERE id = ?",
      [post_id]
    );
    
    const [[row]] = await pool.query(
      `SELECT c.*, u.name AS user_name 
       FROM comments c
       LEFT JOIN users u ON u.id = c.user_id 
       WHERE c.id = ?`,
      [r.insertId]
    );
    
    res.status(201).json(row);
  } catch (error) {
    console.error("Error creating comment:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update a comment
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ 
        message: "Content is required" 
      });
    }
    
    await pool.query(
      "UPDATE comments SET content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      [content, id]
    );
    
    const [[row]] = await pool.query(
      `SELECT c.*, u.name AS user_name 
       FROM comments c
       LEFT JOIN users u ON u.id = c.user_id 
       WHERE c.id = ?`,
      [id]
    );
    
    if (!row) {
      return res.status(404).json({ message: "Comment not found" });
    }
    
    res.json(row);
  } catch (error) {
    console.error("Error updating comment:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete a comment
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    
    const [[comment]] = await pool.query("SELECT * FROM comments WHERE id = ?", [id]);
    
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    
    await pool.query("DELETE FROM comments WHERE id = ?", [id]);
    
    // Decrement comment count in posts table
    await pool.query(
      "UPDATE posts SET comment_count = GREATEST(comment_count - 1, 0) WHERE id = ?",
      [comment.post_id]
    );
    
    res.json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("Error deleting comment:", error);
    res.status(500).json({ message: "Server error" });
  }
});
