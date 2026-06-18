# CopyForge — AI Content Generator

Generate **on-brand marketing copy** in seconds — blog intros, product descriptions, social posts, ads, email subject lines and taglines — with tone and length controls.

🔗 **Live demo:** _(add Vercel URL after deploy)_

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-6-7c6cff) ![Gemini](https://img.shields.io/badge/Google_Gemini-free_tier-c084fc)

## Features

- 🧰 **6 content types** — blog intro, product description, social post, ad copy, email subject lines, taglines
- 🎚️ **Tone & length controls** — professional, friendly, witty, bold, luxurious, playful
- 🔑 **Keyword injection** — weave target keywords naturally into the copy
- 🌊 **Streamed output** — copy appears token-by-token
- 📋 **One-click copy** to clipboard
- 💸 **$0 to run** — Google Gemini free tier

This is the single most-requested freelance AI feature — a focused, genuinely useful copywriting tool.

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| AI | Vercel AI SDK v6 (`useCompletion`, text stream) + `@ai-sdk/google` |
| Hosting | Vercel |

## Run locally

```bash
npm install
cp .env.example .env.local   # paste your free Gemini key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Get a free Gemini key (no card) at <https://aistudio.google.com/apikey>.

## How it works

The form sends the topic plus the chosen content type, tone, length and keywords to
`/api/generate`. The route builds a tailored prompt, runs `streamText`, and returns a
plain text stream via `toTextStreamResponse()`. The client's `useCompletion` hook
(`streamProtocol: "text"`) renders it live as markdown.

---

Part of [Ramit's freelance portfolio](https://github.com/ramitworks) — building AI apps, chatbots, agents, and modern web experiences.
