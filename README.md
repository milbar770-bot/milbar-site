# מלבר פתרונות אבטחה – אתר

אתר סטטי (HTML/CSS) שמוגש דרך Cloudflare Pages.

- `public/index.html` – דף הבית
- `myshield.html`, `myshield-next.html`, `wer-plus.html` – עמודי מוצרים
- `accessibility.html`, `privacy.html` – הצהרת נגישות ומדיניות פרטיות
- `assets/` – תמונות, לוגואים וסרטון
- `brand/` – קבצי הלוגו בגדלים מלאים
- `robots.txt`, `sitemap.xml`, `llms.txt` – קבצים למנועי חיפוש ו-AI

הקבצים של האתר נמצאים בתיקייה `public/`. הפריסה ב-Cloudflare Workers נעשית לפי `wrangler.jsonc`: Build command ריק, Deploy command `npx wrangler deploy`.
