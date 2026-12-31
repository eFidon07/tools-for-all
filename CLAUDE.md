# Project rules

- Never name a branch `claude/...`. Use a short name that says what was done, such as `nextjs-tailwind` or `fix-loan-fees`.
- Rates set by law live only in `src/lib/rates.ts`. When one changes, update its `checked` date and sources.
- Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run e2e` before pushing.
