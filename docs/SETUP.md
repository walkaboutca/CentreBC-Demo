# One-time setup

About 30–45 minutes, all in a web browser. Nothing costs money for the prototype.

## 1. GitHub repository

The code is already pushed to `walkaboutca/CentreBC-Demo`.

**Labels** — Issues → Labels → New label:
- `website-request` (any colour) — added automatically by the request form
- `ai-draft` (any colour) — an editor adds this to authorize the AI to draft it

**Invite demo users** — Settings → Collaborators. Give requesters the **Triage**
role (can open and label issues, can't change files) and editors **Write**.

**Approval rules (branch protection)** — Settings → Rules → Rulesets → New branch ruleset, target `main`:
- Require a pull request before merging, 1 approval, **Require review from Code Owners**
- Require status checks to pass → `build`
- Block force pushes

> ⚠️ On a **free personal account**, GitHub only enforces these rules on
> **public** repositories. For the private prototype you can either make the
> repo public (the content is already public; there are no secrets in it) or
> upgrade to GitHub Pro (US$4/month). For production, create a free
> **CentreBC GitHub organization** and make the repo public, or use the Team plan.

## 2. Cloudflare Pages (hosting + previews)

1. Create a free Cloudflare account (use a role address, e.g. web@centrebc.ca, when this becomes real).
2. Workers & Pages → Create → Pages → **Connect to Git** → choose `CentreBC-Demo`.
3. Build settings: Framework preset **Astro**, build command `npm run build`,
   output directory `dist`. Add environment variable `NODE_VERSION` = `22`.
4. Save and deploy. You get `https://<project>.pages.dev`.
   Every pull request automatically gets its own preview URL, posted on the PR.

## 3. Cloudflare Access (who can see the prototype)

1. Zero Trust → (choose the Free plan) → Settings → Authentication → add
   **One-time PIN** (works for any email address). Google or Microsoft sign-in
   can be added later, whichever the executive chooses.
2. In the Pages project: Settings → General → **Enable access policy**. This
   protects preview links.
3. Zero Trust → Access → Applications → Add → Self-hosted:
   domain `<project>.pages.dev` *and* `*.<project>.pages.dev`.
   Policy: **Allow** → Emails → list the people invited to the demo.

## 4. The AI editor

Choose one:

- **On your Claude subscription:** install Claude Code on a computer, run
  `claude setup-token`, and save the token as repository secret
  `CLAUDE_CODE_OAUTH_TOKEN` (Settings → Secrets and variables → Actions).
- **On an API key:** create a key at console.anthropic.com and save it as
  `ANTHROPIC_API_KEY`. A typical content edit costs a few cents.

Then install the **Claude GitHub App** on the repository
(github.com/apps/claude) so it can comment and open pull requests.

## 5. Test it

Open an issue with the **Website change request** form, e.g.
"Add a news post: test post, today's date, one sentence." Add the `ai-draft`
label. Within a few minutes Claude comments, drafts the change and opens a pull
request; Cloudflare posts a preview link; approve and merge; the live site updates.

If the pull request isn't opened automatically, Claude's comment on the issue
will include a **Create PR** link — one click.

## Going live later

- Point `centrebc.ca` (or `new.centrebc.ca` first) at the Pages project with one DNS record.
- Set environment variable `PUBLIC_PROTOTYPE=false` to remove the banner and noindex tag,
  and delete `public/robots.txt` and the X-Robots-Tag line in `public/_headers`.
- Swap the URLs in `src/content/site/applications.yaml` to Qomon forms.
- Move the repo to a CentreBC GitHub organization and replace handles in `.github/CODEOWNERS` with teams.
