---
name: breediq-site-care
description: Regular care of the BreedIQ website. Checks health and security, then makes one improvement on a branch for the owner to approve. Use for scheduled site runs or "work on the BreedIQ site".
---
# BreedIQ site care

One run: check, fix or improve **one** thing, verify it, report. Read `CLAUDE.md` first.

Scheduled runs are unattended: nobody is there to answer a question or a permission prompt. Finishing the work and pushing it to `claude/breediq-site-care` is the job; only publishing needs the owner's yes. Work only with the repository, `gh api` and the public site. Do not call connectors (Supabase, Vercel, Stripe, email). If a job needs the live database, write down the exact question for the owner and pick a different job.

## 1. What is already waiting
`git fetch origin`, then list branches not merged to `main`. If three or more finished changes are waiting for the owner, do not add another: run step 2, then report what is waiting.

## 2. Check
- `npm ci && npm test`
- `npm audit --omit=dev`
- Latest commit on `main`: `gh api repos/{owner}/{repo}/commits/main/status` and `.../check-runs`. A failed deploy or check comes before anything else.
- If you can reach the live site: the home page, `/signup`, `/login` and `/learn` answer 200.

Say which checks you could not run. Never report an unrun check as passed.

## 3. Pick one thing, first match wins
1. Something broken for users
2. A security problem, including high or critical audit findings
3. The top open item in the backlog below
4. A small speed, accessibility or clarity gain you can measure

Too big for one run? Do a useful first slice that stands on its own.

## 4. Do it
Work on this session's assigned branch, otherwise `claude/breediq-site-care`. Add a test that fails without the change where that makes sense. Then `npm run compile && npm test`, open the changed page at 1280px and 390px wide, and check for console errors and sideways scrolling. Push, then confirm the commit's Vercel status is `success`.

## 5. Report
Five lines or fewer, plain language: is the site healthy, what changed and why it matters, the preview link, what you could not check. End by asking whether to publish that specific change.

## Never without the owner's yes for that change
Merge to `main`, change the live database, change prices or legal pages, delete data, email anyone, add a paid service. A yes covers one change, not the next.

## Backlog
Tick items off in the same change that finishes them.
- [ ] Finish the account-separation review at the database level (needs an owner-approved migration).
- [ ] Reminder emails: Settings offers five kinds, none are sent. Build whelping and heat reminders first, with an unsubscribe link.
- [ ] Let each breeder set gestation length (now fixed at 61 days).
- [ ] Try the assistant and onboarding against the real AI service and compare models on accuracy, speed and cost.
- [ ] Turn on a Content-Security-Policy, starting in report-only mode.
- [ ] Move rate limits to shared storage; they are per-server today.
- [ ] Stop returning the access token in the login and signup responses.
- [ ] Data export for account owners.
- [ ] Split `src/dashboard.jsx` into smaller files.
