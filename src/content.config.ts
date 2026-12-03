/**
 * CONTENT MODEL — the contract between editors (human or AI) and the site.
 *
 * Every piece of content on the site lives under src/content/ and must match
 * one of the schemas below. If a change doesn't fit a schema, the build fails
 * and the change cannot be published. That is deliberate: editors change
 * *content*, never layout, code or compliance wording.
 *
 * Ownership (see .github/CODEOWNERS):
 *   src/content/compliance/**  -> Financial Agent only
 *   src/content/pages/privacy.md -> Party Secretary (privacy officer)
 *   everything else in src/content -> Communications editors
 *   this file and all code      -> Platform owner
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string().min(1).max(40), href: z.string().min(1) });

/* ---------- Site-wide settings (Comms) ---------- */
const settings = defineCollection({
  loader: glob({ pattern: 'settings.yaml', base: './src/content/site' }),
  schema: z.object({
    name: z.literal('CentreBC'), // one spelling, enforced
    tagline: z.string().max(80),
    announcement: z.object({
      enabled: z.boolean(),
      text: z.string().max(70),
      href: z.string(),
    }),
    contact: z.object({
      email: z.string().email(),
      mediaEmail: z.string().email(),
      phone: z.string().optional(),
      mailing: z.array(z.string()).min(1).max(4),
    }),
    social: z.array(z.object({ name: z.string(), href: z.string().url() })),
  }),
});

/* ---------- Application endpoints (Platform owner) ----------
 * The site never handles money or personal data itself. These are the
 * secure external forms (today: the live WordPress forms; later: Qomon).
 */
const applications = defineCollection({
  loader: glob({ pattern: 'applications.yaml', base: './src/content/site' }),
  schema: z.object({
    provider: z.string(),
    donate: z.string().url(),
    membership: z.string().url(),
    volunteer: z.string().url(),
    ridingInterest: z.string().url(),
    candidateInterest: z.string().url(),
    contact: z.string().url(),
    newsletter: z.string().url(),
  }),
});

/* ---------- Compliance wording (Financial Agent ONLY) ---------- */
const compliance = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/compliance' }),
  schema: z.object({
    authorization: z.string().min(20),
    reviewBy: z.coerce.date(),
    contributions: z.object({
      year: z.number().int(),
      annualLimit: z.string(),
      rules: z.array(z.string()).min(1),
      methods: z.string(),
    }),
    membership: z.object({
      fee: z.string(),
      term: z.string(),
      eligibility: z.array(z.string()).min(1),
      refundNote: z.string(),
    }),
  }),
});

/* ---------- Home page (Comms) ---------- */
const home = defineCollection({
  loader: glob({ pattern: 'home.yaml', base: './src/content/pages' }),
  schema: z.object({
    hero: z.object({ kicker: z.string().max(40), title: z.string().max(60), lede: z.string().max(160) }),
    intro: z.array(z.string()).min(1).max(3),
    leaderQuote: z.string().max(120),
    sections: z.array(
      z.object({ title: z.string().max(40), text: z.string().max(260), link: link }),
    ).min(2).max(4),
  }),
});

/* ---------- Long-form pages (Comms; privacy -> Secretary) ---------- */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().max(60),
    description: z.string().max(160),
    lede: z.string().max(300).optional(),
    highlights: z.array(z.string().max(120)).max(8).optional(),
    approved: z.coerce.date().optional(),
  }),
});

/* ---------- Core values (Comms) ---------- */
const values = defineCollection({
  loader: file('./src/content/values/values.yaml'),
  schema: z.object({ title: z.string().max(40), text: z.string().max(600), order: z.number() }),
});

/* ---------- People (Comms) ---------- */
const team = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    role: z.string().max(50),
    group: z.enum(['leader', 'table-officer', 'director', 'chair', 'advisor']),
    order: z.number(),
    bio: z.string().max(900).optional(),
    // Photos must be supplied by the person (consent) and placed in public/people/
    photo: z.string().optional(),
  }),
});

/* ---------- Platform 2026 (Policy Chair + Comms) ---------- */
const platform = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/platform' }),
  schema: z.object({
    number: z.number().int().min(1).max(12),
    title: z.string().max(40),
    summary: z.string().max(200),
    commitments: z.array(z.object({ title: z.string().max(60), text: z.string().max(400) })).min(1),
  }),
});

/* ---------- News (Comms) ---------- */
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string().max(140),
    date: z.coerce.date(),
    category: z.enum(['news-release', 'in-the-news', 'riding-update', 'event']),
    summary: z.string().max(320),
    // If the full story lives elsewhere (e.g. the current site, a media outlet)
    externalUrl: z.string().url().optional(),
    riding: reference('ridings').optional(),
  }),
});

/* ---------- Riding associations (Comms + riding presidents) ---------- */
const ridings = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/ridings' }),
  schema: z.object({
    name: z.string(),
    region: z.enum(['Vancouver Island', 'Metro Vancouver', 'Fraser Valley', 'Interior', 'North']),
    status: z.enum(['approved', 'forming', 'seeking-volunteers']),
    candidate: z.string().optional(),
    contactEmail: z.string().email().optional(),
  }),
});

/* ---------- Resources (Secretary) ---------- */
const resources = defineCollection({
  loader: file('./src/content/resources/resources.yaml'),
  schema: z.object({
    group: z.string(),
    note: z.string().optional(),
    order: z.number(),
    items: z.array(z.object({ title: z.string(), description: z.string().optional(), href: z.string().url(), format: z.enum(['PDF', 'DOCX', 'Link']) })),
  }),
});

export const collections = { settings, applications, compliance, home, pages, values, team, platform, news, ridings, resources };
