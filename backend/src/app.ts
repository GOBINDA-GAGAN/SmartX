import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { healthRouter } from "./routes/index.routes.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
    credentials: false,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
if (env.NODE_ENV !== "production") app.use(morgan("dev"));

app.get("/api/v1", (_req, res) =>
  res.json({ success: true, message: "SmartX API", data: { version: "v1" } }),
);
app.use("/api/v1", healthRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
