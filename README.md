# datamint-frontend

Web app for **DataMint**: discover and license tokenized datasets. Built with **Next.js**, **React**, and **Tailwind CSS**.

## What’s in this repo

- Next.js 16 (App Router), TypeScript, Tailwind CSS
- Dataset marketplace with client-side search and category filtering
- Statically generated dataset detail pages (`/datasets/[id]`) with a not-found fallback
- Reviews and ratings on every dataset: an average-rating badge in the marketplace grid, plus a rating summary with per-star distribution and a sortable review list on each detail page
- Reusable UI components (`Badge`, `CategoryBadge`, `DatasetCard`, `DatasetGrid`, `SearchBar`, `CategoryFilter`, `RatingStars`, `ReviewCard`, `ReviewList`, `RatingSummaryCard`, `AverageRatingBadge`, ...) and a typed catalog in `src/lib`
- Ready for Stellar wallet integration and API wiring

## Project structure

| Path | Purpose |
|------|---------|
| `src/lib/types.ts` | Domain types (`Dataset`, `DatasetCategory`, `Review`, `RatingSummary`) |
| `src/lib/datasets.ts` | Static dataset catalog (placeholder for the on-chain indexer) |
| `src/lib/queries.ts` | Search, filtering and selection helpers |
| `src/lib/reviews.ts` | Static review catalog plus rating queries (`getReviewsForDataset`, `ratingSummaryForDataset`, `sortReviews`) |
| `src/lib/format.ts` | Display formatters (price, bytes, rows, dates, ratings) |
| `src/components/` | Presentational and interactive UI components |
| `src/app/datasets/` | Marketplace and `[id]` detail routes |

## Reviews and ratings

Each dataset carries a small set of seeded reviews in `src/lib/reviews.ts`, in the same
static-catalog style as `src/lib/datasets.ts`. `AverageRatingBadge` surfaces the average
rating on `DatasetCard` in the marketplace grid. The dataset detail page adds a
`RatingSummaryCard` (average rating, review count and a per-star distribution) and a
`ReviewList` that supports sorting by newest, highest and lowest rated, with an empty
state for datasets that have no reviews yet.

## Prerequisites

- **Node.js** 18+ (LTS 20 recommended)
- **npm** (or yarn/pnpm)

## Setup

1. Clone the repo and enter the directory:
   ```bash
   git clone <repo-url> && cd datamint-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build and test:
   ```bash
   npm run build
   npm test
   ```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server (e.g. http://localhost:3000) |
| `npm run build` | Production build |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run lint (CI also runs build) |

## Contributing

1. Fork the repo and create a branch from `main`.
2. Install deps, then:
   - `npm run build`
   - `npm test`
3. Open a pull request. CI runs on `main` and on PRs to `main` (install, build, test).

## License

MIT
