# Email Setup — Branded Auth Emails via Resend

CrewUp uses Supabase Auth for sign-up, email confirmation, and password reset.
By default Supabase sends emails from its own shared domain (no-reply@mail.app.supabase.io), which lands in spam and uses generic branding.
This guide wires Supabase to send through **Resend** using your own domain so every auth email carries the CrewUp brand.

---

## Prerequisites

- A custom domain you control (e.g. `crewupapp.co`)
- A [Resend](https://resend.com) account (free tier covers ~3,000 emails/month)
- Access to the Supabase dashboard for this project

---

## 1. Verify your domain in Resend

1. Go to **Resend → Domains → Add Domain**
2. Enter your domain (e.g. `crewupapp.co`)
3. Add the DNS records Resend provides:
   - Two TXT records (SPF + DKIM)
   - One MX record (optional but recommended for replies)
4. Wait for the domain to show **Verified** (usually < 5 minutes with Cloudflare/Vercel DNS)

---

## 2. Create a Resend SMTP API key

1. Go to **Resend → API Keys → Create API Key**
2. Name it `supabase-smtp` with **Sending access** only
3. Copy the key — you only see it once

---

## 3. Configure Supabase SMTP

1. Open the Supabase dashboard → **Authentication → Email Settings**
2. Under **SMTP Settings**, enable **Custom SMTP**
3. Fill in:

| Field | Value |
|-------|-------|
| Host | `smtp.resend.com` |
| Port | `465` |
| Username | `resend` |
| Password | *(the API key from step 2)* |
| Sender email | `noreply@crewupapp.co` |
| Sender name | `CrewUp` |

4. Save and **Send test email** to verify delivery

---

## 4. Upload the branded templates

The HTML templates live in `supabase/email-templates/`.

In the Supabase dashboard → **Authentication → Email Templates**:

### Confirm signup
- Replace the default body with the contents of `supabase/email-templates/confirm-signup.html`
- Subject: `Confirm your CrewUp account`

### Reset password
- Replace the default body with the contents of `supabase/email-templates/reset-password.html`
- Subject: `Reset your CrewUp password`

> **Note:** The templates use Supabase's Go-template variables (`{{ .SiteURL }}`, `{{ .TokenHash }}`).
> Do not change these — Supabase injects them at send time.

---

## 5. Set SITE_URL in Supabase

1. Go to **Authentication → URL Configuration**
2. Set **Site URL** to your production URL: `https://crewupapp.co`
3. Add any redirect allowlist URLs needed (e.g. `http://localhost:3000` for local dev)

This ensures the confirmation and reset links point to your domain, not `localhost`.

---

## 6. Test the full flow

1. Sign up with a fresh email address
2. Check the inbox — the email should arrive from `noreply@crewupapp.co` within seconds
3. Click **Confirm Email Address** — should redirect to `/dashboard`
4. Request a password reset — should arrive branded and link to `/reset-password`

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Emails still come from Supabase domain | Custom SMTP not saved — re-check settings and save |
| Template variables show literally (`{{ .SiteURL }}`) | You pasted the raw template outside the Supabase template editor. Use the editor's body field, not a full HTML document |
| Links redirect to localhost in production | SITE_URL not set to production URL (step 5) |
| Resend says domain unverified | DNS hasn't propagated yet — wait 5–30 min and retry |
| Resend SMTP password rejected | API key may have been regenerated — create a new one |
