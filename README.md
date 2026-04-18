# AI Trivia Generator

A polished local-first trivia app with:
- Sign up, login, reset password (Supabase Auth)
- Category + difficulty picker
- AI question generation (OpenAI) with robust mock fallback bank
- Timer by difficulty (Easy 30s, Medium 45s, Hard 60s)
- Instant red/green answer feedback + correct-answer reveal
- Next question flow
- Persistent score + leaderboard via Supabase

## Quick Start

```bash
cd /Users/armanjain/Documents
npm install
cp .env.example .env.local
```

Set `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
```

Run:

```bash
npm run dev
```

Open `http://localhost:3000`

## Supabase Setup (Required)

1. Create a Supabase project.
2. Get values from:
- `Settings -> Data API`: Project URL
- `Settings -> API Keys`: Publishable key (`sb_publishable_...`) => this is your anon key.
3. Add both to `.env.local`.

## Leaderboard Setup (1 minute)

In Supabase SQL editor, run:
- [`supabase/setup.sql`](/Users/armanjain/Documents/supabase/setup.sql)

This creates `public.user_scores` and policies so each user can update only their own row.

## Vercel Deploy

```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

Then in Vercel project settings add env vars:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY` (optional)
- `OPENAI_MODEL`

Also in Supabase Auth URL config, allow:
- `http://localhost:3000`
- your Vercel domain (for example `https://your-app.vercel.app`)

## Scoring Rules

- Attempted question: `+1 x difficulty multiplier`
- Correct answer bonus: `+3 x difficulty multiplier`
- Timeout: question ends and reveals answer, no points awarded

## Definition of Done Coverage

- Home intro with simple How-It-Works
- User sign-up/login/reset
- Required categories
- 4 answer options
- Immediate red/green correctness feedback
- Correct answer reveal when wrong or timed out
- Next question flow with reset state
- Timer + leaderboard bonus features
- Works locally and is Vercel-ready
