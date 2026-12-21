# Paris Legal Support website

Next.js (App Router) + Supabase. Deploys to Vercel.

## Run locally
    npm install
    cp .env.example .env.local   # fill in values
    npm run dev                  # http://localhost:3000

## Supabase (contact form storage)
1. Create a project at supabase.com.
2. SQL Editor: paste and run `supabase/schema.sql`.
3. Project Settings > API: copy the Project URL and the `service_role` key into Vercel env vars
   `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (server-side only; never commit them).
4. View submissions in Table Editor > inquiries.

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. vercel.com > Add New Project > import the repo. Add the env vars from `.env.example`.
3. Project > Settings > Domains > add `parislegalsupport.com` and `www.parislegalsupport.com`.
4. At your registrar, add the DNS records Vercel shows (typically an A record `76.76.21.21` for the apex
   and a CNAME `cname.vercel-dns.com` for `www`; use the exact values Vercel displays).

Deploys to production via Vercel from the main branch.

Collaborator access: mparisHMC also has write access to this repo so Vercel deployments aren't blocked on the Hobby plan's single-contributor limit.
