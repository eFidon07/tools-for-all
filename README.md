# Tools for all

The site name is a placeholder ("Oya Tools"). Change `name` in `site.config.json` and rebuild to rename it everywhere on the site.

Ten free tools in three sections, built as plain HTML so every tool has its own page for search engines.

1. Edit `site.config.json`: site name, domain (with https://), contact email. Leave `adsenseClient` empty for now.
2. Run `npm test` to check the sums, then `npm run build`. The finished site is written to `dist/`, which is not committed. There is nothing to install.
3. Connect this repo to Netlify, Vercel or Cloudflare Pages with build command `npm run build` and output folder `dist`, then connect your domain.
4. Submit `https://yourdomain/sitemap.xml` in Google Search Console. The sitemap is created once the domain is set.
5. When applying to AdSense, put your `ca-pub-...` ID in `adsenseClient` and rebuild. This adds the ad code and `ads.txt`.

## Check before launch

- PAYE bands, rent relief and minimum wage: `src/calc.js`, against the official text of the Nigeria Tax Act 2025.
- Import surcharge, FOB levy and VAT defaults: `src/tools.js`, against the Nigeria Customs Service.
- The contract template: have a lawyer read it.
- The privacy page: adjust it if you add analytics. Ads shown to visitors in the EEA, UK and Switzerland need a Google-certified consent message, which you can turn on inside AdSense.

To add a tool: fields and copy go in `src/tools.js`, the sum in `src/calc.js`, the result display in `src/app.js`.
