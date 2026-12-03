# DSA Tracker

A full-stack DSA practice tracker based on the supplied `DSA Tracker.html`. It includes 21 data structures, 179 patterns and a MongoDB-seeded catalogue of 1,719 problem entries, including 500 newly added unique problem titles. The catalog covers interview patterns such as fast/slow pointers, BFS/DFS, monotonic stacks and queues, recursion/backtracking, dynamic programming, top-K/Kth selection, union-find, topological ordering, shortest paths, tries and binary search on answer. Additional patterns include sweep line, divide and conquer, meet in the middle, reservoir sampling and a dedicated Skip List structure. Every problem includes a locally authored description and illustrative sample input/output in the tracker and `doc1.md`; no practice navigation is required. Each problem's saved progress status can be set to **Not started**, **Solved independently**, **Used a hint**, or **Viewed solution**. Historical company tags cover 736 catalog problems across 129 companies. Progress status is stored in MongoDB.

## Requirements

- Node.js 20 or newer
- MongoDB 7 or newer, running locally or available through a MongoDB connection string

## Run locally

1. Install dependencies:

   ```powershell
   npm install
   ```

2. Start MongoDB. With Docker Compose installed:

   ```powershell
   docker compose up -d
   ```

   Otherwise, install/start MongoDB locally or set `MONGODB_URI` in `.env` to your MongoDB connection string.

3. Start the React client and Express API:

   ```powershell
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173). The API runs on port 5000 and synchronizes the catalog on startup without resetting saved progress.

## Useful commands

| Command | Description |
| --- | --- |
| `npm run build` | Build the production React client |
| `npm start` | Start the API and serve the production client |
| `npm run seed` | Insert/update catalogue entries without resetting solved progress |
| `npm run build:catalog` | Rebuild the catalogue from the supplied HTML, curated additions and imported company tags |
| `npm run build:doc` | Rebuild the catalogue and regenerate `doc1.md` with current problem guides |
| `npm run build:company-logos` | Generate local company logo and monogram SVG assets |
| `npm run import:company-tags -- "C:\path\to\companies"` | Import tags from a locally extracted, pinned company CSV snapshot |

The root `.env` configures the local MongoDB URI and API port. `.env.example` documents the same variables; credentials and environment files are excluded by `.gitignore`.

Difficulty labels are shown in full after each problem name: Easy, Medium and Hard. Pattern badges (Must, Should and Advanced) are a separate study-priority guide.

The dashboard counts self-solved problems toward solved progress; hint-used and solution-viewed totals are tracked separately. Existing completed checkmarks are retained as **Solved independently**.

## Company interview tags

Company tags are matched by normalized problem title to a historical company-wise dataset describing reports as of **May 2022**. Attribution and licensing notes are documented locally in `server/data/THIRD-PARTY-NOTICES.md`. The source repository's declared MIT license does not independently establish rights to underlying third-party data. Tags are historical reports—not a guarantee that a company still asks a question in interviews. Company names and report counts are displayed locally; the tracker does not link out to source CSVs.

The imported catalog retains company names and source report counts only for questions that matched the app catalog. To rebuild the company tags, download and extract the dataset at its pinned snapshot, then run:

```powershell
npm run import:company-tags -- "C:\path\to\leetcode-company-wise-problems-2022\companies"
npm run build:catalog
npm run seed
```

`npm run seed` updates company tags in MongoDB without resetting completion progress.

Each problem has a **Companies** button; company names are shown locally and do not link to external sources. Company logos are served from local assets in `client/public/assets/companies`; companies without a matching brand icon use their existing local image assets. To regenerate the logo manifest and SVGs after importing another company list, run `npm run build:company-logos`. See the local third-party notices file for logo attribution and licenses. Company names and trademarks remain the property of their respective owners.
