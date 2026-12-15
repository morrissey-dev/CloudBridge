
# Performance budget

## Baseline

The production build shared for the V1.9 baseline reported:

| Asset | Minified size | Gzipped size |
|---|---:|---:|
| JavaScript entry bundle | 555.33 kB | 158.04 kB |
| CSS | 65.32 kB | 12.99 kB |
| HTML | 0.90 kB | 0.43 kB |

The JavaScript bundle is relatively large in raw form because the app includes its curriculum, practice-question bank, scenario content, and learning workflows. The 158.04 kB compressed JavaScript baseline is the more useful transfer-size reference, but it is not a guarantee of load time on every network or device.

## Budget and response

Vite's chunkSizeWarningLimit is set to 600 kB for the current entry bundle. This is an explicit warning budget, not a claim that the bundle has been split or that the application is fast on every device.

Revisit code splitting when the bundle approaches or exceeds the budget. Prioritise lazy loading large practice and review experiences, avoid unnecessary runtime dependencies, and measure compressed transfer size before adding media or large assets.

## Low-bandwidth decisions

- Keep lessons primarily text-based.
- Avoid autoplay video and large decorative images.
- Keep the initial app free of runtime AI calls and Azure service calls.
- Use simulated labs so learners do not need to provision paid cloud resources.
- Retain system-font fallbacks and responsive layouts.
- Treat the first page load as requiring connectivity; do not claim offline-first support without a service worker and offline tests.
