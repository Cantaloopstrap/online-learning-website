import { Router } from "express";
import { pool } from "../db.js";
export const router = Router();

// Get all posts with user and forum info
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, u.name AS user_name, f.title AS forum_title
       FROM posts p
       LEFT JOIN users u ON u.id = p.user_id
       JOIN forums f ON f.id = p.forum_id
       ORDER BY p.created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get post by id with comments
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    
    // Get post with user and forum info
    const [[post]] = await pool.query(
      `SELECT p.*, u.name AS user_name, f.title AS forum_title 
       FROM posts p
       LEFT JOIN users u ON u.id = p.user_id
       JOIN forums f ON f.id = p.forum_id
       WHERE p.id = ?`,
      [id]
    );
    
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    
    // Update view count
    await pool.query(
      "UPDATE posts SET view_count = view_count + 1 WHERE id = ?",
      [id]
    );
    
    // Get comments with user info
    const [comments] = await pool.query(
      `SELECT c.*, u.name AS user_name 
       FROM comments c
       LEFT JOIN users u ON u.id = c.user_id 
       WHERE c.post_id = ? 
       ORDER BY c.created_at ASC`,
      [id]
    );
    
    res.json({ post: { ...post, view_count: post.view_count + 1 }, comments });
  } catch (error) {
    console.error("Error fetching post by id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Create a new post
router.post("/", async (req, res) => {
  try {
    const { forum_id, user_id, title, content } = req.body;
    
    if (!forum_id || !title || !content) {
      return res.status(400).json({ 
        message: "Forum ID, title, and content are required" 
      });
    }
    
    const [r] = await pool.query(
      "INSERT INTO posts(forum_id, user_id, title, content) VALUES (?, ?, ?, ?)",
      [forum_id, user_id ?? null, title, content]
    );
    
    const [[row]] = await pool.query(
      `SELECT p.*, u.name AS user_name, f.title AS forum_title 
       FROM posts p
       LEFT JOIN users u ON u.id = p.user_id
       JOIN forums f ON f.id = p.forum_id
       WHERE p.id = ?`,
      [r.insertId]
    );
    
    res.status(201).json(row);
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update a post
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { title, content, is_solved } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ 
        message: "Title and content are required" 
      });
    }
    
    await pool.query(
      "UPDATE posts SET title = ?, content = ?, is_solved = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      [title, content, is_solved !== undefined ? is_solved : false, id]
    );
    
    const [[row]] = await pool.query(
      `SELECT p.*, u.name AS user_name, f.title AS forum_title 
       FROM posts p
       LEFT JOIN users u ON u.id = p.user_id
       JOIN forums f ON f.id = p.forum_id
       WHERE p.id = ?`,
      [id]
    );
    
    if (!row) {
      return res.status(404).json({ message: "Post not found" });
    }
    
    res.json(row);
  } catch (error) {
    console.error("Error updating post:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete a post
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    
    const [[post]] = await pool.query("SELECT * FROM posts WHERE id = ?", [id]);
    
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    
    await pool.query("DELETE FROM posts WHERE id = ?", [id]);
    
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).json({ message: "Server error" });
  }
});
