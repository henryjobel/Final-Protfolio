# Jobel Henry — Portfolio

Personal portfolio of Jobel Henry (Henry Joy Saha), full stack developer.
Live domain: https://jobelhenry.com

Built with Next.js (App Router, TypeScript). SEO-ready: metadata, OpenGraph,
sitemap.xml, robots.txt and JSON-LD Person schema.

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Vercel + connect jobelhenry.com
1. Go to vercel.com → Add New → Project → import this GitHub repo.
2. Framework preset: Next.js (auto-detected). Click Deploy.
3. In the Vercel project: Settings → Domains → add `jobelhenry.com` and `www.jobelhenry.com`.
4. At your domain registrar, add the DNS records Vercel shows
   (usually an A record for the root domain and a CNAME for www).
5. Wait for DNS to propagate; Vercel issues the HTTPS certificate automatically.
6. After it is live, submit https://jobelhenry.com/sitemap.xml in Google Search Console.
