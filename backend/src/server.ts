import app from "./app.js";
import connectDB from "./config/db.js";
import { env } from "./config/env.js";

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(env.PORT, "0.0.0.0", () => {
      console.log(
        `SmartX API listening on port ${env.PORT} (${env.NODE_ENV})`
      );
    });

    const shutdown = (signal: string) => {
      console.log(`${signal} received. Closing HTTP server...`);

      server.close((error) => {
        if (error) {
          console.error("Shutdown failed", error);
          process.exit(1);
        }

        process.exit(0);
      });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();