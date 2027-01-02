# SN Pest Control website

Site for SN Pest Control (SilverNest), an exterminator in LaSalle, Montreal. It is live at https://www.silvernestpestcontrol.com.

French pages are at the root and English pages are under `/en/`. Spanish (`/es/`), Arabic (`/ar/`) and Simplified Chinese (`/zh/`) have eight pages each, and link to the English site for the rest. Next.js exports the whole site as static files. Every push to `main` is tested, built and published to Cloudflare by `.github/workflows/publish.yml`. Redirects are in `public/_redirects` and headers in `public/_headers`.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Installs the dependencies |
| `npm run dev` | Starts a local copy at http://localhost:3000 |
| `npm test` | Checks the calculator, the insect finder, the search, the downloadable figures, the copy rules and the types |
| `npm run build` | Builds the site into `out/`, then checks every page |
| `node scripts/make-share-images.ts` | Draws the missing share images of the pest pages. Add `--all` to redraw them |
| `npm run indexnow` | Tells Bing and other search engines that the pages changed. Run it after a deployment |

Tests and checks need Node.js 24, because Node runs the TypeScript files directly.

## Where things are

| Folder | Contents |
| --- | --- |
| `app/` | Routes only. `(fr)` holds the French pages, `en` the English ones and `[locale]` the three added languages |
| `views/` | One file per kind of page |
| `components/` | Parts shared by the pages |
| `content/` | All the text. The three added languages are in `content/translations` |
| `lib/` | Prices, links, metadata and structured data |
| `constants/contact.ts` | Phone number, address, hours and Google rating |
| `scripts/` | The checks that `npm test` and `npm run build` run, plus the scripts for share images and IndexNow |

## Common edits

- Hours, Google review count or social accounts: `constants/contact.ts`. For the hours and the review count, also change the matching text in `content/ui.ts` and `content/pages`.
- Phone number: `constants/contact.ts`, plus every text that spells it out. `git grep -l 582-4400 content` lists those files.
- Prices: `lib/quote.ts`, with one list for homes and one for businesses. Only the two calculators show them, as an estimate. Every other page says that the price depends on the work needed, and `npm test` fails if a text gives a starting price.
- Text of a pest, area, guide or business page: the file with its name in `content/pests`, `content/areas`, `content/guides` or `content/business`. Change `updated` when the facts change.
- Figures in a guide with a `dataset` field: change `public/data/<guide>.csv` too. `npm test` compares it with the charts.
- New pest, area, guide or business page: add its web address to `content/slugs.ts`, create the content file, and add it to the `index.ts` beside it. A pest or guide also needs a place in the groups in `content/names.ts`. A pest also needs its line in `content/traits.ts`, which the page that identifies an insect filters on. TypeScript or the build lists anything that is missing.
- Text in Spanish, Arabic or Chinese: `content/translations`. When a fact or a price rule changes on the English page, change it there too.
- Drawing of the exterminator: `public/images/exterminator.svg`. The logo is inside the file.
- Photo of a pest: `public/images/pests/<name>.webp` at 1200 by 800, plus the same photo ending in `-800`, `-480` and `-112` (112 by 112). Credit it in `content/photos.ts`, then run the share image command.
- English and French versions of an official page: `content/sources.ts`. The site then links the right one in each language.

## What the checks catch

`npm test` fails if any text breaks the writing rules in `scripts/copyRules.ts`: long dashes, emojis, filler words, claims a pest control company cannot make in Quebec, French spacing, a starting price outside the calculator, or a section that exists in only one language.

`npm run build` fails if a page has a broken link, a missing image, a duplicate title, a wrong language link, a source listed twice, an official page in the other language when `content/sources.ts` has the right one, or a page its index does not list. It also fails if two area pages share too much text.
