import { Router } from "express";
import { pool } from "../db.js";
export const router = Router();

// Get all roadmaps
router.get("/", async (_, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM roadmaps ORDER BY id");
    res.json(rows);
  } catch (error) {
    console.error("Error fetching roadmaps:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get roadmap by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query("SELECT * FROM roadmaps WHERE id = ?", [
      id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Roadmap not found" });
    }

    // Parse the JSON steps field
    const roadmap = rows[0];
    if (roadmap.steps && typeof roadmap.steps === 'string') {
      try {
        roadmap.steps = JSON.parse(roadmap.steps);
      } catch (e) {
        console.error("Error parsing roadmap steps JSON:", e);
      }
    }

    res.json(roadmap);
  } catch (error) {
    console.error("Error fetching roadmap:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get roadmaps by difficulty level
router.get("/difficulty/:level", async (req, res) => {
  try {
    const level = req.params.level;
    const [roadmaps] = await pool.query(
      "SELECT * FROM roadmaps WHERE difficulty_level = ? ORDER BY id",
      [level]
    );

    // Parse the JSON steps field for each roadmap
    roadmaps.forEach(roadmap => {
      if (roadmap.steps && typeof roadmap.steps === 'string') {
        try {
          roadmap.steps = JSON.parse(roadmap.steps);
        } catch (e) {
          console.error("Error parsing roadmap steps JSON:", e);
        }
      }
    });

    res.json(roadmaps);
  } catch (error) {
    console.error("Error fetching roadmaps by difficulty:", error);
    res.status(500).json({ message: "Server error" });
  }
});
