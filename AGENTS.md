
# CloudBridge engineering guide

This file is the source of truth for human contributors and coding agents. Read it before changing the application. The product principles in [docs/AI-SAFARI-PRINCIPLES.md](docs/AI-SAFARI-PRINCIPLES.md) and the content controls in [docs/QUESTION-VERIFICATION-ROADMAP.md](docs/QUESTION-VERIFICATION-ROADMAP.md) are mandatory project guidance.

## Product mission

CloudBridge is an independent, learner-centred AZ-900 study companion. Solve learner problems before proposing features. The product must remain practical, accessible on low-cost mobile devices, privacy-respecting, and honest about what has and has not been verified.

## Preflight and change safety

1. Inspect **git status --short --branch** and the current diff before editing.
2. Preserve uncommitted user work and intentional deletions. Never use **git reset --hard**, **git clean -fd**, or destructive checkout commands to make a workspace appear clean.
3. Work on a focused feature branch. Do not commit directly to **main**.
4. Inspect relevant source, tests, and documentation before changing behaviour.
5. Keep commits focused and explain the user-facing or engineering outcome.
6. Do not modify Figma toolchain configuration unless the task requires it.

## AI Safari design requirements

- **African-centred and contextual:** use realistic contexts and examples that reflect learners' environments without tokenism or stereotypes.
- **User-centred:** begin with the learner's task, barrier, and desired outcome—not a feature list.
- **Practical:** connect explanations to scenarios, applied practice, feedback, and a useful next step.
- **Dignity and privacy:** collect the minimum data, avoid unnecessary accounts and tracking, and never store credentials.
- **Constraints-aware:** design for phones, low bandwidth, shared devices, and limited access to paid cloud resources.
- **Human accountability:** AI can assist with drafting and analysis; people remain responsible for source verification, content approval, and release decisions.

## Curriculum and question governance

- Use the current [Microsoft AZ-900 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900) as the authority for exam scope.
- Keep learner-provided objectives distinct from Microsoft's official skills outline.
- Label enrichment material where it goes beyond the exam scope.
- Never mark a question verified because it passes structural tests or because an AI model says it is correct.
- A question is not independently verified until its official Microsoft Learn source, review date, primary reviewer, and independent second reviewer are recorded.
- Keep the current review status visible. See the question-verification roadmap.

## Stable learner progress

- Every curriculum lesson must have a permanent, unique az900-... ID.
- Do not use a lesson title or array position as its permanent identity.
- Preserve the V1 lesson-ID crosswalk as a historical mapping. Never regenerate it from a changed curriculum order.
- Stable IDs are authoritative. Numeric lesson indexes are compatibility fields derived from IDs.
- Any change to saved progress must include tests for legacy migration, repeated normalization, unknown values, and backup/restore compatibility.
- Do not change the browser storage key without an explicit versioned migration.

## Privacy and security

- Do not introduce authentication, a backend, analytics, third-party tracking, or an AI runtime unless the user explicitly approves the need and the data flow.
- Never request or commit Azure credentials, tokens, passwords, private keys, or personal learner records.
- Keep guided labs simulated unless a separately approved Azure integration is designed with cost and safety controls.
- Keep storage failures visible and actionable; do not silently overwrite learner data.

## Responsive and accessible UI

- Support phone, tablet, and desktop layouts.
- Avoid horizontal scrolling at 320px and above.
- Maintain keyboard navigation, visible focus, semantic headings, accessible names, and reduced-motion support.
- Keep touch targets comfortably usable on mobile.
- Update the responsive smoke checks when changing navigation or major views.
- Do not claim physical-device verification from viewport emulation alone.

## Engineering workflow

Use the committed lockfile and run:

~~~bash
npm ci
npm run typecheck
npm test
npm run build
~~~

For browser viewport validation:

~~~bash
npm install --no-save --package-lock=false playwright@1.57.0
npx playwright install chromium
npm run test:responsive
~~~

Use **npm run review:export** when changing the question-review ledger. Do not manually mark questions approved without the evidence required by the review roadmap.

## Code conventions

- Follow the existing TypeScript and React patterns.
- Keep pure domain logic in small, testable modules.
- Use stable IDs as React keys when available.
- Keep dependencies minimal and justify additions.
- Avoid unrelated refactors and generated files.
- Update the README and the relevant documentation when product behaviour or limitations change.
