# SSBA Academy

A complete Node.js / Next.js 16 / React / TypeScript redesign for Sumit Sadamate Badminton Academy, Pune.

## Start locally

Node 24 or newer is required (uses the built-in `node:sqlite` module).

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. For a production preview:

```sh
npm run build
npm start
```

## What is included

- Responsive homepage, academy story, four programmes and interactive fee guide.
- Six centre detail pages, area filters, search and location-preserving trial requests.
- Real SSBA photographs, photos from the supplied Instagram accounts, and three locally hosted playable reels with original-post links.
- Keyboard-accessible mobile navigation, FAQ disclosure, photo lightbox and video viewer.
- Trial, general, coaching and partnership enquiries; client and server validation; private SQLite storage; optional SMTP notification.
- Privacy notice, page metadata, generated social image, sitemap, robots, 404 and error/loading states.

## Enquiries and email

Copy `.env.example` to `.env.local` and configure your own values. Do not commit secrets.

A valid POST to `/api/enquiries` is persisted in `ENQUIRY_DB_PATH` (default `.data/enquiries.sqlite`). No public endpoint lists or reads enquiries. The form requires consent and a valid contact number; it limits text length, rejects a bot field, rejects cross-origin submissions, deduplicates quick retries and limits repeated submissions per number. These are lightweight controls for a single-instance deployment; put an appropriate shared rate limiter/WAF in front of a larger deployment.

When SMTP settings are present, the Node server emails the configured academy address. Without SMTP, or if email fails, it keeps the request and asks the visitor to send their prepared message on WhatsApp. **The site never claims an email was delivered when it was not. No live trial slot is reserved.** No SMTP credentials were supplied or used during development.

The owner can inspect/export stored enquiries locally:

```sh
node --env-file-if-exists=.env.local scripts/enquiries.mjs
```

Protect exported personal information. Enquiries older than 90 days are purged on the next valid submission. Back up the private database as appropriate. Run one Node instance against a persistent disk; an ephemeral/serverless filesystem needs a managed database adaptation. SMTP mail and WhatsApp messages have separate retention under the academy’s control.

## Content to confirm before launch

Edit `src/lib/content.ts` for contacts, centres, programme copy and fee amounts. The listed amounts and broad centre hours come from the existing SSBA site. Their billing period/session length was not clear, so the new site asks visitors to confirm rather than inventing monthly pricing. The owner should confirm the centre schedule, current prices, free-trial terms, contact number, coaching copy and privacy practice before publishing. Set `SITE_URL` to the real public domain **before building** so static canonical/sitemap/social URLs use it. There are no fabricated athlete results, ratings, certificates or current vacancies.

The root links point to @ssbatheacademy (provided by the user), not the older account in the existing website. The user confirmed Sumit as Head Coach and Mugdha as Co-partner & Coach. Mugdha’s historical world No.59 ranking and international silvers are sourced in `docs/coach-sources.md`; no current ranking or unverified qualification is claimed.

## Media sources

- Existing SSBA Cloudinary photos and logo: https://ssbatheacademy.in . Local copies under `public/images/academy-*`.
- User-supplied profiles: https://www.instagram.com/ssbatheacademy/ and https://www.instagram.com/mugdha_agrey/ . Public post covers/photos and two collaborative reels and the user-confirmed Mugdha introduction reel retrieved 27 November 2026. Exact source links: `docs/instagram-sources.json` and `docs/instagram-video-sources.json`.
- Reels: `/ssbatheacademy/reel/DgNMDSQoAda/`, `/mugdha_agrey/reel/DgAiRBAxmVR/` and the user-confirmed `/reel/DINmpKoogWq/`. All three are hosted locally as H.264/AAC MP4; playback is user-initiated and the original post is credited. No live Instagram embed or tracking script is injected.
- The published pages use SSBA website photos and media from the two Instagram profiles supplied by the user. No competitor athlete photos are used.
- Fonts: Google Fonts, DM Sans and Barlow Condensed, served locally. Font license copies are in `public/fonts`.

The gallery provides descriptive alternatives and video summaries. Original reel audio is preserved. Human-reviewed verbatim subtitle tracks for spoken content remain a launch task; no full media-accessibility certification is claimed. Review consent/permissions for publishing athlete photographs, especially minors, with the owner before a public launch.

## Checks

```sh
npm test
npm run typecheck
npm run build
# Start a production preview on port 3210, or supply TEST_URL.
npm exec next -- start --hostname 127.0.0.1 --port 3210
npm run test:browser
```

Browser checks use locally installed Google Chrome, Playwright and axe. They cover page rendering, automated accessibility, validation, saved enquiry flow, error recovery, centre filtering, fee switching, keyboard dialogs/menu, local video playback and target viewports. QA artifacts live in `docs/qa`. Test leads are synthetic and sent only to the local app, with no SMTP credentials configured.

This is a working local application, not a deployment to the existing production domain.
