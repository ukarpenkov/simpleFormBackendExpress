const express = require("express");
const router = express.Router();
const db = require("./db");

router.get("/", (req, res) => {
  db.all("SELECT * FROM workplaces", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const { name, description, hasComputer, ip } = req.body;

  db.run(
    `INSERT INTO workplaces (name, description, hasComputer, ip)
     VALUES (?, ?, ?, ?)`,
    [name, description, hasComputer ? 1 : 0, ip || ""],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.json({ id: this.lastID });
    }
  );
});

router.get("/:id", (req, res) => {
  db.get(
    "SELECT * FROM workplaces WHERE id = ?",
    [req.params.id],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(row);
    }
  );
});

router.put("/:id", (req, res) => {
  const { name, description, hasComputer, ip } = req.body;

  db.run(
    `UPDATE workplaces 
     SET name = ?, description = ?, hasComputer = ?, ip = ?
     WHERE id = ?`,
    [name, description, hasComputer ? 1 : 0, ip || "", req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.json({ updated: this.changes });
    }
  );
});

router.delete("/:id", (req, res) => {
  db.run(
    "DELETE FROM workplaces WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.json({ deleted: this.changes });
    }
  );
});

module.exports = router;
