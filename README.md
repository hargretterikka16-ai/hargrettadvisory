# Hargrett & Co. Advisory

A production-ready marketing website for **Hargrett & Co. Advisory**, built with Next.js, React, TypeScript, and modern responsive CSS.

## Local development

Install dependencies and start the local development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
pnpm typecheck
pnpm build
```

## Consultation-form delivery

The form submits to a server-side route and sends a plain-text inquiry email to `ermanagement11@consultant.com` by default. The implementation includes server-side validation, a same-origin check, a honeypot field, an in-memory rate limit, and no client-side secrets.

Before testing a real submission in Vercel, create a transactional email account controlled by the firm and add a verified sending domain. Then add the following **Production** and **Preview** environment variables in the Vercel project settings:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Server-only key used to send inquiry emails. |
| `RESEND_FROM_EMAIL` | Yes | Verified sender, formatted as `Hargrett & Co. Advisory <inquiries@your-domain.example>`. |
| `RESEND_TO_EMAIL` | Optional | Inquiry recipient. Defaults to `ermanagement11@consultant.com`. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public canonical URL. Use the approved production domain after domain connection. |

Do not put real credentials in `.env.example`, source code, or GitHub. The API key is read only by the server-side route.

## Deployment to Vercel

1. In your Vercel account, import `hargretterikka16-ai/hargrettadvisory`.
2. Confirm that Vercel detects **Next.js** and deploy the initial preview.
3. Add the form-delivery variables shown above in **Settings → Environment Variables** for both Preview and Production.
4. Redeploy the preview after saving variables.
5. Submit a test inquiry from the preview site and confirm delivery to `ermanagement11@consultant.com`.
6. Once the preview is approved, add the existing custom domain in **Settings → Domains**. Do not transfer domain registration. Update `NEXT_PUBLIC_SITE_URL` to the approved canonical domain and redeploy.

## Content architecture

The website includes Home, Services, About, How We Work, Insights, Request a Consultation, Privacy Policy, Terms of Use, and Professional Disclaimer pages. The Insights page intentionally provides a content-ready structure without fabricated articles. Content can be extended directly in `src/lib/site.ts` and the route pages.
