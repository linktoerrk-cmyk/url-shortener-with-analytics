import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createLink, getLinkByCode, getAllLinksWithClicks, recordClick } from "./db";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Create a short URL
app.post("/api/shorten", async (req: Request, res: Response) => {
  const { url } = req.body;
  if (!url || typeof url !== "string") {
    return res.status(400).json({ error: "A valid URL is required." });
  }
  try {
    new URL(url); // validate URL format
  } catch {
    return res.status(400).json({ error: "Invalid URL format." });
  }

  try {
    const code = Math.random().toString(36).substring(2, 8);
    await createLink(code, url);
    return res.json({
      code,
      shortUrl: `http://localhost:${PORT}/${code}`,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to create short URL." });
  }
});

// List all links with analytics
app.get("/api/links", async (_req: Request, res: Response) => {
  try {
    const links = await getAllLinksWithClicks();
    return res.json(links);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch links." });
  }
});

// Redirect short code to original URL
app.get("/:code", async (req: Request, res: Response) => {
  const { code } = req.params;
  try {
    const link = await getLinkByCode(code);
    if (!link) {
      return res.status(404).json({ error: "Short link not found." });
    }
    await recordClick(link.id);
    return res.redirect(link.original_url);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Redirect failed." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});