# datamint-frontend

Web app for **DataMint**: discover and license tokenized datasets. Built with **Next.js**, **React**, and **Tailwind CSS**.

## What’s in this repo

- Next.js 16 (App Router), TypeScript, Tailwind CSS
- Landing and datasets placeholder pages
- Ready for Stellar wallet integration and API wiring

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
