# CentreBC website — prototype

A working demonstration of a **developer-free, role-based website** for CentreBC.

> **Prototype.** Not the official CentreBC website. Content is copied from
> centrebc.ca (December 2026) for demonstration. Every page carries a prototype
> banner and is excluded from search engines.

## The idea in one paragraph

The site is split in two. The **brochure layer** (platform, values, team, news,
riding pages) is plain text files in this repository, turned into a fast static
site. Anyone authorized can ask for a change in plain English; an AI assistant
drafts it; the right officer approves it from a preview; it publishes itself.
The **application layer** (donations, memberships, volunteer and riding sign-ups)
is never handled by this site — every button hands off to a secure external
form (today the existing centrebc.ca forms, later Qomon).

## Who can change what

| Role | Approves | Enforced by |
| --- | --- | --- |
| Requester (board, riding presidents) | — opens change requests | Issue form |
| Communications editor | All everyday content in `src/content/` | CODEOWNERS |
| **Financial Agent** | `src/content/compliance/` (contribution limits, membership terms, authorization line), where money is collected, donate/membership pages, footer | CODEOWNERS + AI scope check |
| Party Secretary | Privacy policy, governance documents | CODEOWNERS |
| Platform owner | Code, design, workflows, AI rules | CODEOWNERS |
| AI editor | Nothing — drafts only, never merges | `CLAUDE.md` + scope check + schema |

## How a change flows

```
Request (issue form) ─► Editor adds "ai-draft" label ─► AI drafts a pull request
      ─► Automatic checks (schema, compliance date, AI scope) ─► Preview URL
      ─► Owner(s) approve ─► Merge ─► Live in ~1 minute
```

Every step is recorded in GitHub: who asked, what changed, who approved, when.

## Guardrails built in

- **Content model** (`src/content.config.ts`): every field has a type and a length
  limit. If an edit doesn't fit, the site won't build and can't publish.
- **Compliance review date**: the build fails after `reviewBy` in
  `compliance.yaml`, forcing an annual re-check of contribution limits.
- **One party name**: "Centre BC" with a space fails the check outside compliance text.
- **AI scope check**: an AI-drafted pull request that touches anything outside
  editable content (or touches compliance/privacy) is blocked automatically.
- **No data collection**: the site has no forms, cookies or databases.

## Folder map

```
src/content/          ← everything editors change
  compliance/         ← Financial Agent only
  site/settings.yaml  ← contact, social links, top banner on/off
  site/applications.yaml ← where Donate/Join/Volunteer buttons go
  pages/ platform/ values/ team/ news/ ridings/ resources/
src/pages, components, layouts, styles  ← platform owner only
CLAUDE.md             ← rules the AI editor must follow
.github/              ← approval rules, request form, automation
docs/SETUP.md         ← one-time setup (GitHub, Cloudflare, Claude)
docs/DEMO.md          ← script for demonstrating to the executive
```

## Local development (platform owner only)

```bash
npm install
npm run dev            # http://localhost:4321
npm run check:content  # content rules
npm run build          # what Cloudflare runs
```
