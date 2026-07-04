// Minimal static server for Railway: serves the built Vite SPA.
// This version does NOT call any AI service — coding is fully client-side
// (rule-based + full ICD-O-3 dictionary + PathCHART-style validity).
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const dist = path.join(__dirname, "dist");

app.use(express.static(dist));
app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("CanReg5 coder (static) running on :" + port));
