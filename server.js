
import express from "express";
import { createBitChordAuth } from "./bitchord-addon-auth.mjs";

const app = express();
const PORT = process.env.PORT || 3000;

const HOST = process.env.RENDER_EXTERNAL_HOSTNAME;

if (!HOST) {
  throw new Error("Falta RENDER_EXTERNAL_HOSTNAME en Render");
}

const bitchord = createBitChordAuth({
  hosts: [HOST]
});

app.get("/manifest.json", (req, res) => {
  res.json({
    id: "com.losslesshires.addon",
    name: "Lossless Hi-Res",
    version: "1.0.0",
    resources: ["search", "stream"],
    bitchordAuth: true
  });
});

app.get("/search", async (req, res) => {
  const denied = await bitchord.guard(req);
  if (denied) return res.status(401).json({ error: "Unauthorized" });

  res.json({ results: [] });
});

app.get("/stream", async (req, res) => {
  const denied = await bitchord.guard(req);
  if (denied) return res.status(401).json({ error: "Unauthorized" });

  res.status(404).json({ error: "No hay una fuente FLAC conectada todavía." });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Lossless Hi-Res activo en puerto ${PORT}`);
});
