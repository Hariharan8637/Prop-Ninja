import express from "express";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import cors from "cors";
import fetch from "node-fetch";

const FLASK_URL = "http://127.0.0.1:5001";
const app = express();
app.use(express.json());
app.use(cors());

// === Open SQLite DB ===
const dbPromise = open({
  filename: "./database.db",
  driver: sqlite3.Database,
});

// === Initialize Tables ===
(async () => {
  const db = await dbPromise;
  await db.run("PRAGMA foreign_keys = ON;");

  await db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      location TEXT
    )
  `);

  await db.run(`
    CREATE TABLE IF NOT EXISTS step1 (
      user_id INTEGER UNIQUE,
      scourse TEXT,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `);

    // Updated step2 to allow multiple territories per user
  await db.run(`
    CREATE TABLE IF NOT EXISTS step2 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      city TEXT,
      state TEXT,
      country TEXT,
      custom TEXT,
      type TEXT,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `);

  await db.run(`
    CREATE TABLE IF NOT EXISTS step3 (
      user_id INTEGER PRIMARY KEY,
      years_experience INTEGER,
      rating REAL,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `);

  await db.run(`
    CREATE TABLE IF NOT EXISTS step4 (
      user_id INTEGER PRIMARY KEY,
      property TEXT,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `);

  await db.run(`
  CREATE TABLE IF NOT EXISTS step5 (
    user_id INTEGER PRIMARY KEY,
    custom_challenges TEXT,
    common_challenges TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )
`);


await db.run(`
  CREATE TABLE IF NOT EXISTS user_interests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL UNIQUE,
    print INTEGER DEFAULT 0,
    address INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  )
`);




  console.log("✅ All tables initialized");
})();

// --- Routes ---
app.get('/', (req, res) => {
  res.send('SQLite3 Database connected successfully!');
});

// === USER REGISTER ===
app.post("/users/register", async (req, res) => {
  try {
    const { name, email, phone, location } = req.body;
    if (!name || !email)
      return res.status(400).json({ success: false, error: "Name and email are required" });

    const db = await dbPromise;
    const existing = await db.get("SELECT * FROM users WHERE email = ?", [email]);
    if (existing)
      return res.status(400).json({ success: false, error: "Email already exists" });

    const result = await db.run(
      "INSERT INTO users (name, email, phone, location) VALUES (?, ?, ?, ?)",
      [name, email, phone || null, location || null]
    );

    res.json({ success: true, user_id: result.lastID });
  } catch (err) {
    console.error("❌ Register error:", err);
    res.status(500).json({ success: false, error: "Failed to create user" });
  }
});

// === STEP 1 ===
app.post("/api/source", async (req, res) => {
  try {
    const { user_id, source } = req.body;
    if (!user_id) return res.status(400).json({ error: "Missing user_id" });

    const db = await dbPromise;
    await db.run(
      `INSERT INTO step1 (user_id, scourse) VALUES (?, ?)
       ON CONFLICT(user_id) DO UPDATE SET scourse=excluded.scourse`,
      [user_id, source]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("❌ Step1 error:", err);
    res.status(500).json({ error: "Failed to save step1" });
  }
});

// === STEP 2 ===
// --- STEP 2: MULTIPLE TERRITORIES ---
app.post("/api/location", async (req, res) => {
  try {
    const { user_id, territories } = req.body;

    if (!user_id || !territories || !Array.isArray(territories)) {
      return res.json({ success: false, error: "Invalid data format" });
    }

    const db = await dbPromise;

    // Insert all territories
    for (const t of territories) {
  await db.run(
    `INSERT INTO step2 (user_id, city, state, country, custom, type)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      user_id,
      t.type === "City" ? t.name : "",
      t.type === "State" ? t.name : "",
      t.type === "Country" ? t.name : "",
      t.type === "Custom" ? t.name : "",
      t.type,
    ]
  );
}


    res.json({ success: true, message: "Territories saved successfully" });
  } catch (err) {
    console.error("❌ Step2 error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Optional: Get all territories for a user
app.get("/api/location/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;
    const db = await dbPromise;
    const rows = await db.all("SELECT * FROM step2 WHERE user_id = ?", [user_id]);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error("❌ Fetch territories error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});


// === STEP 3 ===
app.post("/api/experience", async (req, res) => {
  try {
    const { user_id, years_experience, rating } = req.body;
    const db = await dbPromise;

    await db.run(
      `INSERT INTO step3 (user_id, years_experience, rating)
       VALUES (?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET
         years_experience=excluded.years_experience,
         rating=excluded.rating`,
      [user_id, years_experience, rating]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("❌ Step3 error:", err);
    res.status(500).json({ success: false, error: "Failed to save experience data" });
  }
});

// === STEP 4 ===
app.post("/step4", async (req, res) => {
  try {
    const { user_id, property } = req.body;
    if (!user_id) return res.status(400).json({ success: false, message: "user_id required" });

    const db = await dbPromise;
    const user = await db.get("SELECT * FROM users WHERE id = ?", [user_id]);
    if (!user) return res.status(400).json({ success: false, message: "User does not exist" });

    await db.run(
      `INSERT INTO step4 (user_id, property)
       VALUES (?, ?)
       ON CONFLICT(user_id) DO UPDATE SET property = excluded.property`,
      [user_id, JSON.stringify(property)]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("❌ Step4 error:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
});

app.get("/step4/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;
    const db = await dbPromise;
    const row = await db.get("SELECT * FROM step4 WHERE user_id = ?", [user_id]);

    if (!row) return res.status(404).json({ success: false, message: "No portfolio found" });

    row.property = row.property ? JSON.parse(row.property) : {};
    res.json({ success: true, portfolio: row.property });
  } catch (err) {
    console.error("❌ Fetch step4 error:", err);
    res.status(500).json({ success: false, error: "Database error" });
  }
});

// --- POST API to save step5 ---
// --- POST API to save step5 ---
// POST Step5
app.post("/api/step5", async (req, res) => {
  try {
    const { user_id, custom_challenges, common_challenges } = req.body;

    if (!user_id) {
      return res.status(400).json({ error: "Missing user_id" });
    }

    const db = await dbPromise;

    await db.run(
      `INSERT INTO step5 (user_id, custom_challenges, common_challenges)
       VALUES (?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET
         custom_challenges = excluded.custom_challenges,
         common_challenges = excluded.common_challenges`,
      [user_id, custom_challenges, common_challenges]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("❌ Step5 insert error:", err);
    res.status(500).json({ error: err.message });
  }
});


// GET Step5
app.get("/api/step5/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;
    const db = await dbPromise;

    const row = await db.get(
      "SELECT custom_challenges, common_challenges FROM step5 WHERE user_id = ?",
      [user_id]
    );

    res.json(row || {});
  } catch (err) {
    console.error("❌ Step5 GET error:", err);
    res.status(500).json({ error: err.message });
  }
});

// === USER DETAILS ===
app.get("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const db = await dbPromise;
    const user = await db.get("SELECT * FROM users WHERE id = ?", [id]);

    if (!user) return res.status(404).json({ success: false, error: "User not found" });

    res.json({ success: true, user });
  } catch (err) {
    console.error("❌ User fetch error:", err);
    res.status(500).json({ success: false, error: "Database error" });
  }
});

// === KINGDOM STATS ===
app.get("/api/kingdom/:user_id", async (req, res) => {
  try {
    let { user_id } = req.params;
    user_id = Number(user_id);
    if (!user_id) return res.status(400).json({ success: false, error: "Valid user ID required" });

    const db = await dbPromise;

    // --- Step2: Territories ---
    const step2 = await db.get("SELECT * FROM step2 WHERE user_id = ?", [user_id]);
    let territoriesClaimed = 0;
    if (step2) {
      const keys = ["city", "state", "country", "custom"];
      territoriesClaimed = keys.filter(k => step2[k] && step2[k].trim() !== "").length;
    }

    // --- Step4: Properties ---
    const step4 = await db.get("SELECT * FROM step4 WHERE user_id = ?", [user_id]);
let propertiesReady = 0;
if (step4?.property) {
  try {
    const parsed = JSON.parse(step4.property);
    // Count all keys as properties
    propertiesReady = Array.isArray(parsed)
      ? parsed.length
      : Object.keys(parsed).length;
  } catch {}
}


    // --- Step5: Challenges ---
    const step5 = await db.get("SELECT * FROM step5 WHERE user_id = ?", [user_id]);
    let challengesIdentified = 0;
    if (step5) {
      try {
        let common = step5.common_challenges ? JSON.parse(step5.common_challenges) : [];
        let custom = step5.custom_challenges ? 1 : 0; // count custom as 1 if exists
        challengesIdentified = (Array.isArray(common) ? common.length : 0) + custom;
      } catch {}
    }

    res.json({
      success: true,
      stats: { propertiesReady, territoriesClaimed, challengesIdentified },
      raw: { step2, step4, step5 }, // optional: send raw data for debugging
    });

  } catch (err) {
    console.error("❌ Kingdom fetch error:", err);
    res.status(500).json({ success: false, error: "Database error" });
  }
});


// === ADMIN: GET ALL USERS WITH ALL DETAILS ===
// === ADMIN: GET ALL USERS WITH ALL DETAILS ===
app.get("/admin/users", async (req, res) => {
  try {
    const db = await dbPromise;

    const rows = await db.all(`
      SELECT 
        u.id AS user_id,
        u.name,
        u.email,
        u.phone,
        u.location,
        s1.scourse,
        s2.city,
        s2.state,
        s2.country,
        s2.custom,
        s2.type AS territory_type,
        s3.years_experience,
        s3.rating,
        s4.property,
        s5.custom_challenges,
        s5.common_challenges,
        COALESCE(ui.address, 0) AS address,
        COALESCE(ui.print, 0) AS print
      FROM users u
      LEFT JOIN step1 s1 ON u.id = s1.user_id
      LEFT JOIN step2 s2 ON u.id = s2.user_id
      LEFT JOIN step3 s3 ON u.id = s3.user_id
      LEFT JOIN step4 s4 ON u.id = s4.user_id
      LEFT JOIN step5 s5 ON u.id = s5.user_id
      LEFT JOIN user_interests ui ON u.id = ui.user_id
      ORDER BY u.id
    `);

    // ✅ Parse JSON fields safely
    const data = rows.map(row => ({
      ...row,
      property: row.property ? JSON.parse(row.property) : [],
      common_challenges: row.common_challenges ? JSON.parse(row.common_challenges) : [],
      address: row.address ? 1 : 0,
      print: row.print ? 1 : 0,
    }));

    res.json({ success: true, data });
  } catch (err) {
    console.error("❌ Admin fetch error:", err);
    res.status(500).json({ success: false, error: "Failed to fetch users" });
  }
});


// === POST /api/survey ===
// === POST /api/survey ===
app.post("/api/survey", async (req, res) => {
  try {
    const { user_id, address, print } = req.body;
    if (!user_id) {
      return res.status(400).json({ success: false, error: "user_id is required" });
    }

    const db = await dbPromise;

    // Insert or update user interest
    await db.run(
      `INSERT INTO user_interests (user_id, address, print)
       VALUES (?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET
         address = excluded.address,
         print = excluded.print`,
      [user_id, address ? 1 : 0, print ? 1 : 0]
    );

    res.json({ success: true, message: "Survey saved successfully" });
  } catch (err) {
    console.error("❌ Save survey error:", err);
    res.status(500).json({ success: false, error: "Failed to save survey" });
  }
});
app.get("/api/survey/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;
    const db = await dbPromise;

    const row = await db.get("SELECT * FROM user_interests WHERE user_id = ?", [user_id]);
    if (!row) {
      return res.json({
        user_id,
        address: 0,
        print: 0,
      });
    }

    res.json({ success: true, survey: row });
  } catch (err) {
    console.error("❌ Fetch survey error:", err);
    res.status(500).json({ success: false, error: "Database error fetching survey" });
  }
});



// ✅ Get India states
app.get("/api/states", async (req, res) => {
  try {
    const response = await fetch(`${FLASK_URL}/api/maps/india`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch states" });
  }
});

// ✅ Get Tamil Nadu districts
app.get("/api/districts", async (req, res) => {
  try {
    const response = await fetch(`${FLASK_URL}/api/maps/tamilnadu`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch districts" });
  }
});

// Route: Download map
app.get("/api/download/:region/:filename", (req, res) => {
  const { region, filename } = req.params;
  const fileUrl = `${process.env.FLASK_URL || "http://127.0.0.1:5001"}/download/${region}/${filename}.jpg`;
  res.json({ url: fileUrl });
});


// === Start Server ===
app.listen(5000, () => console.log("🟢 Node backend running on http://127.0.0.1:5000"));



