require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many messages. Please try again later." }
});

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 80 },
  description: { type: String, required: true, trim: true, maxlength: 500 },
  tech: [{ type: String, trim: true, maxlength: 30 }],
  link: { type: String, trim: true, default: "" },
  featured: { type: Boolean, default: false }
}, { timestamps: true });

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
  message: { type: String, required: true, trim: true, maxlength: 1500 }
}, { timestamps: true });

const Project = mongoose.model("Project", projectSchema);
const Contact = mongoose.model("Contact", contactSchema);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 }).lean();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Could not load projects." });
  }
});

app.post("/api/projects", async (req, res) => {
  try {
    const { title, description, tech = [], link = "", featured = false } = req.body;
    if (!title || !description) return res.status(400).json({ message: "Title and description are required." });
    if (link && !/^https?:\/\/\S+/i.test(link)) return res.status(400).json({ message: "Project link must start with http:// or https://." });
    const project = await Project.create({ title, description, tech: Array.isArray(tech) ? tech : [], link, featured: Boolean(featured) });
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: "Invalid project details." });
  }
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || ""));
    if (!name || !validEmail || !message) {
      return res.status(400).json({ message: "Enter your name, a valid email, and a message." });
    }
    await Contact.create({ name, email, message });
    res.status(201).json({ message: "Your message was saved. Thank you for contacting me!" });
  } catch (error) {
    res.status(500).json({ message: "Could not save your message. Please try again." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

async function start() {
  if (!process.env.MONGODB_URI) {
    console.error("Missing MONGODB_URI. Copy .env.example to .env and add your MongoDB Atlas connection string.");
    process.exit(1);
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected.");
    app.listen(PORT, () => console.log(`Portfolio running on port ${PORT}`));
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

start();