import { z } from 'zod';
import { LEAD_SOURCES, LEAD_STATUSES } from './models/Lead.js';

const email = z.string().trim().toLowerCase().email('Please enter a valid email address').max(160);
const phone = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit contact number');
const optionalPhone = z.union([phone, z.literal('')]).optional();
const text = (max) => z.string().trim().max(max);

export const registerSchema = z
  .object({
    firstName: text(60).min(1, 'Please enter your full name'),
    lastName: text(60).optional().default(''),
    email,
    contactNumber: phone,
    password: z.string().min(6, 'Password must be at least 6 characters long').max(128),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Please fill in all fields').max(128),
  remember: z.boolean().optional(),
});

export const profileSchema = z.object({
  firstName: text(60).min(1).optional(),
  lastName: text(60).optional(),
  contactNumber: optionalPhone,
  profile: z
    .object({
      role: text(60).optional(),
      hasCoFounder: z.boolean().optional(),
      coFounderName: text(120).optional(),
      startupName: text(160).optional(),
      industry: text(120).optional(),
      sector: text(160).optional(),
      businessDescription: text(2000).optional(),
      state: text(60).optional(),
      city: text(80).optional(),
      address: text(300).optional(),
    })
    .optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(6, 'Password must be at least 6 characters long').max(128),
});

const metaSchema = z
  .object({
    page: text(300).optional(),
    referrer: text(500).optional(),
    utmSource: text(120).optional(),
    utmMedium: text(120).optional(),
    utmCampaign: text(120).optional(),
  })
  .optional();

export const leadSchema = z.object({
  name: text(120).min(2, 'Please enter your name'),
  email,
  phone: optionalPhone,
  stage: text(60).optional(),
  interest: text(120).optional(),
  message: text(2000).optional(),
  source: z.enum(LEAD_SOURCES).default('lead-magnet'),
  resource: text(120).optional(),
  consent: z.boolean().default(true),
  meta: metaSchema,
  // Honeypot field — real users never fill this in.
  website: z.string().max(0, 'Spam detected').optional(),
});

export const contactSchema = z.object({
  name: text(120).min(2, 'Please enter your name'),
  email,
  phone: optionalPhone,
  service: text(120).optional(),
  message: text(4000).min(5, 'Please tell us a little about your requirement'),
  website: z.string().max(0, 'Spam detected').optional(),
});

// Home page "Book a Free Consultation" popup. Options must match web/src/data/home.ts.
export const JOURNEY_STAGES = ['I Have an Idea', 'I Want to Start', 'I Need Funding', 'I Want to Grow'];
export const SERVICE_CATEGORIES = ['Start Your Business', 'Protect & Build Credibility', 'Raise Funds & Grow', 'Build Your Digital Presence'];
// Services page "Get Started" buttons (keep in sync with web/src/data/servicesPage.ts).
export const SPECIFIC_SERVICES = [
  'Startup India Certificate',
  'MSME Certificate',
  'GST Registration',
  'Company Registration',
  'Trademark Registration',
  'ISO 9001:2015 Certification',
  'Funding & Investment Support',
  'Website Design & Development',
  'Digital Marketing',
];
const requiredText = (max, msg) => z.string({ error: msg }).trim().min(2, msg).max(max);
const requiredEmail = z.string({ error: 'Please enter your email address' }).pipe(email);
const requiredPhone = z
  .string({ error: 'Please enter your phone / WhatsApp number' })
  .trim()
  .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number');

export const consultationSchema = z.object({
  name: requiredText(120, 'Please enter your full name'),
  phone: requiredPhone,
  email: requiredEmail,
  stage: z.enum(JOURNEY_STAGES, { error: 'Please tell us where you are in your journey' }),
  interest: z.union([z.enum(SERVICE_CATEGORIES), z.literal('')]).optional(),
  service: z.union([z.enum(SPECIFIC_SERVICES), z.literal('')]).optional(),
  message: text(2000).optional(),
  consent: z.literal(true, { error: 'Please agree to be contacted' }),
  meta: metaSchema,
  website: z.string().max(0, 'Spam detected').optional(),
});

export const partnerEnquirySchema = z.object({
  name: requiredText(120, 'Please enter your name'),
  company: requiredText(160, 'Please enter your company name'),
  phone: requiredPhone,
  email: requiredEmail,
  message: text(2000).optional(),
  meta: metaSchema,
  website: z.string().max(0, 'Spam detected').optional(),
});

/* ---------- Admin → Homepage content (shape must match HomeContent in web/src/data/home.ts) ---------- */
const reqText = (max, label) => z.string({ error: `${label} is required` }).trim().min(1, `${label} is required`).max(max, `${label} is too long (max ${max})`);
const optText = (max, label) => z.string().trim().max(max, `${label} is too long (max ${max})`);
const imageSrc = (label, required) =>
  z
    .string()
    .trim()
    .max(500)
    .refine((v) => (!required && v === '') || v.startsWith('/') || /^https:\/\/\S+$/.test(v), {
      message: `${label} must be a /path (file in web/public) or an https:// URL`,
    });
const webUrl = (label) =>
  z
    .string()
    .trim()
    .max(300)
    .refine((v) => v === '' || /^https?:\/\/\S+$/.test(v), { message: `${label} must start with https://` });
const titled = (n, label) =>
  z.array(z.object({ title: reqText(120, `${label} title`), desc: reqText(300, `${label} text`) })).length(n, `${label}: exactly ${n} items`);
// Number of listed services per category card (fixed, each maps to an existing service page).
const SERVICE_ITEM_COUNTS = [4, 2, 1, 2];

// Admin → Company Details (footer & contact details). Social links may be left empty to hide that icon.
const companyPhone = z
  .string({ error: 'Contact phone number is required' })
  .trim()
  .min(1, 'Contact phone number is required')
  .max(30, 'Contact phone number is too long')
  .refine((v) => /^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 15, {
    message: 'Please enter a valid phone number (10–15 digits, e.g. +91 96103 32259)',
  });
const socialUrl = (label, hosts) =>
  z
    .string()
    .trim()
    .max(300, `${label} URL is too long`)
    .refine((v) => v === '' || (/^https:\/\/\S+$/.test(v) && hosts.some((h) => new URL(v).hostname.replace(/^www\./, '').endsWith(h))), {
      message: `${label} URL must be an https:// link to ${hosts[0]}`,
    });
export const companyContentSchema = z.object({
  name: reqText(80, 'Company name'),
  tagline: reqText(200, 'Company tagline'),
  description: optText(600, 'Company description'),
  email: z.string({ error: 'Contact email is required' }).pipe(email),
  phone: companyPhone,
  address: reqText(400, 'Office address'),
  hours: reqText(80, 'Business hours'),
  socials: z.object({
    facebook: socialUrl('Facebook', ['facebook.com', 'fb.com']),
    instagram: socialUrl('Instagram', ['instagram.com']),
    linkedin: socialUrl('LinkedIn', ['linkedin.com']),
  }),
});

export const homeContentSchema = z.object({
  hero: z.object({
    heading: reqText(120, 'Hero heading'),
    headingHighlight: optText(60, 'Hero highlighted words'),
    subheading: reqText(200, 'Hero sub-heading'),
    description: reqText(400, 'Hero text'),
    primaryCta: reqText(40, 'Hero button 1'),
    secondaryCta: reqText(40, 'Hero button 2'),
    handwritten: optText(60, 'Handwritten line'),
    imageSrc: imageSrc('Hero image', true),
    imageAlt: reqText(200, 'Hero image description'),
  }),
  numbers: z
    .array(
      z.object({
        value: z.number({ error: 'Statistic value must be a number' }).min(0).max(1_000_000_000),
        suffix: optText(10, 'Statistic suffix'),
        decimals: z.number().int().min(0).max(2),
        label: reqText(60, 'Statistic label'),
      }),
    )
    .min(1, 'Add at least one statistic')
    .max(8, 'At most 8 statistics'),
  journey: z.object({
    eyebrow: reqText(80, 'Journey small title'),
    heading: reqText(160, 'Journey heading'),
    description: optText(300, 'Journey text'),
    cards: titled(4, 'Journey card'),
  }),
  services: z.object({
    eyebrow: reqText(80, 'Services small title'),
    heading: reqText(160, 'Services heading'),
    description: optText(300, 'Services text'),
    linkLabel: reqText(40, 'Service card link text'),
    cards: z
      .array(z.object({ items: z.array(reqText(80, 'Service name')) }))
      .length(4)
      .superRefine((cards, ctx) => {
        cards.forEach((c, i) => {
          if (c.items.length !== SERVICE_ITEM_COUNTS[i]) {
            ctx.addIssue({ code: 'custom', path: [i, 'items'], message: `Service card ${i + 1} must list ${SERVICE_ITEM_COUNTS[i]} services` });
          }
        });
      }),
  }),
  digitalMarketing: z.object({
    eyebrow: optText(80, 'Digital marketing small title'),
    heading: reqText(160, 'Digital marketing heading'),
    description: optText(300, 'Digital marketing text'),
    items: z
      .array(z.object({ title: reqText(120, 'Digital marketing service'), desc: optText(300, 'Digital marketing description') }))
      .length(6, 'Digital marketing: exactly 6 services'),
  }),
  why: z.object({
    eyebrow: reqText(80, 'Why small title'),
    heading: reqText(160, 'Why heading'),
    subheading: optText(160, 'Why sub-heading'),
    description: optText(400, 'Why text'),
    imageSrc: imageSrc('Why image', true),
    imageAlt: reqText(200, 'Why image description'),
    cards: titled(4, 'Why card'),
  }),
  team: z.object({
    eyebrow: reqText(80, 'Team small title'),
    heading: reqText(160, 'Team heading'),
    description: optText(400, 'Team text'),
    cta: reqText(40, 'Team button'),
    members: z
      .array(
        z.object({
          name: reqText(80, 'Team member name'),
          role: reqText(80, 'Team member role'),
          about: reqText(400, 'Team member about'),
          skills: z.array(reqText(40, 'Skill')).max(8, 'At most 8 skills per member'),
          photo: imageSrc('Team member photo', false),
          linkedin: webUrl('LinkedIn URL'),
        }),
      )
      .min(1, 'Add at least one team member')
      .max(12, 'At most 12 team members'),
  }),
  partners: z.object({
    eyebrow: reqText(80, 'Partners small title'),
    heading: reqText(160, 'Partners heading'),
    description: optText(300, 'Partners text'),
    cta: reqText(40, 'Partners button'),
    // The partner list itself is managed in Admin → Partners (Partner model), not here.
  }),
});

export const chatMessageSchema = z.object({
  sessionId: z.string().trim().min(8).max(64),
  message: text(1000).min(1),
  page: text(300).optional(),
});

export const chatLeadSchema = z.object({
  sessionId: z.string().trim().min(8).max(64),
  name: text(120).min(2, 'Please enter your name'),
  email,
  phone: optionalPhone,
  interest: text(120).optional(),
});

export const leadUpdateSchema = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  notes: text(2000).optional(),
});

export const contactUpdateSchema = z.object({
  status: z.enum(['new', 'read', 'replied', 'archived']),
});

export const userUpdateSchema = z.object({
  role: z.enum(['user', 'admin']).optional(),
  isActive: z.boolean().optional(),
});

/* ---------- Partners (Admin → Partners) ---------- */
const partnerFields = {
  name: reqText(120, 'Partner name'),
  description: optText(300, 'Partner description'),
  websiteUrl: webUrl('Partner website'),
  order: z.coerce
    .number({ error: 'Display order must be a number' })
    .int({ error: 'Display order must be a whole number' })
    .min(0, { error: 'Display order must be 0 or more' })
    .max(9999, { error: 'Display order must be 9999 or less' }),
  isActive: z.boolean(),
};
export const partnerCreateSchema = z.object({
  ...partnerFields,
  description: partnerFields.description.default(''),
  websiteUrl: partnerFields.websiteUrl.default(''),
  order: partnerFields.order.optional(),
  isActive: partnerFields.isActive.default(true),
});
export const partnerUpdateSchema = z.object(partnerFields).partial();
export const partnerOrderSchema = z.object({
  ids: z.array(z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id')).min(1).max(500),
});
