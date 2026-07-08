import { Router } from "express";
import db from "#db/client";

const router = Router();

//GET FOLDERS
router.get("/", async (req, res) => {
  const sql = `
    SELECT *
    FROM folders
    `;

  const { rows: folders } = await db.query(sql);

  res.json(folders);
});

//GET FOLDERS by ID
router.get("/:id", async (req, res) => {
  const id = req.params.id;
  if (isNaN(Number(id))) {
    return res.status(400).send("ID must be a number");
  }
  const sql = `
SELECT folders.*,
json_agg(files.*) AS files
FROM folders
LEFT JOIN files
ON folders.id = files.folder_id
WHERE folders.id = $1
GROUP BY folders.id

`;

  const {
    rows: [folder],
  } = await db.query(sql, [id]);

  if (!folder) {
    return res.status(404).send("No folder with that id found");
  }

  return res.json(folder);
});

//POST file in folder based on ID
router.post("/:id/files", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).send("folder id must be a number");
  }

  const {
    rows: [folder],
  } = await db.query(
    `
    
    SELECT *
    FROM folders
    WHERE id = $1`,
    [id],
  );

  if (!folder) {
    return res.status(404).send("no folder with that ID found");
  }

  if (!req.body) {
    return res.status(400).send("a body must be included in the request");
  }
  if (!req.body.name || !req.body.size) {
    return res.status(400).send("body must include name and size");
  }
  const sql = `
    INSERT INTO files
    (name, size, folder_id)
    VALUES ($1, $2, $3)
    RETURNING *
    `;

  const {
    rows: [file],
  } = await db.query(sql, [req.body.name, req.body.size, id]);

  return res.status(201).json(file);
});

export default router;
