# Portfolio performance audit

## Reproduce the measurements

Use the same machine, browser and power mode for comparisons. Run `npm ci`, then `npm run check` and `npm run perf`. The latter reuses the production build and starts a temporary loopback server. Edge is the default Chromium channel. Set `BROWSER_CHANNEL=chrome` to use installed Chrome.

The benchmark opens three fresh mobile browser contexts at 390 × 844, DPR 2, with touch, 4× CPU slowdown, 100 ms latency and 1.6 Mbps download. One unthrottled 1440 × 900 desktop run follows. Browser caches start cold. The local server's image cache may already be warm. Each run samples initial loading, clicks the theme toggle and scrolls through the first 4,800 CSS pixels over 2.4 seconds. This scripted scroll is only in the test. The site uses native scrolling.

## Findings and implementation

- **Navigation** — The previous active section hook measured every section on each scroll. The header also dispatched a state update on each scroll. `hooks/useActive.ts` now checks section boundaries at a narrow viewport band. `components/layout/Header.tsx` observes a top marker and skips ordinary zoom alignment work at normal magnification. The reading indicator remains a CSS scroll timeline.
- **Motion** — `components/common/Reveal.tsx` renders markup without client state. `app/page.tsx` mounts `PageEffects.tsx` with one shared visibility observer. Counters update once per digit change. The animated SVG now runs on touch and desktop screens and switches to static art offscreen or when hidden. The measurements below predate restoration of the full mobile orbit. Reduced motion retains a static composition. Timers and observers have cleanup.
- **Rendering** — `app/globals.css` reduces touch transitions and removes backdrop filtering on the sticky header and social dock for constrained screens. `components/projects/Projects.tsx` keeps stable cards mounted through filtering and memoizes unchanged cards. `ResumeActions.tsx` extracts the reading view once.
- **JavaScript** — `components/sections/Contact.tsx` uses native form data with the same dynamically imported Zod schema and server validation. The original already deferred Zod. The new version avoids loading React Hook Form and its resolver. Motion, React Hook Form and the resolver were removed from the manifest and lockfile. No replacement runtime packages were added.
- **Assets** — `components/sections/Hero.tsx` uses responsive portrait sizes and prioritizes the orbit image identified in the mobile LCP trace. `next.config.ts` caches the two public orbit SVGs for a day. Next Image served a 9,174-byte 384px portrait in the local mobile sample. The original photograph and share banner remain unchanged. The project catalog currently uses CSS covers. The existing gallery only mounts the enlarged image on demand. The PDF preview image still loads on demand. A trial WebP at quality 100 was larger than the current PNG, so the PNG stayed. The build serves one 69,764-byte variable Geist WOFF2 with no separate weight requests.

## Production results on localhost

The baseline used the original project before performance changes. The mobile columns show medians of three runs per build. The desktop columns are single samples. Byte counts are encoded response bodies, excluding headers.

| Measurement | Mobile before | Mobile after | Desktop before | Desktop after |
|---|---:|---:|---:|---:|
| Initial JS bytes | 203,598 | 161,296 | 203,598 | 161,296 |
| Decoded JS bytes | 638,270 | 521,474 | 638,270 | 521,474 |
| Initial page bytes | 314,044 | 271,940 | 313,066 | 271,377 |
| Requests | 16 | 16 | 16 | 16 |
| First contentful paint, ms | 936 | 908 | 128 | 356 |
| Largest contentful paint, ms | 1,000 | 908 | 196 | 424 |
| Initial layout shift sum | 0 | 0 | 0 | 0 |
| Theme click event duration, ms | 144 | 88 | 32 | 48 |
| Startup long-task excess, ms | 562 | 343 | 0 | 0 |
| Main-thread task time during scroll, ms | 1,893 | 1,383 | 411 | 285 |
| Layouts during scroll | 65 | 50 | 31 | 31 |
| Frame intervals over 33.5 ms | 1 | 0 | 1 | 1 |

Initial JS fell 20.8% and median mobile scroll task time fell 26.9%. Startup remained variable. Mobile LCP ranged from 960–1,356 ms before and 856–1,496 ms after. The final desktop sample had slower paint and click timings despite lower scroll task time. These small samples cannot establish a repeatable improvement in loading speed. The mobile hero now starts at 78% opacity to avoid waiting for the entrance effect to show content.

Long-task excess sums the portion above 50 ms per observed task through the initial sampling window. Its median remains above 200 ms. It is a diagnostic, not Lighthouse TBT. Theme click duration is one Event Timing sample, not field INP. The layout shift sum covers loading only. Frame gaps use animation frame callbacks, not a count of physical display drops. Lighthouse CLI, React DevTools profiling, physical devices, Firefox and WebKit were unavailable for this run. No field data or Lighthouse score was collected.

## Verification

`tests/audit.mjs` exercises the homepage and nine project routes in both themes at widths 320, 360, 375, 390, 414, 480, 640, 768, 820, 1024, 1280, 1440, 1536 and 1920. Added landscape checks cover 640 × 320, 820 × 390 and 1024 × 768. Layout checks run across this matrix. Functional tests at selected sizes cover menu focus, keyboard navigation, active section, filters, touch scrolling, pinch zoom, reduced motion, offscreen animation, resume preview and download, API validation and simulated contact failure and success. Axe checks run per route at representative widths. External project destinations are checked against expected URLs. No live email is sent.

## Deployment

Push the reviewed project changes, including both new source and test files and the lockfile, to the Vercel-connected branch. Keep local environment files out of Git. Use the existing production domain and server-side mail settings. Verify a preview deployment before promoting it. On a real phone, test scrolling past the hero, opening the menu, filtering projects and reading the resume. Compare mobile field data after deployment if available.
