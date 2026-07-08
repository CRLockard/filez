import { Router } from "express";
import db from "#db/client";

const router = Router();

router.get("/", async (req, res) => {
  const sql = `
    SELECT files.*, folders.name AS folder_name
    FROM files
    JOIN folders
    ON files.folder_id = folders.id
    `;

  const { rows: files } = await db.query(sql);

  res.json(files);
});

export default router;
