import { Router } from "express";
import { pool } from "../db.js";
export const router = Router();

// Get all documentaries
router.get("/", async (_, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM documentaries ORDER BY id");
    res.json(rows);
  } catch (error) {
    console.error("Error fetching documentaries:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get documentary by id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [[documentary]] = await pool.query("SELECT * FROM documentaries WHERE id = ?", [id]);

    if (!documentary) {
      return res.status(404).json({ message: "Documentary not found" });
    }

    res.json(documentary);
  } catch (error) {
    console.error("Error fetching documentary by id:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get documentaries by difficulty level
router.get("/difficulty/:level", async (req, res) => {
  try {
    const level = req.params.level;
    const [documentaries] = await pool.query(
      "SELECT * FROM documentaries WHERE difficulty_level = ? ORDER BY id",
      [level]
    );

    res.json(documentaries);
  } catch (error) {
    console.error("Error fetching documentaries by difficulty:", error);
    res.status(500).json({ message: "Server error" });
  }
});
