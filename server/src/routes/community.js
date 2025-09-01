import { Router } from "express";
import { pool } from "../db.js";
export const router = Router();

// Get all community links
router.get("/", async (_, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM community_links ORDER BY display_order, id");
    res.json(rows);
  } catch (error) {
    console.error("Error fetching community links:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get community link by platform
router.get("/platform/:platform", async (req, res) => {
  try {
    const platform = req.params.platform;
    const [rows] = await pool.query(
      "SELECT * FROM community_links WHERE platform = ? ORDER BY display_order, id",
      [platform]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Community link not found" });
    }

    res.json(rows);
  } catch (error) {
    console.error("Error fetching community link by platform:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get active community links
router.get("/active", async (_, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM community_links WHERE is_active = TRUE ORDER BY display_order, id"
    );
    res.json(rows);
  } catch (error) {
    console.error("Error fetching active community links:", error);
    res.status(500).json({ message: "Server error" });
  }
});
