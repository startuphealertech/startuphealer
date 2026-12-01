import mongoose from 'mongoose';

// Admin-managed website content blocks, one document per key (currently only "home" — the Home page).
// `data` is validated by the matching zod schema in validators.js before it is saved.
export const CONTENT_KEYS = ['home'];

const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, enum: CONTENT_KEYS, required: true, unique: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true, minimize: false },
);

export const SiteContent = mongoose.model('SiteContent', siteContentSchema);
