# CloudBridge

**Learn cloud computing. Practise real-world scenarios. Prepare for Azure Fundamentals.**

CloudBridge is an independent, browser-based learning platform that helps learners understand cloud computing and prepare for the Microsoft Azure Fundamentals (AZ-900) certification.

- **Try CloudBridge:** https://cloudbridge-az900.netlify.app/
- **Source code:** https://github.com/morrissey-dev/CloudBridge
- **Official AZ-900 study guide:** https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900

CloudBridge is not affiliated with, endorsed by, or an official product of Microsoft. The project is released under the [MIT License](LICENSE).

## Why CloudBridge?

Preparing for a cloud certification can involve moving between documentation, notes, practice questions, flashcards, and separate progress trackers. CloudBridge brings these activities together so learners can study a concept, practise applying it, review misunderstandings, and keep track of their learning in one place.

## The learning experience

1. **Learn** — explore structured lessons covering Azure Fundamentals.
2. **Practise** — answer knowledge-check and scenario-based questions.
3. **Apply** — work through guided, simulated Azure labs and case-based activities.
4. **Review** — revisit flashcards, explanations, and areas that need more attention.
5. **Track** — use learning insights and a study planner to organise revision.

### Main capabilities

| Area | What it provides |
|---|---|
| Curriculum | Structured lessons organised around Azure Fundamentals concepts and examination domains. |
| Learning objectives | 63 objectives from supplied study material mapped to lessons. |
| Scenario practice | 77 scenario-based questions for applying concepts. |
| Practice exams | Five practice exams, each containing 45 questions. |
| Revision | Flashcards and answer explanations. |
| Practical activities | Guided Azure lab simulations and case-based learning. |
| Study support | A study planner, progress summaries, and learning insights. |
| Progress portability | Export and restore learning progress using the application's backup feature. |

## Curriculum alignment and question quality

CloudBridge uses Microsoft's published AZ-900 study guide as the reference for the official examination domains. It also preserves 63 objectives from learner-provided study material. These are separate sources: Microsoft's guide defines the examination scope, while the supplied objectives provide an additional traceability layer.

The question bank contains **264 questions**. Its current review classifications are:

| Review classification | Questions |
|---|---:|
| Flagged for independent verification against current Microsoft sources | 206 |
| Compared with supplied notes only; Microsoft verification still pending | 18 |
| Not yet classified | 40 |
| Independently verified against current Microsoft Learn documentation | 0 |

No question is currently represented as independently verified against current Microsoft Learn documentation. Automated checks can identify structural problems, but they cannot establish that an Azure fact is current or that an answer is factually correct. Independent human review remains necessary.

See the [AZ-900 skills alignment](docs/AZ-900-SKILLS-ALIGNMENT.md) and [question-verification roadmap](docs/QUESTION-VERIFICATION-ROADMAP.md) for the curriculum crosswalk and review process.

## Data, privacy, and limitations

- No learner account is required.
- Learning progress is stored in the browser's local storage and is not automatically synchronized between devices.
- Use the backup and restore feature to move progress between browsers.
- Guided labs are simulations. They do not connect to an Azure subscription or create billable Azure resources.
- No AI model runs inside the application, and learner answers are not sent to an AI service for runtime evaluation.
- The initial application load requires an internet connection. CloudBridge is not currently an offline-first application.

## AI transparency

AI tools assisted parts of the development process, including problem analysis, code drafting, test ideas, curriculum mapping, and documentation. AI-generated suggestions were treated as drafts requiring human review and source verification.

CloudBridge is **not an AI-powered learning application**. No AI model runs inside the deployed platform. Read the [AI transparency statement](docs/AI-TRANSPARENCY.md).

## Responsive testing

The responsive GitHub Actions workflow checks the production build in Chromium at phone, tablet, and desktop viewport sizes. It checks selected screens for horizontal overflow and uncaught browser errors and uploads screenshots as workflow artifacts.

These are automated browser viewport checks, not physical-device tests. Physical Android and iOS validation remains separate. See [Device and responsive QA](docs/DEVICE-QA.md) and [Application screenshots](docs/SCREENSHOTS.md).

## Run CloudBridge locally

### Requirements

- Node.js 22.12 or later.
- npm.

### Install and start

```bash
git clone https://github.com/morrissey-dev/CloudBridge.git
cd CloudBridge
npm ci
npm run dev
```

Vite prints a local development URL in the terminal. Open that address in your browser.

### Available commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server. |
| `npm run typecheck` | Run the TypeScript type check. |
| `npm test` | Run the automated test suite. |
| `npm run build` | Create the production build. |
| `npm run preview` | Preview the production build locally. |
| `npm run review:export` | Regenerate the question-review queue. |
| `npm run test:responsive` | Run the responsive Chromium smoke checks. |

Run the core checks before submitting a change:

```bash
npm run typecheck
npm test
npm run build
```

For local responsive browser checks, install Playwright and Chromium:

```bash
npm install --no-save --package-lock=false playwright@1.57.0
npx playwright install chromium
npm run build
npm run test:responsive
```

## Project documentation

| Document | Purpose |
|---|---|
| [AI transparency](docs/AI-TRANSPARENCY.md) | Explains how AI assisted development and the limits of that assistance. |
| [AZ-900 skills alignment](docs/AZ-900-SKILLS-ALIGNMENT.md) | Maps the curriculum to Microsoft's examination objectives. |
| [Question-verification roadmap](docs/QUESTION-VERIFICATION-ROADMAP.md) | Explains question-review status, evidence, and approval requirements. |
| [Device and responsive QA](docs/DEVICE-QA.md) | Describes automated viewport coverage and outstanding physical-device checks. |
| [Application screenshots](docs/SCREENSHOTS.md) | Explains how to access screenshots generated by the testing workflow. |

## Contributing

Contributions, issue reports, and suggestions are welcome.

1. Describe the learner problem an improvement addresses.
2. Keep curriculum changes traceable to the relevant AZ-900 skill or clearly label them as supplemental.
3. Do not mark questions as verified without the evidence and independent reviews described in the [question-verification roadmap](docs/QUESTION-VERIFICATION-ROADMAP.md).
4. Run the type check, tests, and production build before submitting code changes.

When reporting a problem, include the affected screen or question ID, steps to reproduce it, and expected behaviour. Remove personal information from screenshots.

## Project status and licence

CloudBridge is under active development. Features and learning content may change as the project is reviewed and improved.

**Licence: MIT.** The MIT License applies to the contents of this repository, including source code, documentation, and educational materials, subject to any third-party rights and notices that may apply. It permits use, modification, distribution, and commercial use, provided the copyright and licence notices are retained. See the complete [LICENSE](LICENSE) file.

---

Azure and Microsoft product names are trademarks of the Microsoft group of companies. CloudBridge is an independent educational project.
