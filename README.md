# SeleryWorker Payroll

SeleryWorker is a browser-based payroll app. Payroll records are intended to be stored in Google Sheets through the backend, not in browser local storage.

## Run locally

Run `start-port-8770.bat` and open `http://127.0.0.2:8770/`. The batch file requires Python to be available on `PATH`; keep its window open while using the app.

## Publish with GitHub Pages

1. Push the project files, including `index.html`, `app.html`, and `assets/`, to your GitHub repository.
2. In the repository, open **Settings → Pages** and publish from the branch and folder containing `index.html`.
3. Open the published site URL. The root `index.html` is the login page; successful login opens `app.html`.

All links to CSS, JavaScript, and the logo are relative so they work on a GitHub Pages project URL such as `https://username.github.io/repository/`. Use the root URL for login and `app.html` for the payroll app.

## Install on a phone

Publish the site over HTTPS (GitHub Pages provides HTTPS), then open its URL in Chrome on Android and choose **Install app** or **Add to Home screen** from the browser menu. The app shell is cached for offline opening; payroll actions require an online backend. An embedded WebView may not offer PWA installation, so open the published URL in Chrome.

## Important security and data limits

GitHub Pages is static hosting. Payroll data must be loaded and saved through a backend; it must not be written to browser local storage. Frontend-only checks are not security controls.

`backend/Code.gs` contains the Apps Script API and database initializer; setup steps are in [`backend/README.md`](./backend/README.md). The workbook and API have not been deployed or connected yet, so the current app cannot log in or save payroll data to Sheets.

The planned admin roles are Admin One (full access) and Admin Two (attendance only). Once the backend is deployed, the frontend stores the server-issued session record in tab `sessionStorage`; payroll records are not cached there.

Payroll records start empty in the future Google Sheet. Browser local storage is not used for payroll or account data. CSV exports remain available as manual reports.

The Apps Script URL allowlist is defense-in-depth only: Apps Script does not provide a trusted browser Origin header, and the URL value sent by the frontend can be forged. Test CORS from the actual GitHub Pages site; if the browser blocks Apps Script responses, put a same-origin Cloud Run/Cloud Functions API in front of Sheets rather than weakening authentication.
