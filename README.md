# YIMU Energy Website

YIMU Energy independent website for overseas LiFePO4 home and commercial energy storage battery inquiries.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React Hook Form + Zod
- Cloudflare Turnstile
- Optional Resend email delivery

## Main Routes

- `/` - Home
- `/products` - Product center with category switching
- `/products/[slug]` - Product details and inquiry form
- `/solutions` - Application solutions
- `/cases` - Customer cases
- `/blog` - Blog and resources
- `/blog/[slug]` - Blog article details
- `/download` - Download center
- `/faq` - Frequently asked questions
- `/about` - Company profile
- `/contact` - Inquiry and contact page
- `/privacy-policy` - Privacy policy
- `/api/inquiry` - Inquiry form API

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Create `.env.local` for production-like inquiry testing.

```bash
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
RESEND_API_KEY=
INQUIRY_TO_EMAIL=yangjiying5089@gmail.com
INQUIRY_FROM_EMAIL="YIMU Website <noreply@yimu-energy.com>"
```

If `RESEND_API_KEY` is not set, inquiries are logged on the server for local development.

## Useful Commands

```bash
npm run lint
npm run build
```
