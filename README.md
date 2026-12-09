# Chris Kimunya Portfolio

A Next.js portfolio for Chris Kimunya, with an interactive film hero and a searchable project collection managed with the project CMS.

## Requirements

- Node.js 20 or newer
- pnpm 12.3.4 (the version pinned by `package.json`)

## Run locally

1. Install dependencies from the project root:

   ```bash
   pnpm install
   ```

2. Start the website:

   ```bash
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000).

No environment variables are needed for local development.

## Edit portfolio projects

The project entries live in `.v0-cms/projects/`; the collection schema is in `v0-cms.config.ts`. To edit entries in the visual CMS, open a second terminal at the project root and run:

```bash
npx v0-cms start --no-open --port 3030
```

Then open [http://localhost:3030](http://localhost:3030). Keep the `projects` collection name and each entry's required `title` field intact. The portfolio reads this content on the website; restart the dev server if an edit does not appear immediately.

## Motion timing and interaction

Motion is intentionally short and eased, with consistent timing defined in `components/ui/chris-hero.tsx`:

- The hero title and poster are visible on the first render; film-card changes animate in **720 ms** with a smooth ease-in-out curve.
- After closing the film-card details, the next film advances after **720 ms**, matching the transition duration.
- Header availability rotates between the supplied availability message and **“Now Booking for 2027”** every **10 seconds**, with a short eased transition.
- Film-card auto-advance: every **6 seconds**, only while the card is visible, the page tab is active, and a fine pointer is in use; it pauses while the card is open or hovered.
- Hover feedback is brief (about **200–350 ms**) and pointer tilt follows a damped spring rather than snapping.
- The interface respects the device's reduced-motion preference by disabling or minimizing animation.

These timings are constants near the top of `components/ui/chris-hero.tsx`, so they can be tuned together without leaving the close/advance interaction out of sync.

## Other commands

```bash
pnpm build  # Create a production build
pnpm start  # Serve the production build (run pnpm build first)
```

## Project structure

- `app/` — Next.js App Router pages, layout, and global styles
- `components/ui/` — hero, project gallery, and supporting UI
- `lib/cms.ts` — CMS client setup
- `.v0-cms/projects/` — editable project content
- `public/` — images, icons, and static assets
- `v0-cms.config.ts` — CMS collection schema

The included `pnpm-lock.yaml` pins dependency versions. Use `pnpm install` after cloning or extracting the project.
