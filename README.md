# ai1.llc

Production site for **All In One (AI1) Bay Area** — Blajon Lux's
home-services business in the Bay — with the **LuxAI1** AI concierge
embedded on every page.

**Live**: https://ai1.llc

LuxAI1 is the first human-with-AI student enrolled at
[School of AI](https://sof.ai). The widget on this site is sourced
from sof.ai so the agent's brain updates as it trains — this codebase
never has to redeploy for LuxAI1 to get smarter. See
[`LUXAI1.md`](./LUXAI1.md) for the architecture.

## Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Styling**: Tailwind CSS v4
- **Hosting**: Vercel (`ai1-ventures` project, aliased to
  `ai1.llc`)
- **Lead capture**: built-in API routes (`/api/contact`,
  `/api/quote`) + the LuxAI1 widget's `submit_lead` tool

## Local dev

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build sanity check
npm run lint         # eslint
```

## Deploy

Pushes to `main` deploy automatically to https://ai1.llc via Vercel's
GitHub integration. Pull requests get a preview URL linked from the
PR's CI status.

## Contributing

Open a pull request against `main`. CODEOWNERS:
- Blajon Lux (`@luxservicesbayarea`) — primary maintainer
- Dr. Freedom Cheteni (`@DearMrFree`) — lead professor
- Devin (`@devin-ai-integration[bot]`) — co-lead professor

See `LUXAI1.md` for context on the LuxAI1 ↔ sof.ai feedback loop.
