# CampusLYT website

This folder is the **website**. The real product is the Android app. Website sign-in protects contact and account-deletion submissions; it does not sign students into or replace the Play Store app.

The interactive screens (chats, Explore, profile, news) are a **preview**. You can click through them. They are sample data on this device, not a live campus network.

## Buttons

| Button | What it does now |
| --- | --- |
| Explore preview | Opens the demo (`/app`). Not a real VIT login. |
| Open preview | Same demo. |
| Preview (header, and next to the phone screens) | Same demo. |
| Explore preview on Features and About | Same demo. |
| Google Play | Your Play Store link. **Does nothing until you paste the link.** |
| Get the app | Same Play Store link. **Does nothing until you paste the link.** |

Click a Play button before the link is set and the page says the link is not added yet. It will not download an app.

## What works

- Home, Features, About, News, Contact, Privacy, Terms, Guidelines, Delete account.
- News stories and up/down reactions.
- Contact and account-deletion forms, available to users signed in with Google and saved in PostgreSQL with the verified account ID.
- The preview demo: splash, restore, chats, Explore, groups, profile, news. Chats stay in the browser only.

## What does not work (on purpose)

- Play Store buttons, until you add the URL below.
- Student accounts, real messages to other people, and Google Drive backup. Those belong to the mobile app. The preview only looks like those screens; website Google sign-in is only for contact and account-deletion submissions.

## Configure Google sign-in on Vercel

Add these server-side environment variables to the Vercel project:

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | Your Aiven PostgreSQL connection URI |
| `GOOGLE_CLIENT_ID` | OAuth client ID from Google Cloud |
| `GOOGLE_CLIENT_SECRET` | OAuth client secret from Google Cloud |
| `BETTER_AUTH_URL` | The deployed site's public origin, such as `https://campus-lyt-website.vercel.app` |
| `BETTER_AUTH_SECRET` | A strong, randomly generated secret |

In the Google OAuth client settings, add this authorized redirect URI, replacing the domain with the exact value used for `BETTER_AUTH_URL`:

```text
https://campus-lyt-website.vercel.app/api/auth/callback/google
```

Keep the variables server-side (do not prefix them with `VITE_`). Save them in Vercel's **Production** environment and redeploy.

## Add your Play Store link

1. Open `src/lib/site-links.ts`.
2. Replace the empty string:

```ts
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=YOUR.PACKAGE";
```

3. Save. Google Play and Get the app both use this one line. The value must start with `https://`.

## Run the website from VS Code

1. Install [Node.js 22](https://nodejs.org).
2. In VS Code: **File → Open Folder** and choose this project folder.
3. Open the terminal: **Terminal → New Terminal** (or Ctrl+` ).
4. Install dependencies once:

```bash
npm install
```

5. Start the site:

```bash
npm run dev
```

6. In your browser open [http://localhost:8080](http://localhost:8080).

Leave that terminal running. Edit a file, save, and the browser updates.

Stop the site with Ctrl+C in that terminal.

## Run the built site

Use this when you want to check the production build, not for everyday editing.

```bash
npm run build
npm run preview
```

Then open [http://localhost:8081](http://localhost:8081). Stop it with Ctrl+C.

Day to day, use `npm run dev` on port **8080**. The page at `/app` on that same site is the on-screen preview. You do not start a second app for it.

## Where to edit

| You want to change | Open this file |
| --- | --- |
| Home page text and the four main buttons | `src/components/site/home.tsx` |
| Header, footer, Play button behavior | `src/components/site/chrome.tsx` |
| Play Store URL | `src/lib/site-links.ts` |
| Features, About, Contact, News, legal pages | `src/routes/` |
| Preview screens (keep the look, this is the demo) | `src/components/campus/CampusApp.tsx` |
| Sample people, chats, and groups in the demo | `src/lib/campus/seed.ts` |
| Colors | `src/styles.css` |

Form submissions are stored in the `form_submissions` PostgreSQL table. The authenticated user ID is assigned server-side; do not accept it from the browser.

In VS Code, Ctrl+P (Cmd+P on Mac) and type the file name to jump to it.

Do not commit passwords or API keys into this folder. Do not delete `startup.sh`.
