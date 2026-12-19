import mongoose from 'mongoose';

import { LOGO_TYPES } from './Partner.js';

// Admin-managed website content blocks, one document per key:
//   "home"    — the Home page (Admin → Homepage)
//   "company" — company details & social links shown in the footer (Admin → Company Details)
// `data` is validated by the matching zod schema in validators.js before it is saved.
// `logo` is only used by "company": the company logo, stored like partner logos (served by
// GET /api/v1/content/company/logo?v=<logoVersion>).
export const CONTENT_KEYS = ['home', 'company'];

const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, enum: CONTENT_KEYS, required: true, unique: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    logo: {
      data: { type: Buffer, select: false },
      contentType: { type: String, enum: [...LOGO_TYPES, null], default: null },
      size: { type: Number, default: 0 },
    },
    logoVersion: { type: Number, default: 0 },
  },
  { timestamps: true, minimize: false },
);

export const SiteContent = mongoose.model('SiteContent', siteContentSchema);

/** Public URL of the company logo (null when none has been uploaded). */
export const companyLogoUrl = (doc) => (doc?.logo?.contentType ? `/api/v1/content/company/logo?v=${doc.logoVersion ?? 0}` : null);
