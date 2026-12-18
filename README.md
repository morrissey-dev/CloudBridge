# CloudBridge

**A practical, interactive learning platform for Microsoft Azure Fundamentals (AZ-900).**

CloudBridge brings structured learning, exam-style practice, revision activities, simulated labs, and progress tracking into one browser-based experience.

- **Try the application:** https://cloudbridge-az900.netlify.app/
- **Source code:** https://github.com/morrissey-dev/CloudBridge
- **Microsoft's AZ-900 study guide:** https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900

> CloudBridge is an independent learning project. It is not affiliated with, endorsed by, or an official product of Microsoft.

## Why CloudBridge exists

Preparing for a cloud certification can involve moving between documentation, notes, practice questions, flashcards, and separate progress trackers. CloudBridge brings these activities together so learners can study a concept, practise applying it, review misunderstandings, and keep track of their learning in one place.

The project is guided by a simple principle: **make cloud concepts easier to understand and apply, while being honest about what the learning material has—and has not—been verified to establish.**

## The learning experience

CloudBridge is organised around a connected learning journey:

1. **Learn** — work through structured AZ-900 lessons and explanations.
2. **Practise** — answer knowledge-check and scenario-based questions.
3. **Apply** — use guided, simulated Azure labs and case-based activities.
4. **Review** — revisit flashcards, explanations, and areas that need more attention.
5. **Track** — use learning insights and a study planner to organise revision and monitor progress.

### Main capabilities

| Area | What it provides |
|---|---|
| Curriculum | Structured lessons organised around Azure Fundamentals concepts and the AZ-900 domains. |
| Learning objectives | 63 objectives supplied in the original learning material, mapped to lessons for traceability. |
| Scenario practice | 77 scenario-based questions designed to help learners apply concepts. |
| Practice exams | Five practice exams, each containing 45 questions. |
| Revision | Flashcards and answer explanations to support recall and review. |
| Practical activities | Guided Azure lab simulations and case-based learning activities. |
| Study support | A study planner, progress summaries, and learning insights. |
| Progress portability | Export and restore learning progress using the application's backup feature. |

Feature availability and content may evolve as the project is improved. The practice exams are learning tools; they are not a guarantee of certification success or a prediction of an official exam result.

## Curriculum alignment and question quality

CloudBridge uses Microsoft's published AZ-900 study guide as the reference for the official examination domains. The curriculum also preserves the 63 objectives from the learner-provided study material. These are related but distinct sources: the Microsoft guide defines the current exam scope, while the supplied objectives provide an additional traceability layer.

The question bank contains **264 questions**. Its review status is deliberately reported transparently:

| Review classification | Questions |
|---|---:|
| Flagged for independent verification against current Microsoft sources | 206 |
| Compared with supplied notes only; Microsoft verification still pending | 18 |
| Not yet classified | 40 |
| Independently verified against current Microsoft Learn documentation | 0 |

The 224-question verification queue consists of the 206 questions flagged for verification plus the 18 compared with supplied notes only. The remaining 40 questions still require triage. **No question is currently represented as independently verified against current Microsoft Learn documentation.**

Automated checks can identify structural issues—such as missing explanations, invalid answer keys, duplicate IDs, or incomplete metadata—but they cannot establish that an Azure fact is current or that an answer is factually correct. Independent human review against authoritative Microsoft sources remains necessary.

See the [AZ-900 skills alignment](docs/AZ-900-SKILLS-ALIGNMENT.md) and [question-verification roadmap](docs/QUESTION-VERIFICATION-ROADMAP.md) for the detailed crosswalk, review process, and release criteria.

## Screenshots and visual QA

The repository documents how browser screenshots are captured and reviewed. The responsive GitHub Actions workflow uploads screenshots and a machine-readable report as an artifact; download these from a workflow run rather than relying on image files that are not currently committed to the repository.

See [Application screenshots](docs/SCREENSHOTS.md) and [Device and responsive QA](docs/DEVICE-QA.md) for capture details, viewport coverage, and the distinction between browser emulation and physical-device testing.

## Technology and architecture

The application is a client-side web application built with:

- **React 19** for the user interface.
- **TypeScript** for typed application code.
- **Vite 8** for development and production builds.
- **Browser local storage** for learner progress.
- **Node.js test runner** for automated tests.
- **GitHub Actions** for continuous integration and responsive browser checks.

CloudBridge is delivered as a static web application. Learners do not need an Azure subscription to use the learning content or simulated labs.

## Data, privacy, and limitations

- **No learner account is required.**
- Learning progress is stored in the browser's local storage. It belongs to that browser profile and device.
- Progress is **not automatically synchronized** between devices. Use the backup/export and restore/import feature to move progress between browsers.
- The guided labs are simulations. They do not connect to an Azure subscription, request Azure credentials, or create billable Azure resources.
- No AI model runs inside the application, and learner answers are not sent to an AI service for runtime evaluation. AI assistance is documented as a development and review aid.
- CloudBridge is not currently an offline-first application. The initial site load requires an internet connection; offline availability after closing or refreshing the page is not guaranteed.

The project aims to make practical cloud learning more accessible, including for learners working with limited resources or connectivity. These constraints inform design decisions, but they do not mean that every part of the application is currently usable offline.

## Responsive testing

The responsive browser workflow checks the production build in Chromium at the following viewport widths:

- Phones: 320, 360, 390, and 430 pixels.
- Tablet: 768 pixels.
- Desktop: 1024 and 1366 pixels.

The workflow checks key screens for horizontal overflow and uncaught browser errors, and uploads screenshots and a machine-readable report as a GitHub Actions artifact.

These are automated browser viewport checks—not physical-device tests. Physical Android and iOS validation remains a separate release task. See [Device and responsive QA](docs/DEVICE-QA.md).

## Run CloudBridge locally

### Requirements

- Node.js 22 or later.
- npm.

### Installation

```bash
git clone https://github.com/morrissey-dev/CloudBridge.git
cd CloudBridge
npm ci
npm run dev
```

Vite will print a local development URL in the terminal.

### Available commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server. |
| `npm run typecheck` | Run the TypeScript type check. |
| `npm test` | Run the automated test suite. |
| `npm run build` | Create the production build. |
| `npm run preview` | Preview the production build locally. |
| `npm run review:export` | Export the question-review register. |
| `npm run test:responsive` | Run the responsive Chromium smoke checks. |

Run the core checks before submitting a change:

```bash
npm run typecheck
npm test
npm run build
```

To run the responsive checks locally, install the browser-test dependency and Chromium:

```bash
npm install --no-save --package-lock=false playwright@1.57.0
npx playwright install chromium
npm run build
npm run test:responsive
```

## Project documentation

| Document | Purpose |
|---|---|
| [AI Safari principles](docs/AI-SAFARI-PRINCIPLES.md) | How user-centred, constraints-aware, and responsible design principles guide the project. |
| [AI-assisted development](docs/AI-ASSISTED-DEVELOPMENT.md) | Development practices and prompt patterns for using AI assistance responsibly. |
| [AZ-900 skills alignment](docs/AZ-900-SKILLS-ALIGNMENT.md) | Mapping between the Microsoft study guide, CloudBridge curriculum, and learner-provided objectives. |
| [Question-verification roadmap](docs/QUESTION-VERIFICATION-ROADMAP.md) | Question review status, process, and evidence required for verification. |
| [Device and responsive QA](docs/DEVICE-QA.md) | Automated viewport coverage and outstanding physical-device checks. |
| [Performance notes](docs/PERFORMANCE.md) | Current performance considerations and budget. |
| [Presentation update brief](docs/PRESENTATION-UPDATE-BRIEF.md) | Fact-checked notes for presenting the project. |
| [Release notes](docs/V2.0-RELEASE-NOTES.md) | Scope and outstanding checks for the current V2.0 release candidate. |

## AI Safari and responsible development

AI Safari is a design and problem-solving approach used to guide CloudBridge. It is not an AI-powered feature in the deployed application.

Its principles shape how the project frames learner problems, accounts for real-world constraints, handles privacy, and evaluates AI-assisted work. AI-generated suggestions are treated as draft material: factual learning content still requires checking against authoritative sources and human review.

## Contributing

Contributions, issue reports, and suggestions are welcome. Before proposing a change:

1. Check the existing documentation and open issues.
2. Describe the learner problem the change is intended to solve.
3. Keep curriculum changes traceable to the relevant AZ-900 skill or clearly label them as supplemental.
4. Do not mark questions as verified without the evidence and independent reviews described in the [question-verification roadmap](docs/QUESTION-VERIFICATION-ROADMAP.md).
5. Run the type check, tests, and production build.

When opening an issue, include the affected screen or question ID, the steps to reproduce the problem, the expected behaviour, and—where useful—a screenshot with personal information removed.

## Project status and licence

CloudBridge is under active development. The V2.0 work described in this branch is a release candidate and should not be treated as deployed until the changes have been reviewed, merged, and released.

**Licence:** A repository licence has not yet been added. Until a licence is published, do not assume that the source code is available for unrestricted reuse, redistribution, or modification. Please contact the maintainer before reusing substantial parts of the project.

---

CloudBridge is an independent educational project and is not affiliated with or endorsed by Microsoft. Azure and Microsoft product names are trademarks of the Microsoft group of companies.
