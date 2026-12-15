import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { z } from "zod";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? ["http://localhost:3000"] }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "personal-finance-tracker-api", timestamp: new Date().toISOString() });
});

app.get("/api/config-check", (_req, res) => {
  const schema = z.object({ DATABASE_URL: z.string().url(), FIREBASE_PROJECT_ID: z.string().min(1) });
  const result = schema.safeParse({ DATABASE_URL: process.env.DATABASE_URL, FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID });
  res.status(result.success ? 200 : 503).json({ configured: result.success, missingOrInvalid: result.success ? [] : result.error.issues.map((issue) => issue.path.join(".")) });
});

app.listen(port, () => console.log(`Finance Tracker API listening on port ${port}`));
