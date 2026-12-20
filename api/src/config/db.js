import mongoose from 'mongoose';
import { env } from './env.js';

// NoSQL-injection guard: every request body is parsed by a zod schema (strings stay strings, objects
// like { $gt: "" } are rejected) and query-string filters are whitelisted/stringified in the routes.
mongoose.set('strictQuery', true);

// Where we are connected, without credentials: "cluster0.ab12c.mongodb.net/startuphealer" or "localhost:27017/startuphealer".
function target() {
  const host = env.MONGODB_URI.replace(/^mongodb(\+srv)?:\/\/([^@/]*@)?/, '').split(/[/?]/)[0];
  return `${host}/${env.MONGODB_DB_NAME}`;
}

// Plain-language hint for the usual Atlas / local connection failures (never includes the URI or password).
function hint(err) {
  const m = `${err?.message || ''} ${err?.cause?.message || ''}`;
  if (/bad auth|authentication failed|auth.*fail/i.test(m)) return 'Atlas rejected the user name or password (Database Access; special characters in the password must be URL-encoded).';
  if (/querySrv|ENOTFOUND|EAI_AGAIN/i.test(m)) return 'The cluster host name could not be resolved: check the host in MONGODB_URI and your internet/DNS.';
  if (/whitelist|IP.*access|not allowed to access|Could not connect to any servers/i.test(m)) return "This computer's IP is probably not in Atlas Network Access (IP Access List).";
  if (/ECONNREFUSED/i.test(m)) return 'Nothing is listening at that address: is MongoDB running?';
  return 'Check MONGODB_URI and that the database server is reachable.';
}

export async function connectDB() {
  mongoose.connection.on('connected', () => console.log(`✅ MongoDB connected (${target()})`));
  mongoose.connection.on('error', (err) => console.error('MongoDB error:', err.message));
  mongoose.connection.on('disconnected', () => console.warn('⚠️  MongoDB disconnected'));

  // Keep trying when MongoDB is not up yet (e.g. the API starts before the database): exiting here would leave
  // `node --watch` waiting for a file change, so the API (and every page that calls it) stays down for good.
  for (let attempt = 1; ; attempt++) {
    try {
      await mongoose.connect(env.MONGODB_URI, {
        dbName: env.MONGODB_DB_NAME,
        serverSelectionTimeoutMS: 15000,
        maxPoolSize: 10,
        autoIndex: !env.isProd,
      });
      return;
    } catch (err) {
      const delay = Math.min(30000, 2000 * attempt);
      console.error(`❌ MongoDB connection to ${target()} failed (attempt ${attempt}): ${err.message}. ${hint(err)} Retrying in ${delay / 1000}s...`);
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}

export async function disconnectDB() {
  await mongoose.connection.close();
}
