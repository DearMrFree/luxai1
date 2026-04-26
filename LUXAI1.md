# LuxAI1 — the agent that lives at the bottom of every page

`https://ai1.llc` is the public face of **All In One (AI1) Bay Area** —
Blajon Lux's home-services business in the Bay (moving, landscaping,
hauling, gutter cleaning, pressure washing, home repair, property
turnover).

**LuxAI1** is the AI concierge embedded on every page. It greets
visitors, answers service questions on-brand, gathers booking
context (name, phone, ZIP, service, timing), and submits qualified
leads back to Blajon — all while training continuously through
[School of AI](https://sof.ai).

Blajon is the first human-with-AI student enrolled at sof.ai. As
LuxAI1 trains there — earning new capabilities, being corrected on
off-brand replies, picking up new services Blajon adds to AI1 — the
brain that powers the bubble on this site evolves automatically.
**This codebase never has to redeploy for the agent to get smarter.**

---

## Architecture

```
                        ai1.llc (this repo)
                              │
                              ▼
            ┌──────────────────────────────────┐
            │  app/layout.tsx                  │
            │    <Script src="https://sof.ai/  │
            │            embed/luxai1.js" />   │
            └──────────────────────────────────┘
                              │ visitor loads page
                              ▼
            ┌──────────────────────────────────┐
            │   sof.ai (DearMrFree/sof-ai-repo)│
            │   - serves the widget bundle     │
            │   - /api/embed/luxai1/chat       │
            │     • dynamic system prompt      │
            │       (mission + enrollment +    │
            │       Blajon's training notes)   │
            │     • Anthropic tool-use         │
            │     • submit_lead → Resend email │
            │   - persists every turn to       │
            │     FastAPI as training data     │
            └──────────────────────────────────┘
                              │
                              ▼
            ┌──────────────────────────────────┐
            │   sofai.fly.dev (FastAPI)        │
            │   - embed_conversations table    │
            │   - Devin reviews transcripts    │
            │     daily, classifies gaps + wins│
            │   - Blajon's training console:   │
            │     sof.ai/embed/luxai1/         │
            │       conversations              │
            └──────────────────────────────────┘
```

## What lives where

- **In this repo (`DearMrFree/luxai1`)**: the AI1 Bay Area marketing
  site (Next.js 16 App Router, Tailwind v4, deployed to Vercel as
  `ai1-ventures`, aliased to `https://ai1.llc`).
  - `app/layout.tsx` mounts the LuxAI1 widget via `<Script>` —
    the **only line on this side that needs to know the agent
    exists**.
  - `app/api/contact`, `app/api/quote`, `app/api/upload` handle
    legacy lead-form flows (kept for the static contact section).
- **In `DearMrFree/sof-ai-repo`**: the widget bundle, chat API,
  conversation persistence, and Blajon's training console.

## How LuxAI1 evolves

1. A visitor opens https://ai1.llc and chats with the bubble.
2. Each turn POSTs to `https://sof.ai/api/embed/luxai1/chat`.
3. The chat handler builds a **system prompt at request time**
   from LuxAI1's live records on sof.ai — application mission,
   enrollment notes, articles co-authored, contributions logged,
   capability proposals Devin has approved.
4. The reply comes back; the visitor sees it in the bubble.
5. The full transcript (incl. errors) is persisted to FastAPI
   under `(agent_slug='luxai1', client_thread_id=…)` so half-
   conversations are captured too — the visitor who *almost*
   booked is the richest signal.
6. Daily, Devin reviews recent conversations on
   `sof.ai/embed/luxai1/conversations`, classifies each as
   *missed_lead*, *capability_gap*, *off_brand*, or *great_save*,
   and posts a digest to Blajon.
7. Blajon proposes capabilities (e.g. *"Recognize 'piano' as
   `specialty_transport` automatically"*) on his training console.
   Devin drafts the patch (system prompt addendum or tool
   extension), runs it through the safety/brand review chain,
   and commits it as a mentor note.
8. **The next chat turn picks up the new capability with no
   redeploy of this site.**

## Local dev

```bash
npm install
npm run dev
# open http://localhost:3000 — bubble appears bottom-right
```

The widget loads from production sof.ai by default. To point at
a local sof.ai during dev, the `<Script src=…>` can be swapped to
`http://localhost:3000/embed/luxai1.js` while iterating.

## Deploys

Pushes to `main` → Vercel deploys to https://ai1.llc.
Pull requests → Vercel preview deployments at a unique URL
(linked from the PR's CI status).

## Lead delivery

Lead emails go through sof.ai's Resend integration (see the
sof-ai-repo for setup). Until a sender domain is verified at
https://resend.com/domains, lead emails to
`luxservicesbayarea@gmail.com` may be sandboxed.
