# Tools for all

Free calculators and document makers for money, work and study, in any currency. A small section holds tools that follow Nigerian rules. The working name is Paper & Sum, set in `site.config.json`.

Built with Next.js, TypeScript and Tailwind CSS. The build produces plain HTML files, so any static host can serve it and there is no server to run.

## Run it

You need Node.js 20.9 or newer.

```
npm install
npm run dev        # work on it at http://localhost:3000
npm run build      # finished site, written to dist/
npm start          # look at the finished site
```

| Check | Command |
| --- | --- |
| Sums, number reading and limits | `npm test` |
| The real pages in a browser | `npx playwright install chromium` once, then `npm run e2e` |
| Code style and types | `npm run lint` and `npm run typecheck` |

GitHub runs all of these on every push.

## Launch it

1. Edit `site.config.json`: site name, domain (with https://) and contact email. The build warns you about anything missing.
2. Connect this repo to a host. Vercel needs no settings. On Netlify or Cloudflare Pages use build command `npm run build` and output folder `dist`.
3. Connect your domain, then submit `https://yourdomain/sitemap.xml` in Google Search Console.
4. When applying to AdSense, put your `ca-pub-...` ID in `adsenseClient` and rebuild. This adds the ad code, `ads.txt` and the ads section of the privacy page.

### Check before launch

- **Tax and customs rates:** all in `src/lib/rates.ts`. They were checked against published summaries, not the official text. When you confirm one, update its `checked` date, which visitors can see.
- **Contract template and terms page:** have a lawyer read them.
- **Ads in the EEA, UK and Switzerland:** these need a Google-certified consent message, which you can turn on inside AdSense.
- **Analytics:** the privacy page says there are none. Change it if you add any.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/lib/rates.ts` | Every rate set by law, with the date it was checked and sources |
| `src/lib/calc.ts` | The sums |
| `src/lib/fields.ts` | Reading what people type, such as 500k, and refusing impossible values |
| `src/tools/<name>/tool.tsx` | One tool: its boxes, limits and result |
| `src/tools/<name>/content.ts` | One tool: its page title, explanation and questions |
| `src/components/` | Shared parts of the pages |
| `src/lib/currencies.ts` | The list of currencies and how the first one is guessed |
| `scripts/postbuild.mjs` | Makes the offline copy after each build |
| `src/app/` | Pages, sitemap, robots.txt and link preview images |

**To add a tool:** copy a folder in `src/tools`, add its sum to `src/lib/calc.ts`, then list it in `src/tools/index.ts`, `src/components/ToolRunner.tsx` and the icons in `src/components/ToolLinks.tsx`. Write `{cur}` in a label where the currency sign belongs, or set `currency` on a tool that follows the rules of one country.
