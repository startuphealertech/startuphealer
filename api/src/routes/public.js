import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { Lead } from '../models/Lead.js';
import { Contact } from '../models/Contact.js';
import { ChatSession } from '../models/ChatSession.js';
import { SiteContent, CONTENT_KEYS, companyLogoUrl } from '../models/SiteContent.js';
import { Partner } from '../models/Partner.js';
import { validate, strictLimiter } from '../middleware/common.js';
import { requireAuth } from '../middleware/auth.js';
import {
  leadSchema,
  contactSchema,
  consultationSchema,
  partnerEnquirySchema,
  chatMessageSchema,
  chatLeadSchema,
  profileSchema,
} from '../validators.js';
import { getReply } from '../chatbot/knowledge.js';
import { ApiError, ok } from '../utils/http.js';

const router = Router();

const clientMeta = (req) => ({
  ip: req.ip,
  userAgent: req.get('user-agent')?.slice(0, 400),
});

/* ---------- Lead magnet ---------- */
router.post('/leads', strictLimiter, validate(leadSchema), async (req, res) => {
  const { website: _hp, meta, ...data } = req.body;
  // De-duplicate: same email + same source within 24h updates the existing lead instead of creating a new one.
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const existing = await Lead.findOne({ email: data.email, source: data.source, createdAt: { $gte: since } });
  if (existing) {
    Object.assign(existing, data);
    await existing.save();
    return ok(res, { id: existing._id, duplicate: true });
  }
  const lead = await Lead.create({ ...data, meta: { ...meta, ...clientMeta(req) } });
  ok(res, { id: lead._id }, 201);
});

/* ---------- Book a Free Consultation (header / hero / team popup) ---------- */
// Stored as a Lead (source "consultation") so it appears in Admin → Leads with status tracking & CSV export.
router.post('/consultations', strictLimiter, validate(consultationSchema), async (req, res) => {
  const { website: _hp, meta, interest, service, ...data } = req.body;
  const lead = await Lead.create({
    ...data,
    interest: interest || undefined,
    service: service || undefined,
    source: 'consultation',
    meta: { ...meta, ...clientMeta(req) },
  });
  ok(res, { id: lead._id }, 201);
});

/* ---------- Become a Partner enquiry (home page) ---------- */
router.post('/partner-enquiries', strictLimiter, validate(partnerEnquirySchema), async (req, res) => {
  const { website: _hp, meta, ...data } = req.body;
  const lead = await Lead.create({
    ...data,
    interest: 'Partnership',
    source: 'partner-enquiry',
    meta: { ...meta, ...clientMeta(req) },
  });
  ok(res, { id: lead._id }, 201);
});

/* ---------- Contact form ---------- */
router.post('/contact', strictLimiter, validate(contactSchema), async (req, res) => {
  const { website: _hp, ...data } = req.body;
  const contact = await Contact.create({ ...data, ip: req.ip });
  ok(res, { id: contact._id }, 201);
});

/* ---------- Admin-managed website content (read by the Next.js Home page) ---------- */
// `content: null` means nothing has been saved yet, so the website uses its built-in defaults.
router.get('/content/:key', async (req, res) => {
  if (!CONTENT_KEYS.includes(req.params.key)) throw new ApiError(404, 'Content not found');
  const doc = await SiteContent.findOne({ key: req.params.key }).lean();
  ok(res, { content: doc?.data ?? null, updatedAt: doc?.updatedAt ?? null, ...(req.params.key === 'company' ? { logoUrl: companyLogoUrl(doc) } : {}) });
});

// Company logo bytes (Admin → Company Details). The URL carries ?v=<logoVersion>, so it can be cached long-term.
router.get('/content/company/logo', async (_req, res) => {
  const doc = await SiteContent.findOne({ key: 'company' }).select('+logo.data logo.contentType');
  if (!doc?.logo?.data?.length || !doc.logo.contentType) throw new ApiError(404, 'Logo not found');
  res.set({
    'Content-Type': doc.logo.contentType,
    'Cache-Control': 'public, max-age=31536000, immutable',
    'Content-Security-Policy': "default-src 'none'",
  });
  res.send(doc.logo.data);
});

/* ---------- Partners (Home page "Our Partners", managed in Admin → Partners) ---------- */
router.get('/partners', async (_req, res) => {
  const items = await Partner.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).limit(100);
  ok(res, { items: items.map((p) => p.toPublic()) });
});

// Logo bytes. The URL carries ?v=<logoVersion>, so it can be cached long-term; the bytes were checked on upload.
router.get('/partners/:id/logo', async (req, res) => {
  const p = await Partner.findById(req.params.id).select('+logo.data logo.contentType');
  if (!p?.logo?.data?.length || !p.logo.contentType) throw new ApiError(404, 'Logo not found');
  res.set({
    'Content-Type': p.logo.contentType,
    'Cache-Control': 'public, max-age=31536000, immutable',
    'Content-Security-Policy': "default-src 'none'",
  });
  res.send(p.logo.data);
});

/* ---------- Chatbot ---------- */
router.post('/chatbot/session', (_req, res) => ok(res, { sessionId: randomUUID() }));

router.post('/chatbot/message', validate(chatMessageSchema), async (req, res) => {
  const { sessionId, message, page } = req.body;
  const answer = getReply(message);
  const now = new Date();
  await ChatSession.updateOne(
    { sessionId },
    {
      $setOnInsert: { sessionId, page },
      $push: {
        messages: {
          $each: [
            { from: 'user', text: message, at: now },
            { from: 'bot', text: answer.reply, at: now },
          ],
          $slice: -200,
        },
      },
    },
    { upsert: true },
  );
  ok(res, answer);
});

router.post('/chatbot/lead', strictLimiter, validate(chatLeadSchema), async (req, res) => {
  const { sessionId, ...data } = req.body;
  const lead = await Lead.create({ ...data, source: 'chatbot', meta: clientMeta(req) });
  await ChatSession.updateOne({ sessionId }, { $set: { lead: lead._id } });
  ok(res, { id: lead._id }, 201);
});

/* ---------- Logged-in user profile ---------- */
router.get('/profile', requireAuth, (req, res) => ok(res, { user: req.user.toPublic() }));

router.put('/profile', requireAuth, validate(profileSchema), async (req, res) => {
  const { profile, ...rest } = req.body;
  const user = req.user;
  Object.assign(user, rest);
  if (profile) user.profile = { ...(user.profile?.toObject?.() ?? user.profile ?? {}), ...profile };
  await user.save();
  ok(res, { user: user.toPublic() });
});

export default router;
