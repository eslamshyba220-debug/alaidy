# Al Aidy Group | Business, Banking & Finance Support UAE

# Al Aidy Group

Bilingual English and Arabic (RTL) website built with Next.js, TypeScript, and the original supplied brand assets.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Use the language switcher to change English/Arabic.

## Contact email

Website enquiries are validated and sent to `CONTACT_TO` through Resend. Configure:

```text
RESEND_API_KEY=
CONTACT_TO=info@alaidygroup.com
CONTACT_FROM=Al Aidy Website <verified-sender@example.com>
```

Both `RESEND_API_KEY` and a Resend-verified `CONTACT_FROM` address are required. Without them, the contact API responds with an explicit setup error; it does not pretend the enquiry was delivered.

## Google reviews

Set `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`, and optionally `GOOGLE_PROFILE_URL` to enable live Google Places reviews (cached for one day). No reviews are fabricated when configuration is absent.

## Content and assets

Edit the supplied English and Arabic content in `app/_lib/content/en.json` and `app/_lib/content/ar.json`. Images and fonts are in `public/images` and `public/fonts`.

## Deploy

Deploy to Vercel and add the email and Google Places environment variables in the project settings. Configure a verified sender address for Resend before accepting production enquiries.
