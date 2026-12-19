// Usage: npm run reset:admin-password
// Sets the password of the ADMIN_EMAIL account to ADMIN_PASSWORD (both from api/.env). Use it after changing
// ADMIN_PASSWORD: the API's startup step (ensureAdmin) only uses that value when it first creates the account.
import { connectDB, disconnectDB } from '../config/db.js';
import { env } from '../config/env.js';
import { User } from '../models/User.js';

if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in api/.env first.');
  process.exit(1);
}
await connectDB();
const email = env.ADMIN_EMAIL.toLowerCase();
const user = await User.findOne({ email }).select('+password');
if (!user) {
  console.error(`No account with ${email}. Start the API (or run npm run seed:admin) to create it.`);
} else {
  user.password = env.ADMIN_PASSWORD; // hashed by the model's pre-save hook
  if (user.role !== 'admin') user.role = 'admin';
  await user.save();
  console.log(`🔑 Admin password updated for ${email}`);
}
await disconnectDB();
