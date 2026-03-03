import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import multer from "multer";
import Database from "better-sqlite3";
import dotenv from "dotenv";

dotenv.config();

const db = new Database("orders.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    phone TEXT,
    bracelet_color TEXT,
    metal_finish TEXT,
    photo_url TEXT,
    message TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

const upload = multer({
  dest: "public/uploads/",
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  
  // Ensure uploads directory exists
  if (!fs.existsSync("public/uploads")) {
    fs.mkdirSync("public/uploads", { recursive: true });
  }

  // API Routes
  app.post("/api/upload", upload.single("photo"), (req: any, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const photoUrl = `/uploads/${req.file.filename}`;
    res.json({ url: photoUrl });
  });

  app.post("/api/contact", async (req, res) => {
    const { name, email, phone, braceletColor, metalFinish, photoUrl, message } = req.body;

    try {
      db.prepare(`
        INSERT INTO inquiries (name, email, phone, bracelet_color, metal_finish, photo_url, message)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(name, email, phone, braceletColor, metalFinish, photoUrl, message);

      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/orders", (req, res) => {
    const inquiries = db.prepare("SELECT * FROM inquiries ORDER BY created_at DESC").all();
    res.json(inquiries);
  });

  // Serve static uploads
  app.use("/uploads", express.static("public/uploads"));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve("dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
