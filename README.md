# IBA Construction website

Marketing site for IBA Construction, a licensed general contractor in San Diego. It has home, about, services, gallery and contact pages, plus a privacy policy and terms of service. The contact form emails each message to the business's Gmail inbox.

Built with [Next.js](https://nextjs.org) 16 (App Router), React 19, TypeScript and CSS Modules.

## Getting started

You need [Node.js](https://nodejs.org) 20.19 or newer. On a Mac with Homebrew:

```bash
brew install node
```

Then, in the project folder:

```bash
npm install
```

npm may say that `sharp` (the image library Next.js uses) has an install script that isn't allowed yet. It's safe to allow:

```bash
npm install-scripts approve sharp
```

Create a `.env.local` file (see [Environment variables](#environment-variables)), then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Pages reload as you edit. If you change `.env.local`, stop the server with Ctrl+C and start it again, because it only reads that file at startup.

## Environment variables

Put these in `.env.local` in the project root for local development, and in your hosting provider's settings for the live site. `.env.local` is ignored by git, so it is never committed.

```bash
MY_EMAIL=youraddress@gmail.com
MY_PASSWORD=abcdefghijklmnop
NEXT_PUBLIC_SITE_URL=https://www.yourdomain.com
```

| Variable | Required | What it's for |
| --- | --- | --- |
| `MY_EMAIL` | Yes, for the contact form | Gmail address the contact form sends from and delivers to. |
| `MY_PASSWORD` | Yes, for the contact form | A Gmail **App Password** for that account, not its normal password (Google rejects normal passwords here). |
| `NEXT_PUBLIC_SITE_URL` | On the live site | The site's public address, with no trailing `/`. Used for the sitemap, canonical links, link previews and search-engine structured data. Leave it out locally (it falls back to `http://localhost:3000`). On Vercel it falls back to the project's production URL, but set it if you use your own domain. |

To create a Gmail App Password: turn on 2-Step Verification for the Google account, go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords), create one, and paste the 16 letters into `MY_PASSWORD`.

`NEXT_PUBLIC_SITE_URL` is built into the site when it's compiled, so after you change it on your host, redeploy.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server at http://localhost:3000. |
| `npm run build` | Builds the production site and type-checks it. It doesn't lint; run `npm run lint` for that. |
| `npm start` | Serves the production build. Run `npm run build` first. |
| `npm run lint` | Checks the code with ESLint (`eslint .`). |

## Editing content

Most text and data lives in a few files, so you rarely need to touch page layouts:

| To change | Edit |
| --- | --- |
| Business name, phone, email, license number, Instagram | `src/lib/site.ts` |
| Services (home page cards and the Services page) | `src/lib/services.ts` |
| Gallery photos and their descriptions | `src/lib/gallery.ts` |
| Menu and footer links | `src/lib/nav.ts` |
| Page titles and descriptions for search engines | the `metadata` at the top of each `page.tsx` |

Photos live in `public/assets/pictures/`. Keep new ones to about 2400px wide or less and under about 1 MB; Next.js resizes them for each screen, but huge originals slow down the first load. In `src/lib/gallery.ts`, give each photo an `alt` that describes what's in it (for screen readers and Google).

## Project structure

```
src/
  app/                 Pages (one folder per URL) and site-wide files
    layout.tsx         Shared layout: navbar, footer, font, metadata, structured data
    page.tsx           Home page
    about/ services/ gallery/ contact/ privacy-policy/ terms/
    api/email/         Contact form endpoint (validates input, sends via Gmail)
    sitemap.ts         /sitemap.xml
    robots.ts          /robots.txt
    globals.css        Site-wide base styles
  components/          Navbar, Footer, Hero, ContactCTA
  lib/                 Site data and helpers (see "Editing content")
  utils/send-email.ts  Sends the contact form to the API
public/                Images and other static files
```

Each page and component has its own `*.module.css` file. Class names in a CSS Module only apply to the file that imports it, so styles from one page can't affect another.

## Contact form

The form posts to `/api/email`, which:

- checks that name, email and message are filled in, valid and not too long;
- ignores submissions that fill in a hidden spam-trap field;
- allows at most 5 messages per visitor every 10 minutes (kept in server memory, so it resets on restart);
- sends the message to `MY_EMAIL` with the visitor's address as the reply-to, so pressing Reply in Gmail answers them.

If sending fails, the reason is logged in the server's terminal or hosting logs, and the visitor sees a message asking them to email directly.

## Deploying

Any host that runs Next.js works; [Vercel](https://vercel.com) needs no extra setup. Set the three environment variables in the host's settings, deploy, then submit `https://yourdomain/sitemap.xml` in Google Search Console.
