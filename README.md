# Shivraj Singh, developer portfolio

Next.js App Router, strict TypeScript and Tailwind CSS. Requires Node.js 22.12 or newer.

    npm install
    npm run dev

Checks (also run in CI): `lint`, `format:check`, `typecheck`, `test`, `build`.

Contact details and availability live in `src/lib/site.ts`.

## Contact form

Set `RESEND_API_KEY` (server only) in `.env.local` and in Vercel. Mail is sent from Resend's test
sender, which delivers only to the Resend account's own address.

In Vercel, add a Firewall rate limit rule for `/api/contact`, for example 5 requests per 10 minutes
per IP.

## Resume

`public/Shivraj_Singh_Resume.pdf` is public: never put a phone number in it. The web page reads
`src/content/resume.json`.

## Notebook

Add an `.mdx` file to `content/notebook` with `title`, `summary`, `date`, `topic`, `featured` and
`status` (`published` to show it), then redeploy. Edit `src/content/exploring.ts` for Currently
exploring.

## Browser tests

`npm run build`, then `npx playwright install chromium` once, then `npm run test:e2e`.

## Deploy

Import the repository in Vercel, set `RESEND_API_KEY`, add the rate limit rule above and deploy.
Keep "Automatically expose System Environment Variables" on, so canonical URLs use your domain.
After deploying, check `/sitemap.xml` and send one test message.
