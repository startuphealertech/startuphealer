import mongoose from 'mongoose';
import { Partner } from '../models/Partner.js';

// First start only: creates the initial partners when the `partners` collection has never existed.
// Once it exists (even if an admin later deletes every partner) nothing is re-added.
const INITIAL_PARTNERS = ['Poddar Incubation', 'ISFM', 'NIMS'];

export async function ensurePartners() {
  const existing = await mongoose.connection.db.listCollections({ name: Partner.collection.collectionName }).toArray();
  if (existing.length) return;
  await Partner.insertMany(INITIAL_PARTNERS.map((name, i) => ({ name, order: i + 1 })));
  console.log(`🤝 Initial partners created: ${INITIAL_PARTNERS.join(', ')}`);
}
