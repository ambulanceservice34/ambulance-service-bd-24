# Ambulance Service BD 24 — Next.js + Vercel + Supabase

Full replica of `https://ambulancebd24.com/` built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Supabase** ready for zero-config **Vercel** deployment.

## Run Locally (localhost)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> During local development without Supabase keys, callback requests submitted through the form automatically save to `data/callbacks.json` so everything works out-of-the-box.

## Deploying to Vercel + Supabase Later

1. **Create a Supabase project** at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in Supabase and run [`supabase/schema.sql`](./supabase/schema.sql) to create the `callback_requests` and `reviews` tables with Row Level Security (RLS).
3. Push this folder to GitHub and import it into [vercel.com](https://vercel.com).
4. Add the environment variables from [`.env.example`](./.env.example) in **Vercel → Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Redeploy — all callback requests and customer reviews will automatically sync with Supabase!
