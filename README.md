
# CloudBridge

[![CloudBridge checks](https://github.com/morrissey-dev/CloudBridge/actions/workflows/cloudbridge-ci.yml/badge.svg)](https://github.com/morrissey-dev/CloudBridge/actions/workflows/cloudbridge-ci.yml)
[![Responsive smoke checks](https://github.com/morrissey-dev/CloudBridge/actions/workflows/responsive-smoke.yml/badge.svg)](https://github.com/morrissey-dev/CloudBridge/actions/workflows/responsive-smoke.yml)

**An independent, learner-centred study space for Microsoft Azure Fundamentals (AZ-900).**

- **Live application:** https://cloudbridge-az900.netlify.app/
- **Source code:** https://github.com/morrissey-dev/CloudBridge
- **Current exam scope:** [Microsoft AZ-900 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900)

CloudBridge helps learners understand Azure concepts, practise decision-making, apply knowledge through guided activities, and review their progress. It is designed as a practical study companion—not as a replacement for Microsoft Learn, an official Microsoft exam simulator, or a guarantee of certification success.

## Why CloudBridge exists

AZ-900 learners need more than a collection of definitions. They need a clear path from understanding a concept to recognizing it in a scenario, choosing between services, and identifying what to review next.

CloudBridge brings that journey together:

1. **Learn** through plain-language explanations, examples, and mapped learning objectives.
2. **Practise** through knowledge checks, scenario questions, and five structured practice exams.
3. **Apply** through case studies and simulated Azure activities.
4. **Review** explanations, missed answers, and the lessons connected to them.
5. **Track** lesson completion, study activity, confidence, and practice history.

The product follows the AI Safari principles documented in [AI Safari principles in CloudBridge](docs/AI-SAFARI-PRINCIPLES.md): begin with the learner's problem, design for real constraints, protect learner dignity and data, and prefer useful outcomes over feature count.

## What is included

| Learning resource | Current scope |
|---|---|
| Curriculum | Four learning modules and 105 lessons |
| Source learning objectives | 63 objectives mapped to stable lesson identities |
| Scenario practice | 77 scenario questions across the AZ-900 domains |
| Practice exams | Five fixed exams, 45 questions each, with non-overlapping question pools |
| Flashcards | Objective-aligned revision cards |
| Case studies | Four guided case studies |
| Guided labs | Two simulated activities; they do not deploy resources to an Azure subscription |
| Study support | Study planning, progress insights, revision recommendations, and progress backup/restore |

Each practice exam contains 13 cloud-concepts questions, 18 architecture-and-services questions, and 14 management-and-governance questions. That is approximately 28.9%, 40.0%, and 31.1% respectively, within the current Microsoft AZ-900 domain weighting bands.

The 63 source learning objectives are retained as a separate learner-material crosswalk. They are not presented as a Microsoft-authored objective list. See [AZ-900 skills alignment](docs/AZ-900-SKILLS-ALIGNMENT.md) for the current official scope and the relationship between the two.

## Question quality and verification

CloudBridge contains 264 authored exam-practice questions. The current review register records:

| Review classification | Questions |
|---|---:|
| Explicitly flagged for verification | 206 |
| Compared with supplied notes only | 18 |
| Unclassified | 40 |
| Independently verified against current Microsoft documentation | 0 |

The **224-question explicit verification queue** consists of the 206 flagged questions and 18 questions compared with supplied notes only. Those 18 are not Microsoft-verified. The additional 40 unclassified questions also require triage. At present, none of the 264 questions is independently certified against current Microsoft Learn documentation.

CloudBridge labels this status in the application rather than implying that structural tests establish factual accuracy. The review process, batch plan, and release gate are documented in the [question-verification roadmap](docs/QUESTION-VERIFICATION-ROADMAP.md).

## Curriculum alignment

The curriculum is checked against Microsoft's AZ-900 study guide effective **20 July 2026**. Two gaps identified in the earlier curriculum review are now addressed explicitly:

- Serverless computing.
- Azure Virtual Desktop.

The Azure Virtual Desktop lesson refers to the current Azure Resource Manager-based service, not Azure Virtual Desktop (classic), which Microsoft retired on 30 September 2026. Supplemental material—such as deeper AI, IoT, and security topics—is labelled as enrichment where it goes beyond the current exam outline.

See [AZ-900 skills alignment](docs/AZ-900-SKILLS-ALIGNMENT.md) for the coverage map and Microsoft Learn references.

## Engineering overview

CloudBridge is a client-side React application built with TypeScript and Vite.

- **UI:** React 19, TypeScript, and responsive CSS.
- **Build:** Vite 8.
- **Progress:** browser-local storage with export/import backup support.
- **Lesson identity:** permanent lesson IDs; the historical V1 index crosswalk migrates existing numeric progress without changing the storage key.
- **Quality checks:** Node's built-in test runner, TypeScript type checking, production builds, and responsive Chromium smoke checks.
- **Deployment model:** static web application; no application server or Azure subscription is required to use the learning resources.

### Data and privacy

CloudBridge does not require an account. Learning progress is stored in the browser's local storage. It is therefore specific to that browser profile and device; it is **not automatically synchronized** between a phone, tablet, and computer. Use the built-in backup/export and restore/import capability when moving progress.

The guided labs are simulations. They do not connect to an Azure subscription, request Azure credentials, or create billable resources. No AI model runs inside the product, and no AI service is called to process learner answers. AI assistance is documented as a development and review aid—not as a runtime feature.

CloudBridge is not yet an offline-first application. The initial site load requires an internet connection; after loading, core learning interactions and progress updates are handled locally in the browser. Offline availability after closing or refreshing the page is not guaranteed.

## Responsive access

The deployed application can be opened from a modern phone, tablet, laptop, or desktop browser using the same public URL. The responsive smoke workflow checks 320, 360, 390, and 430-pixel phone viewports, a 768-pixel tablet viewport, and 1024/1366-pixel desktop viewports. It checks the welcome page, home screen, first-session path, module view, navigation, and practice-exam screen for horizontal overflow and browser errors.

The workflow uploads screenshots and a machine-readable report as a downloadable artifact. These are browser viewport checks; they do not replace final testing on physical Android and iOS devices. See [device QA](docs/DEVICE-QA.md) and [screenshots](docs/SCREENSHOTS.md).

### Current application screenshots

The following captures are from the production build tested by the responsive CI workflow. They show the same first-session experience at phone and desktop widths.

![CloudBridge home and first-session guide at 390px phone width](docs/screenshots/390px-phone-home.png)

![CloudBridge home and first-session guide at 1366px desktop width](docs/screenshots/1366px-desktop-home.png)

## AI Safari and AI-assisted development

AI Safari is a design and problem-solving methodology for this project—not an AI feature inside CloudBridge. Its user-centred problem framing, constraints-aware design, 4D AI fluency, and ETHOS ethical guardrails are translated into product requirements, privacy decisions, content governance, and engineering checks.

- [AI Safari principles in CloudBridge](docs/AI-SAFARI-PRINCIPLES.md)
- [AI-assisted development and prompt patterns](docs/AI-ASSISTED-DEVELOPMENT.md)
- [Agent and contributor instructions](AGENTS.md)

The prompt examples are reusable development templates, not a claim that every historical prompt was preserved verbatim. AI-generated content remains draft material until it has been checked against authoritative sources and reviewed by people.

## Run locally

### Requirements

- Node.js 22 or later.
- npm (the lockfile is committed; use npm ci for reproducible installs).

### Setup

~~~bash
git clone https://github.com/morrissey-dev/CloudBridge.git
cd CloudBridge
npm ci
npm run dev
~~~

### Quality checks

~~~bash
npm run typecheck
npm test
npm run build
npm run preview
~~~

To export the question-review queue:

~~~bash
npm run review:export
~~~

To run the responsive Chromium checks locally, install the browser test dependency without saving it to the project manifest, then build and test:

~~~bash
npm install --no-save --package-lock=false playwright@1.57.0
npx playwright install chromium
npm run build
npm run test:responsive
~~~

The standard CI workflow runs tests, type checking, and the production build. The responsive workflow separately runs viewport checks and uploads screenshots and results.

## Project documentation

- [AZ-900 skills alignment](docs/AZ-900-SKILLS-ALIGNMENT.md)
- [Question-verification roadmap](docs/QUESTION-VERIFICATION-ROADMAP.md)
- [AI Safari principles](docs/AI-SAFARI-PRINCIPLES.md)
- [AI-assisted development](docs/AI-ASSISTED-DEVELOPMENT.md)
- [Device QA and cross-device behaviour](docs/DEVICE-QA.md)
- [Performance budget](docs/PERFORMANCE.md)
- [Presentation update brief](docs/PRESENTATION-UPDATE-BRIEF.md)
- [Current release notes](docs/V2.0-RELEASE-NOTES.md)
- [Historical release notes](docs/)

## Scope and affiliation

CloudBridge is an independent learning project. It is not affiliated with, endorsed by, or an official product of Microsoft. Microsoft, Azure, Azure Fundamentals, and AZ-900 are trademarks of Microsoft. Always use the current Microsoft Learn study guide as the authority for exam scope and service details.
