import express from "express";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

import { 
  fetchProblemDescriptionServer, 
  generateAnimationLogicServer, 
  verifyCodeServer 
} from "./src/services/gemini.server";

const app = express();
app.use(express.json());

// API routes
app.post("/api/problem-description", async (req, res) => {
  try {
    const { title, leetcodeUrl } = req.body;
    const description = await fetchProblemDescriptionServer(title, leetcodeUrl);
    res.json({ description });
  } catch (error) {
    console.error("Error fetching problem description:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Failed to fetch problem description" });
  }
});

app.post("/api/animation-logic", async (req, res) => {
  try {
    const { title, description } = req.body;
    const logic = await generateAnimationLogicServer(title, description);
    res.json(logic);
  } catch (error) {
    console.error("Error generating animation logic:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Failed to generate animation logic" });
  }
});

app.post("/api/verify-code", async (req, res) => {
  try {
    const { problemTitle, code, language } = req.body;
    const result = await verifyCodeServer(problemTitle, code, language);
    res.json(result);
  } catch (error) {
    console.error("Error verifying code:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Failed to verify code" });
  }
});

async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

// Only start the server if this file is run directly
if (process.env.NODE_ENV !== "production" || !process.env.NETLIFY) {
  setupVite().then(() => {
    const PORT = 3000;
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  });
}

export { app };
