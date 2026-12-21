# NEXORA — iOS & Web Liquid Glass PWA (`web/`)

**THINK. SOLVE. MASTER.** • **COMBINED MATHEMATICS • PHYSICS • CHEMISTRY.**

This folder is a standalone, zero-build **iOS Safari & Desktop Progressive Web App (PWA)** version of NEXORA that:
- Uses native Safari `backdrop-filter` Apple Liquid Glass (Light & Dark adaptive).
- Supports **Add to Home Screen** on iPhone & iPad (`manifest.webmanifest`, `apple-mobile-web-app-capable`, `sw.js`).
- Syncs with the **same Firebase project & Firestore database** (`gen-lang-client-0825946280` / `ai-studio-android-luminaai-b56decd0-dfb6-4290-89e6-09abe46bcdbe`), plus includes **Device-Only Mode** if opened locally or on an unauthorized domain.
- Bundles offline **KaTeX + Noto Sans Sinhala** (including `.woff2` math fonts pre-cached by `sw.js`) so Sinhala inside LaTeX (`\text{...}`) never renders blank.
- Renders interactive zoomable **STEM SVG diagrams** and connects all 11 usable free-tier models (`gemini-4-hydrogen`, `gemini-3.8-flash`, `gemini-3.5-flash-lite`, `gemma-4-31b-it`, etc.) with each user's personal Gemini API key.

## Live Deployment (GitHub Pages)
Push changes to the `main` branch and GitHub Pages serves this folder at:
```text
https://era-editz-17.github.io/apk-portfolio/web/
```
Open that link on iPhone Safari and tap **Share → Add to Home Screen**.

## Optional: Deploy to Firebase Hosting
If you also want Google Sign-In on a Firebase-hosted domain, deploy from a Firebase project configured for `web/`:
```bash
firebase deploy --only hosting
```

## Test Locally
```bash
npx serve web
```
