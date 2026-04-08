# Vibenote
### A demo AI meeting-notes product for content designers learning to ship.

This repo is the hands-on environment for the free course **Free Technical Content Designer Course** — [workshop.uxwritinghub.com/free](https://workshop.uxwritinghub.com/free).

It's a fake AI meeting-notes app. Nothing is real — there's no backend, no LLM API, no actual listening. The "AI" is hardcoded mock data. Your job is to ship copy changes to it like you would in a real product at work.

By the end of the course, you'll have your name on a real pull request against your fork of this repo.

---

## Get started in 3 commands

```bash
git clone https://github.com/YOUR-USERNAME/vibenote-demo.git
cd vibenote-demo
npm install && npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Where the copy lives

You'll find the product copy inside `src/components/` and `src/app/`.

The login screen — the one you'll be editing in the course — is at:

```
src/components/LoginForm.tsx
```

Other strings worth changing (Module 2 stretch + Module 3 AI speedrun):

| File | What's there |
|---|---|
| `src/components/Header.tsx` | Status pill: "Vibenote is listening" |
| `src/components/AISummaryCard.tsx` | Loading state + the fake AI summary |
| `src/components/AskAnything.tsx` | "Ask your meeting anything" placeholder + button |
| `src/components/EmptyState.tsx` | Dashboard empty state |
| `src/components/Footer.tsx` | Brand tagline |

Ask Claude Code (or Cursor / Copilot Chat) to find them. Don't hunt manually.

---

## Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Backend:** none (frontend only, hardcoded mock data)
- **AI:** none (the "AI" is fake — read the file `src/data/meetings.ts` to see how the mock data is structured)

---

## Stuck?

Reply to the email that linked you here. A real person responds.

Or [open an issue on this repo](https://github.com/Yuvalkesh/vibenote-demo/issues) — future students will thank you.

---

🟢 *Free course: [workshop.uxwritinghub.com/free](https://workshop.uxwritinghub.com/free)*
