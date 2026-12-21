import app from "./app.js";
import mongoose from "mongoose";
import Event from "./models/EventModel.js";
import EventDate from "./models/DateModel.js";

const PORT = process.env.PORT || 4000;
const BIND_HOST = process.env.BIND_HOST || undefined;
let server;
let stopping = false;

async function shutdown(code = 0) {
  if (stopping) return;
  stopping = true;
  const deadline = setTimeout(() => process.exit(1), 15000);
  deadline.unref();
  try {
    if (server?.listening)
      await new Promise((resolve, reject) =>
        server.close((error) => (error ? reject(error) : resolve())),
      );
    await mongoose.disconnect();
  } catch (error) {
    console.error("Shutdown failed:", error.name);
    code = 1;
  } finally {
    clearTimeout(deadline);
    process.exit(code);
  }
}

process.once("SIGTERM", () => void shutdown());
process.once("SIGINT", () => void shutdown());

async function start() {
  try {
    if (!process.env.DATABASE_CONNECTION_STRING)
      throw new Error("Missing database configuration");
    await mongoose.connect(process.env.DATABASE_CONNECTION_STRING);
    await Promise.all([Event.createIndexes(), EventDate.createIndexes()]);
    if (stopping) return;
    server = app.listen(PORT, BIND_HOST, () =>
      console.log(`Database connected; server listening on port ${PORT}`),
    );
    server.once("error", (error) => {
      console.error("HTTP server failed:", error.code || error.name);
      void shutdown(1);
    });
  } catch (error) {
    console.error("Startup failed:", error.code || error.name);
    await shutdown(1);
  }
}
void start();
