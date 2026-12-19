import { env } from './config/env.js';
import { connectDB, disconnectDB } from './config/db.js';
import { createApp } from './app.js';
import { ensureAdmin } from './scripts/ensureAdmin.js';
import { ensurePartners } from './scripts/ensurePartners.js';

async function main() {
  // Listen first, then connect: while MongoDB is down or still starting, the API answers with a quick
  // "503 database unavailable" (app.js) instead of refusing connections, and /health reports db: false.
  const app = createApp();
  const server = app.listen(env.PORT, '0.0.0.0', () => {
    console.log(`🚀 api listening on :${env.PORT} (${env.NODE_ENV})`);
  });

  // connectDB() keeps retrying until MongoDB is reachable; the first-start data is created once it is.
  connectDB()
    .then(async () => {
      await ensureAdmin();
      await ensurePartners();
    })
    .catch((err) => console.error('Database setup failed:', err));

  const shutdown = (signal) => {
    console.log(`${signal} received, shutting down...`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000).unref();
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

main().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
