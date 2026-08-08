# VoicePilot — Marketing Website

A production-ready marketing website for VoicePilot, an AI receptionist product.
Built with Next.js (App Router), Tailwind CSS, Framer Motion, and Lucide icons.

## Pages

- `/` — Home
- `/solutions` — Solutions by industry
- `/pricing` — Custom pricing (no fixed prices — "Request a Quote")
- `/faq` — ~30 frequently asked questions
- `/demo` — **Live Demo**: an embedded, in-page voice call powered by the Vapi Web SDK
- `/request-demo` — Request Personalized Demo form
- `/contact` — Contact page with form and map placeholder
- `/privacy`, `/terms` — Placeholder legal pages (replace before launch)

## 1. Local setup

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

```
NEXT_PUBLIC_VAPI_PUBLIC_KEY=your_vapi_public_key
NEXT_PUBLIC_VAPI_ASSISTANT_ID=your_assistant_id
```

Then run:

```bash
npm run dev
```

Visit `http://localhost:3000`.

## 2. How the Live Demo works

The `/demo` page uses **`@vapi-ai/web`** (Vapi's Web SDK) directly in the
browser — the call happens entirely on your own domain. Visitors never see
Vapi's name, branding, or hosted demo-link page; they only ever see
"VoicePilot."

- `lib/vapi.js` creates a singleton Vapi client using
  `NEXT_PUBLIC_VAPI_PUBLIC_KEY` (this is Vapi's *public* key — safe to expose
  client-side, not the secret key).
- `components/demo/CallWidget.jsx` is the on-brand call UI: idle →
  connecting → live (with waveform/volume animation) → ended → error states.
- Clicking **"Talk to VoicePilot"** calls `vapi.start(assistantId)` using
  `NEXT_PUBLIC_VAPI_ASSISTANT_ID`, which should point at your Global Security
  & Communication demo assistant in your Vapi dashboard.

If the environment variables are not set, the button will show a friendly
"not configured yet" message instead of failing silently — just add your
keys (locally or in Netlify) to activate it.

## 3. Deploying to Netlify (with GitHub)

1. **Push this project to GitHub.** Create a new repository (e.g. on
   github.com → "New repository"), then from this project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
2. **Go to [app.netlify.com](https://app.netlify.com)** and log in (or sign
   up) — you can sign in directly with your GitHub account, which also
   handles the authorization Netlify needs to read your repos.
3. Click **"Add new site" → "Import an existing project"**.
4. Choose **"Deploy with GitHub"**, authorize Netlify if prompted, then
   select the repository you just pushed.
5. Netlify will auto-detect Next.js. Build settings are already defined in
   `netlify.toml` (build command `npm run build`, using
   `@netlify/plugin-nextjs`) — you shouldn't need to change anything.
6. Before clicking Deploy, go to **"Add environment variables"** (or later
   under **Site settings → Environment variables**) and add:
   - `NEXT_PUBLIC_VAPI_PUBLIC_KEY`
   - `NEXT_PUBLIC_VAPI_ASSISTANT_ID`
7. Click **Deploy site**. You'll get a live URL like
   `https://your-site-name.netlify.app` within a couple of minutes.
8. Optional: under **Domain settings**, add your own custom domain.

Any future `git push` to `main` will automatically trigger a new deploy.

## 4. Before going live

- Replace placeholder logos in `components/home/TrustedBy.jsx` with real
  client names/logos.
- Fill in real contact details in `components/Footer.jsx` and
  `app/contact/page.js`.
- Replace the map placeholder in `app/contact/page.js` with a real embedded
  map once your office address is finalized.
- Replace `app/privacy/page.js` and `app/terms/page.js` with real legal
  copy.
- Wire up the Contact and Request Demo forms to a real destination (email
  API, CRM webhook, or Netlify Forms) — they currently simulate submission
  client-side only.
- Update `metadataBase` in `app/layout.js` and the URLs in `app/sitemap.js`
  / `app/robots.js` to your real production domain.
