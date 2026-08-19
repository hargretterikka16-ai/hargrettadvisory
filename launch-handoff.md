# Hargrett & Co. Advisory — Launch Handoff

The approved website source is committed and deployed as a Vercel preview. The permanent GoDaddy-managed domain **hargrettadvisory.com** has **not** been changed or connected.

## Delivered and Verified

| Item | Status | Details |
| --- | --- | --- |
| GitHub source repository | Complete | [`hargretterikka16-ai/hargrettadvisory`](https://github.com/hargretterikka16-ai/hargrettadvisory) contains commit [`31c7cc2`](https://github.com/hargretterikka16-ai/hargrettadvisory/commit/31c7cc2dd8f63a206eee2ea491e2b659115bb442). |
| Vercel project | Complete | Project: `hargrettadvisory`, owned by the **Hargrett** Vercel account and linked to the GitHub repository. |
| Preview deployment | Ready | [Standard preview URL](https://hargrettadvisory-j4azpq9rq-hargrett.vercel.app) and [main-branch alias](https://hargrettadvisory-git-main-hargrett.vercel.app). |
| Build verification | Complete | Vercel reports the deployment as `READY`, built as a Next.js project from commit `31c7cc2`. |
| Website fundamentals | Complete | Responsive design, semantic navigation, consultation form UI and validation, sitemap, robots file, metadata, legal pages, and professional disclaimers are included. |
| Domain | Deferred | `hargrettadvisory.com` remains registered and managed at GoDaddy. No transfer, nameserver change, DNS change, or Vercel domain attachment has been made. |

> The preview is protected by the Hargrett Vercel account’s sign-on policy. If the standard preview URL asks for a Vercel login, sign in with the Vercel account that owns the **Hargrett** team.

## What You May Still Want to Add

The core Version 1 website is complete. The items below are the only meaningful launch decisions remaining; they are not design blockers.

| Priority | Item | Why it matters | Action needed |
| --- | --- | --- | --- |
| Required before live inquiries | Transactional email configuration | The form is built, validated, and protected, but it cannot send inquiry emails until a server-side email provider is configured. | Choose a delivery option below and add the associated Vercel environment variables. |
| Required before permanent-domain launch | Domain attachment and DNS | This makes `hargrettadvisory.com` route to the approved Vercel project. | Add the domain in Vercel, then make only the exact Vercel-required DNS record changes in GoDaddy. |
| Recommended | Branded sending address | A sender such as `inquiries@hargrettadvisory.com` presents a more professional and trusted form-email experience. | Verify the domain with the selected email provider. |
| Recommended | Google Business Profile and branded email signature | They improve local/business discovery and ensure that reply emails look consistent. | Add when the firm is ready for outreach. |
| Optional | Analytics | The site is ready for analytics but none has been enabled, which keeps Version 1 privacy-conscious and lightweight. | Add only if/when you want measurement. |
| Optional | Insights articles | The Insights architecture is live but intentionally contains no fabricated articles. | Add only approved, original articles. |

## Form Delivery: Two Viable Options

The deployed code is already prepared for the first option. The second option remains viable if you prefer a managed form provider instead.

| Approach | Tradeoffs | Cost | Setup complexity |
| --- | --- | --- | --- |
| **Server-side Resend email API** | The current implementation is already wired for this. Inquiry data remains in the firm-controlled Vercel/Resend configuration and the visitor never sees a credential. A verified sending domain is required. | Provider-dependent. | Low: add environment variables in Vercel and verify a sender domain. |
| **Managed form platform** | A provider can manage delivery and spam controls, but inquiry data also passes through that provider and the form code would need a small follow-up integration change. | Provider-dependent. | Moderate: create a firm-owned account, configure notifications, and update the form endpoint. |

For the current server-side email implementation, add these values in **Vercel → Hargrett → hargrettadvisory → Settings → Environment Variables**. Use **Preview** and **Production** environments. Never place real values in GitHub.

| Variable | Value / Format |
| --- | --- |
| `RESEND_API_KEY` | A server-side Resend API key. |
| `RESEND_FROM_EMAIL` | `Hargrett & Co. Advisory <inquiries@hargrettadvisory.com>` after the sender domain is verified. |
| `RESEND_TO_EMAIL` | `ermanagement11@consultant.com` — optional because the code defaults to this address. |
| `NEXT_PUBLIC_SITE_URL` | `https://hargrettadvisory.com` after the permanent domain is connected. |

> The email API expects a sender, recipient, subject, and message body; keys should be kept confidential. The implementation uses the key only in the server-side form route. [1] [2]

## Safe GoDaddy Domain-Connection Sequence

When you are ready to make the website public at **hargrettadvisory.com**, follow this order. The process connects the domain without transferring its registration from GoDaddy.

1. In Vercel, open the **Hargrett → hargrettadvisory → Settings → Domains** page and add `hargrettadvisory.com`. Vercel will report the precise DNS records required for this specific project.
2. In GoDaddy, open **My Products → Domains → hargrettadvisory.com → DNS**. Keep GoDaddy as the registrar and DNS manager unless you consciously choose a different arrangement.
3. Update **only** the website-routing records Vercel identifies. Vercel’s standard external-DNS guidance commonly uses an apex `A` record for `@` pointing to `76.76.21.21` and a `www` `CNAME` pointing to `cname.vercel-dns-0.com`; always use the values shown by Vercel at the time of setup. [3]
4. Do **not** delete existing MX, TXT, SPF, DKIM, or DMARC records. Those may be used for email, especially when you add the branded inquiry sender.
5. Do **not** change GoDaddy nameservers and do **not** transfer the domain. Neither is required for the normal external-DNS Vercel setup.
6. Wait for Vercel to confirm verification and issue HTTPS. Then update `NEXT_PUBLIC_SITE_URL`, redeploy, and test the contact form using the real email configuration.

## Domain Connection Guardrail

No GoDaddy change has been performed. If you want me to proceed with adding the domain in Vercel and preparing the exact GoDaddy record checklist, reply with a direct instruction such as: **“Connect hargrettadvisory.com to Vercel now.”** I will still ask for confirmation before any DNS change.

## References

[1] [Resend: Send Email API](https://resend.com/docs/api-reference/emails/send-email)  
[2] [Resend: API Key Management](https://resend.com/docs/dashboard/api-keys/introduction)  
[3] [Vercel: Set Up a Custom Domain](https://vercel.com/docs/domains/set-up-custom-domain)

## Live-Domain Validation — August 19, 2026

| Check | Result |
| --- | --- |
| `https://hargrettadvisory.com` | Responds over HTTPS and redirects to `https://www.hargrettadvisory.com/`. |
| `https://www.hargrettadvisory.com` | Responds with HTTP 200 from Vercel and serves the approved Hargrett & Co. Advisory homepage. |
| Website title | `Hargrett & Co. Advisory | Strategic Business Advisory`. |
| Form delivery | Not yet live. A safe test received HTTP 503, which confirms that the server is waiting for email-provider configuration rather than exposing a credential or losing the request. |

