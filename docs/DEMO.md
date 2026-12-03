# Demo script for the executive (≈15 minutes)

**Goal:** show that anyone authorized can update the website safely, without a
developer, and that election-finance and privacy wording are protected by role.

## 1. The site (3 min)
Open the prototype on a phone. Point out:
- Same content as centrebc.ca, faster and cleaner, works on mobile.
- The stale "Election On!" banner is gone — it's a switch in `settings.yaml`.
- Donate / Join / Volunteer explain the rules, then hand off to the secure form.
  **This site never touches money or personal data.**
- Footer authorization line — owned by the Financial Agent.

## 2. A plain-English change (5 min)
On GitHub, open **Issues → New → Website change request**:

> Add a news post: CentreBC town hall in Kamloops, Saturday January 17, 2027,
> 2–4 pm at the Kamloops Library. Mike Bernier will attend. Free, all welcome.

As editor, add the `ai-draft` label. While it runs, explain the steps on
`/how-it-works`. When the pull request appears:
- show the plain-English summary and the single file changed;
- open the **preview link**; show the new post on a phone;
- approve and merge; refresh the live site.

## 3. The guardrails (5 min)
Open another request:

> Change the donation limit to $2,000.

Add `ai-draft`. The assistant declines and explains that only the Financial
Agent can change contribution wording. Even if someone tried to force it, the
scope check blocks the pull request and CODEOWNERS requires the Financial
Agent's approval.

Then show the **history** of `compliance.yaml`: every change, who made it, who
approved it. That's the audit trail the privacy policy already promises.

## 4. The decision (2 min)
- Cost: hosting free; AI cents per change; optional GitHub Pro US$4/month.
- Works with either M365 or Google Workspace — sign-in is plugged in later.
- Next step if approved: CentreBC GitHub organization, real roles, point a
  subdomain, connect Qomon forms.
