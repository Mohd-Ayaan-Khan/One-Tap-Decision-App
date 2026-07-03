# Publishing One Tap Decision

This codebase is ready to run as a hosted local-first web app and installable PWA. The current version supports local signup/login and saves decisions in the user's browser, so the dashboard, create flow, and result page work without database setup.

## What You Need

- A hosted HTTPS domain for the Next.js app
- `NEXT_PUBLIC_APP_URL`
- Apple Developer account for iOS
- Google Play Console account for Android

## Web Deployment

### Netlify

1. Push the project to GitHub.
2. In Netlify, choose **Add new project** then **Import an existing project**.
3. Select the GitHub repository.
4. Use these settings if Netlify asks:

```text
Build command: pnpm run build
Publish directory: .next
Node version: 20
```

5. Set this production environment variable after Netlify gives you the site URL:

```bash
NEXT_PUBLIC_APP_URL=https://your-netlify-site-name.netlify.app
```

6. Redeploy and confirm `/api/health` returns:

```json
{ "ok": true }
```

### Other Hosts

Use a Next.js-compatible host, set `NEXT_PUBLIC_APP_URL` to the production domain, and run `pnpm run build`.

## PWA Publishing

The app includes:

- `public/manifest.webmanifest`
- app icons in `public/icons`
- `public/sw.js`
- offline page at `/offline`
- privacy page at `/privacy`
- terms page at `/terms`
- support page at `/support`

After deployment, test the production URL in Lighthouse and confirm the PWA checks pass.

## Android / iOS Wrapper

The project includes `capacitor.config.json` for a native wrapper that points to the hosted app.

Before building native apps:

1. Replace every `https://your-production-domain.com` value with your real production URL.
2. Install Capacitor packages:

```bash
npm install -D @capacitor/cli @capacitor/android @capacitor/ios
npm install @capacitor/core
```

3. Add native platforms:

```bash
npx cap add android
npx cap add ios
```

4. Sync the wrapper:

```bash
npm run mobile:sync
```

5. Open native projects:

```bash
npm run mobile:android
npm run mobile:ios
```

Android builds require Android Studio. iOS builds require macOS and Xcode.

## Store Readiness Checklist

- Replace starter privacy policy and terms with final legal text.
- Add support contact information.
- Add screenshots for each store listing.
- Use a real app icon and splash assets.
- Test dashboard, create decision, result page, and demo data on production.
- Decide whether local-only data is acceptable for your first release.
- Add cloud accounts and sync later if you want people to keep decisions across devices.

## Important Note

App stores may review whether a wrapped web app provides enough app-like value. The current code is mobile-first, installable, and app-like, but final approval depends on your store listing, policies, account status, and review requirements.
