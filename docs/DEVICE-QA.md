
# Device and responsive QA

## Automated viewport coverage

The responsive-smoke GitHub Actions workflow builds the production application and checks it in Chromium at these viewport sizes:

| Profile | Viewport |
|---|---:|
| Small phone | 320 × 720 |
| Phone | 360 × 780 |
| Phone | 390 × 844 |
| Large phone | 430 × 932 |
| Tablet | 768 × 1024 |
| Small laptop | 1024 × 768 |
| Desktop | 1366 × 900 |

The smoke test visits the welcome screen, home page, first-session guide, first module, mobile navigation, and practice-exam page. It checks for horizontal overflow and uncaught browser errors. It saves screenshots and a JSON summary as the cloudbridge-responsive-smoke workflow artifact.

Run it locally with:

~~~bash
npm install --no-save --package-lock=false playwright@1.57.0
npx playwright install chromium
npm run build
npm run test:responsive
~~~

## Physical-device release checklist

Browser viewport emulation is useful, but it is not the same as testing a physical device. Before a public release, check:

- Android Chrome on a small phone and a larger phone.
- iOS Safari on an iPhone.
- A tablet in portrait and landscape.
- Desktop Chrome or Edge.
- Mobile navigation opens, closes, and remains keyboard accessible.
- Dialogs fit the screen and can be dismissed with the keyboard.
- Buttons and controls are easy to tap.
- Text remains readable at the device's default font scale and at 200% zoom.
- No screen requires horizontal scrolling.
- Reduced-motion preferences are respected.
- Progress remains after refresh and backup export/import works.
- The site remains usable on a constrained connection after its initial load.

Do not report physical-device validation unless these checks have actually been completed.

## Access across devices is not progress synchronization

The same deployed CloudBridge URL can be opened on a phone, tablet, laptop, or desktop. However, the current application stores progress in the browser's local storage. A phone and a laptop therefore have separate progress records.

To move progress, export a backup from the original browser and import it on the other device. Cloud synchronization would require a separate backend, account model, consent flow, security review, and data-retention policy. It is not silently added to this static application.
