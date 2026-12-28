# Tubig Surf Club

Website for Tubig Surf Club, a concept surf school in General Luna, Siargao. Built from a Figma landing page and extended to a full site: nine programs, nine breaks with their own pages, a tide you can move, a sample surf report, a booking flow and a journal.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, GSAP, Lenis and React Router. Every page is pre-rendered to HTML.

## Motion

- One swell passes through the hero photos from left to right on load, and a small one now and then while they are on screen
- The breaks section runs through one sample day as you scroll: a dot follows the tide line and the breaks that need other water fade a little
- A small bangka crosses the dashed line between the three steps, with the page on wide screens and with the swipe on phones
- Water laps slowly across the wordmark in the footer
- When `prefers-reduced-motion` is set, all of this is turned off and the photo strip becomes a normal swipe row

## Pages

`/` · `/programs` · `/programs/:slug` · `/breaks` · `/breaks/:slug` · `/coaches` · `/stay` · `/surf-report` · `/getting-here` · `/prices` · `/journal` · `/journal/:slug` · `/stories` · `/gift-cards` · `/book` · `/faq` · `/reef-and-safety` · `/contact` · `/privacy` · `/terms`

## Good to know

- Forms check what you type and then answer on the page. Nothing is sent or stored.
- The tide is a sample cycle from `src/lib/tide.ts`, not a forecast. The surf report is sample data.
- Dollar prices use one fixed example rate, set in `src/lib/currency.tsx`.
- Texts live in `src/data`, one file per subject. `src/data/seo.ts` lists every URL with its title and description.
- Icons come from [Nucleo](https://nucleoapp.com).
- Photos come from the Figma design and from [Lummi](https://www.lummi.ai).

## Scripts

```bash
npm install
npm run dev
npm run build
npm run optimize:images  # 640px copies and the size list for the photos
```

## License

MIT © 2026 Seeam Ahmod
