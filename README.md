# Tokhir Akhmedjanov — Resume Landing Page

A premium, database-free personal resume site with a browser-based admin studio. Content lives in a single `public/content.json` file. The admin panel edits that file and commits it to GitHub, which triggers a rebuild on Netlify or Vercel.

## What's inside

- Light editorial landing page built with React + TypeScript + Vite
- Fully responsive, animated, accessible-first layout
- Editable sections: hero, about, experience, projects, skills, education, certifications, publications, languages, references, contact
- Section visibility and ordering controls
- Accent palette picker
- Admin studio at `/admin` with password login
- Live draft preview, JSON import/export
- **Local image upload** — embeds a compressed image directly in `content.json`, no token needed
- **Local CV upload** — embeds the PDF directly in `content.json`, so the Download CV button works after publish
- Optional GitHub upload for larger images/files when a token is connected
- One-click publish to `public/content.json` on GitHub

## Local development

```bash
npm install
npm run dev
```

- Site: http://localhost:5173
- Admin: http://localhost:5173/admin

Build for production:

```bash
npm run build
```

Output is in `dist/`.

## Admin access

Open `/admin` and sign in with the credentials provided to you. The password is verified against a SHA-256 hash in `src/config.ts` (the plaintext password is not stored in the repo).

To change the password later:

```bash
node -e "const c=require('crypto');const salt='tohir-resume-admin-v1';console.log(c.createHash('sha256').update(salt+'YOUR_NEW_PASSWORD').digest('hex'))"
```

Replace `ADMIN_PASSWORD_HASH` in `src/config.ts` with the printed value, then rebuild/redeploy.

## Publishing setup (one time)

1. Push this folder to a GitHub repository.
2. Create a **fine-grained personal access token** for that repository with:
   - `Contents: read and write`
   - a short expiration you are comfortable with
3. In the admin panel, open **Publish** and enter:
   - Owner: your GitHub username or organisation
   - Repository: repo name
   - Branch: usually `main`
   - Path: `public/content.json`
4. Sign out and sign back in, this time pasting the token into the GitHub token field.
5. Edit anything, preview, then click **Publish**. The panel commits `content.json`; your host rebuilds the site.

The token is kept in `sessionStorage` only for the current browser session. Repository settings are kept in `localStorage`.

### Security note

This is intentionally a no-database, static deployment. The password screen is a UI gate — anything placed in client-side code can be inspected. Real write protection comes from the GitHub token, so use a fine-grained token scoped to this one repository and rotate it if needed.

## Telegram contact delivery

The contact form posts to `/api/contact`. On Netlify this is rewritten to `/.netlify/functions/contact`; on Vercel it is handled by `api/contact.js`.

### Option A — hosting environment variables

Add these in **Netlify: Site settings → Environment variables** or **Vercel: Project → Settings → Environment Variables**:

- `TELEGRAM_BOT_TOKEN` — token from `@BotFather`
- `TELEGRAM_CHAT_ID` — your personal or group chat ID

Redeploy after adding them. These values always take priority.

### Option B — enter them in the admin studio (encrypted)

1. Generate the key pair once:

   ```bash
   npm run telegram:keys
   ```

   This writes the public key to `src/telegramKeys.ts` and the private key to `deployment/telegram-private-key.pem`. The private key file is gitignored — do not commit it.

2. Copy the **full contents** of `deployment/telegram-private-key.pem` into a hosting environment variable named `TELEGRAM_CONFIG_PRIVATE_KEY`. Keep the `-----BEGIN`/`-----END` lines and the line breaks.

3. Redeploy so the serverless function can read the private key.

4. Open `/admin → Contact → Telegram delivery setup`, paste the bot token and chat ID, click **Encrypt & save**, then click **Publish**.

Only encrypted ciphertext is stored in `content.json`; the public site never receives the readable token. If you regenerate the keys later, re-enter the credentials in the admin panel because the old ciphertext can no longer be decrypted.

## Deploying

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- The included `netlify.toml` maps `/admin` to `index.html`.

### Vercel

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- The included `vercel.json` rewrites `/admin` to `index.html`.

## Files you may want to replace

- `public/Tokhir-Akhmedjanov-CV.pdf` — the uploaded CV; already wired to the **Download CV** button. You can replace it via **Site settings → CV file (PDF) → Local file** to embed a new PDF in `content.json` instead.
- Hero portrait — choose **Hero → Portrait → Local image** in the admin panel to embed a photo in `content.json`, or paste a URL / use GitHub upload. Until then the page shows an elegant initials placeholder.
- `public/favicon.svg` — site icon.

## Editing content without the admin panel

`public/content.json` is plain JSON. You can edit it directly, commit, and redeploy. The admin panel's **Export** and **Import** buttons let you move content between machines.
