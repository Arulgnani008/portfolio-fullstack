require("dotenv").config();

const path = require("path");
const cors = require("cors");
const express = require("express");
const {
  closeDatabase,
  connectDatabase,
  createProject,
  getProjects
} = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "portfolio-api" });
});

app.get("/api/profile", (req, res) => {
  res.json({
    name: "Your Name",
    role: "Full-stack Developer",
    location: "India",
    email: "hello@example.com",
    availability: "Available for internships, freelance work, and collaborations",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "Git"
    ],
    stats: [
      { label: "Projects", value: "12+" },
      { label: "Tech Stack", value: "MERN" },
      { label: "Focus", value: "UX + APIs" }
    ]
  });
});

app.get("/api/projects", async (req, res, next) => {
  try {
    const projects = await getProjects();
    res.json(projects);
  } catch (error) {
    next(error);
  }
});

app.post("/api/projects", async (req, res, next) => {
  try {
    const requiredFields = ["title", "category", "summary", "description", "year"];
    const missingFields = requiredFields.filter((field) => !req.body[field]);

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: `Missing required fields: ${missingFields.join(", ")}`
      });
    }

    const project = await createProject(req.body);
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something went wrong on the server." });
});

connectDatabase()
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log(`Portfolio app running at http://localhost:${PORT}`);
    });

    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.error(
          `Port ${PORT} is already in use. Open http://localhost:${PORT} if the app is already running, or start this app on another port with: $env:PORT=3001; npm start`
        );
        process.exit(1);
      }

      throw error;
    });
  })
  .catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
  });

process.on("SIGINT", async () => {
  await closeDatabase();
  process.exit(0);
});
