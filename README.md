# מלבר פתרונות אבטחה – אתר

אתר סטטי (HTML/CSS) שמוגש דרך Cloudflare Pages.

- `public/index.html` – דף הבית
- `myshield.html`, `myshield-next.html`, `wer-plus.html` – עמודי מוצרים
- `accessibility.html`, `privacy.html` – הצהרת נגישות ומדיניות פרטיות
- `assets/` – תמונות, לוגואים וסרטון
- `brand/` – קבצי הלוגו בגדלים מלאים
- `robots.txt`, `sitemap.xml`, `llms.txt` – קבצים למנועי חיפוש ו-AI

הקבצים של האתר נמצאים בתיקייה `public/`. הפריסה ב-Cloudflare Workers נעשית לפי `wrangler.jsonc`: Build command ריק, Deploy command `npx wrangler deploy`.

## Worker
`src/index.js` redirects www.milbar.co.il to milbar.co.il and adds security headers to every response.

## Google Analytics
Set the measurement ID (GTM-XXXXXXX) in `public/assets/consent.js` (`GA_ID`). The cookie banner and GA load only when it is set, and GA loads only after the visitor agrees.
