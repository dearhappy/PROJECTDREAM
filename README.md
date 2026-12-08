# Enterprise Construction Management & Operations ERP (V2 Starter)

Phase 0 (Transport & Auth POC) + Phase 1 (Enterprise Foundation) + Automated GitHub Actions Android APK Builder.

## Repository Structure
- `index.html` — Modular ERP frontend (Firebase Auth, Dynamic Branding, Phase 0 POC Bench, Module Control, Project Master).
- `api/erp.js` — Vercel Serverless API Proxy to Google Apps Script (eliminates browser/WebView CORS redirect issues).
- `vercel.json` — Vercel routing & security headers.
- `gas/code.gs` — Google Apps Script backend (`initializeDatabase()`, 4-workbook `DBAdapter`, Firebase JWT verifier, Branding, Drive, Audit).
- `android/` — Hardened Android WebView project (camera/file upload + Downloads bridge + back-button support).
- `.github/workflows/build-apk.yml` — Automated GitHub Actions workflow to compile and download the Android APK.

## Quick Setup Steps
1. **Google Apps Script (`gas/code.gs`)**:
   - Create a new Apps Script project under your organisation Google account.
   - Paste `gas/code.gs` and run `initializeDatabase()` once.
   - In **Project Settings → Script Properties**, add:
     - `FIREBASE_API_KEY`: Your Firebase Web API Key
     - `SUPER_ADMIN_EMAIL`: Your Firebase login email
   - Deploy as **Web App** (`Execute as: Me`, `Who has access: Anyone`) and copy the Web App URL.
2. **Firebase Authentication**:
   - Create a Firebase project, enable **Email/Password** sign-in, and create your Super Admin user.
   - Put your Firebase Web API Key into `index.html` (`CONFIG.FIREBASE_API_KEY`).
3. **GitHub + Vercel**:
   - Push this repository to GitHub.
   - Import the repo in Vercel and add Environment Variable `GAS_WEBAPP_URL` = your Apps Script Web App URL.
   - Deploy and note your live Vercel URL (e.g. `https://your-erp.vercel.app`).
4. **Build Android APK from GitHub**:
   - In GitHub → **Settings → Secrets and variables → Actions → Variables**, add `ERP_WEB_URL` = your live Vercel URL.
   - Go to **Actions → Build Enterprise ERP Android APK → Run workflow**.
   - Once complete, download `enterprise-erp-android-apk` from the workflow Artifacts and install on Android.
