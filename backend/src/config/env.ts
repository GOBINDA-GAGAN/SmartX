import "dotenv/config";
import { Mongoose } from "mongoose";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  CORS_ORIGIN: z.string().default("http://localhost:5173"),
    MONGO_URL: z.string().min(1, "MONGO_URL is required"),
});

export const env = envSchema.parse(process.env);
