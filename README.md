# manyari.dev

Personal portfolio for Flavio Manyari, web developer and designer.
Live at [manyari.dev](https://manyari.dev).

## Stack and structure

- Next.js 16, React 19 and TypeScript.
- `src/content.ts` and `src/content.es.ts`: English content and Spanish translations.
- `src/app/page.tsx` and `portfolio.css`: the portfolio page and layout.
- `src/app/_brutalist/`: shared sections, language controls, WebGL globe and device previews.
- `src/app/_cv/`: CV content and print layouts. Shared skills live in `cvSkills.ts`.
- Tailwind CSS provides the reset; page styles use CSS files and component style blocks.
- Project media is loaded when its preview opens, with static posters for reduced motion.
- `src/app/api/language/route.ts`: initial language selection endpoint.

## Development

```sh
npm ci
npm run dev -- -p 4444
npm run lint
npm run build
```

Open `http://localhost:4444` for local review. Builds and previews require Node.js and the dependencies in the lockfile.

## CV PDFs

```sh
node scripts/cv-pdf.mjs
```

Generates the published English and Spanish ATS PDFs in `public/` from the React CV components. The script renders locally without a running Next.js server and checks that each PDF fits one A4 page before replacing files. It requires the Playwright Chromium installation (`npx playwright-core install chromium`), or `CV_CHROMIUM_PATH` pointing to a compatible installed browser.

- English: `Flavio-Manyari-CV-ATS.pdf`
- Spanish: `Flavio-Manyari-CV-ATS-ES.pdf`
- `--editorial` also generates the optional two-column layouts for local review.
- `--png <directory>` writes review images outside the public asset directory.

## Project media

`scripts/assets.mjs`, `scripts/assets.config.mjs` and `scripts/plate.py` provide the capture and plate pipeline. Run `npm run assets` for supported commands. Requires Playwright Chromium, ffmpeg and Python dependencies from `scripts/requirements.txt`.

`public/plates/` contains monochrome project images. `public/previews/` and `public/previews/phone/` contain desktop and mobile recordings and posters. Device artwork attribution is in `public/devices/CREDITS.txt`.

Local labs, capture review sheets, private notes and credentials do not belong in the public repository. Keep the font files in `src/app/_fonts/`: the social image generator uses them.

## Deployment

Vercel deploys `main` to `manyari.dev`. Review locally before publishing.
