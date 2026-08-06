# Deploy

Next.js on Vercel. The path of least resistance, and the one the framework is built for.

## 1. Push to GitHub

The scaffold script already made the first commit. Create the remote:

```bash
gh repo create acme-landing --private --source=. --push
```

Use `--public` instead if the code should be readable.

## 2. Import into Vercel

[vercel.com/new](https://vercel.com/new) → import the repo. Vercel auto-detects Next.js; the default build settings are correct — don't override them.

Every push to `main` deploys to production. Every pull request gets its own preview URL, which is the fastest way to get client sign-off on a section.

If the project lives in a subdirectory of a monorepo, set **Root Directory** in project settings. Not relevant for sites scaffolded from here — they get their own repo.

## 3. Custom domain

Project → Settings → Domains → add the domain. Then at your registrar:

| Record  | Name  | Value                   |
| ------- | ----- | ----------------------- |
| `A`     | `@`   | `76.76.21.21`           |
| `CNAME` | `www` | `cname.vercel-dns.com`  |

**Don't swap them.** The `A` record is for the root (apex) domain, the `CNAME` is for the `www` subdomain. Apex domains can't take a CNAME — that's a DNS rule, not a Vercel one.

Propagation is usually minutes but the honest ceiling is 48 hours. Vercel issues the TLS certificate automatically once DNS resolves; if the domain shows "Invalid Configuration" for more than an hour, the records are wrong, not slow.

## Environment variables

Set them in Vercel → Settings → Environment Variables, per environment (Production / Preview / Development). Locally they go in `.env.local`, which is gitignored.

Anything prefixed `NEXT_PUBLIC_` is **inlined into the client bundle and publicly readable**. Never put a secret behind that prefix.

## Common failures

| Symptom                                | Cause                                                            |
| -------------------------------------- | ---------------------------------------------------------------- |
| Build passes locally, fails on Vercel   | A dependency in `devDependencies` that production needs, or a case-sensitivity bug — macOS is case-insensitive, Vercel's Linux builders are not |
| Images 404 after deploy                 | Files referenced from outside `public/`, or a case mismatch in the path |
| Fonts flash or don't load               | Fetched at runtime instead of via `next/font` — see `knowledge/performance/font-loading.md` |
| Domain stuck on "Invalid Configuration" | `A` and `CNAME` swapped, or an old record still present at the registrar |
| Env var undefined in the browser        | Missing the `NEXT_PUBLIC_` prefix, or set only for Production while you're testing a Preview |
| Turbopack picks the wrong project root  | A stray lockfile in a parent directory — `next.config.ts` pins `turbopack.root` to prevent this |
