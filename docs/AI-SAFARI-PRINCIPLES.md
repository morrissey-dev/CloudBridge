
# AI Safari principles in CloudBridge

## Source and purpose

This document records how the project applies the 154-page **AI Safari** course material supplied by the project owner. AI Safari is used as a problem-solving, product-design, and responsible-AI methodology. It is not a claim that CloudBridge contains an AI-powered runtime feature.

Relevant course references:
- **Module 1 — The Savannah Adventure:** AIM (Actor–Input–Mission), MAP (Memory–Assets–Prompt/Actions), and OCEAN output verification.

- **Problem-solving frameworks, p. 1:** Root Cause Analysis, Design Thinking, Decision Matrices, and Implementation Planning.
- **Module 7 — User-Centered Problem Framing, pp. 62–66:** begin with people's lived experience, use empathetic discovery, observe real behaviour, and co-design around the actual problem.
- **Module 8 — Constraints-Aware Design, pp. 13–18:** design for low bandwidth, intermittent connectivity, shared devices, low-cost phones, and real operating conditions.
- **Module 2 — AI fluency and the 4D framework, pp. 81–83:** Delegation, Description, Discernment, and Diligence.
- **Module 3 — The Ethical Savannah, pp. 94–99:** ETHOS, TRACK, OASIS, PRIDE, and HORIZON ethical and human-oversight practices.

Page references refer to the supplied AI Safari course document. They are included so the methodology is traceable rather than used as a decorative label.

## Frameworks carried into the project

The supplied course describes a connected framework set. CloudBridge uses the parts relevant to learning design, AI-assisted development, content quality, privacy, and human accountability.

| Framework | Meaning in the AI Safari material | CloudBridge application |
|---|---|---|
| **AIM** | Actor, Input, Mission | Define the learner or reviewer role, the authoritative materials and constraints, and the concrete outcome before asking AI to draft or analyse. |
| **MAP** | Memory, Assets, Prompt/Actions | Give AI only the relevant conversation context, actual project files and sources, and a bounded instruction. Do not treat model memory as a source of truth. |
| **OCEAN** | Original, Concrete, Evident, Assertive, Narrative | Review AI-assisted drafts for useful originality, concrete examples, evidence, clear positions, and coherent explanation. Evidence and source checks remain mandatory; confident wording is not proof. |
| **4D** | Delegation, Description, Discernment, Diligence | Delegate bounded tasks, describe context and acceptance criteria, evaluate outputs, and verify before using them. |
| **ETHOS** | Empathy, Transparency, Human Impact, Ownership, Sovereignty | Test whether a design respects learner dignity, communicates limitations, has accountable owners, and protects user agency. |
| **TRACK** | Training Data, Representation, Amplification, Counterfactuals, Kill Switch | Review examples and questions for biased assumptions, missing representation, harmful amplification, counterfactual failures, and the ability to stop or withdraw unsafe behaviour. |
| **OASIS** | Opt-in, Anonymization, Sovereignty, Intentional Retention, Security | Minimise collection, make consent explicit where data is collected, limit retention, protect access, and keep learners in control of their records. |
| **PRIDE** | Pause Points, Review Cadence, Interpretability, Disagreement Rights, Elders Council | Put human review at meaningful decision points, make decisions explainable, preserve the ability to challenge outputs, and involve accountable subject-matter and community reviewers. |
| **HORIZON** | Historical Harm, Opportunity Cost, Ripple Effects, Intergenerational, Zero-Sum, Open Futures, Non-Human | Consider long-term effects of product decisions: exclusion, data lock-in, learner dependency, access inequalities, and consequences beyond the immediate feature. |

The course's African-context examples include M-Pesa interoperability, matooke harvest cycles, Dagbamba naming conventions, SACCO financing, and data-sovereignty concerns. These are examples of contextual design—not a checklist to insert mechanically into every screen. Use the context that genuinely fits the learner and task.

## How the principles shape CloudBridge

| AI Safari principle | Product and engineering interpretation | Evidence in CloudBridge |
|---|---|---|
| African-centred context | Examples should reflect real learning and work contexts across African communities, institutions, SMEs, and public services. Contextualisation must be meaningful, not tokenistic. | Practical examples and scenarios; review of assumptions about device access, connectivity, and cloud costs. |
| User-centred problem framing | Start with what an AZ-900 learner is trying to understand, where they get stuck, and what would help them take the next step. | Plain-language lessons, the first-session guide, objective mapping, and revision recommendations. |
| Practical learning | Connect knowing a concept to using it in a situation and explaining why an option fits. | Scenario practice, knowledge checks, four case studies, two simulated labs, answer explanations, and revision tools. |
| Constraints-aware design | Treat mobile access, limited bandwidth, shared devices, and limited budgets as design inputs. | Responsive layouts, a static client-side application, compact content, browser-local progress, and simulated labs that do not create Azure charges. |
| Dignity and privacy | Avoid collecting information that is not required. Make data handling and limitations understandable. | No account requirement, browser-local progress, export/import backups, no Azure credentials, and no analytics identifier configured. |
| Ethical AI use | AI assistance must be transparent, bounded, and subject to human judgement. | Prompt patterns and review responsibilities are documented; generated questions are not automatically certified. |
| Iteration and evidence | Test assumptions, inspect failures, and improve from observable results. | Automated tests, type checking, production builds, question-audit exports, and responsive viewport checks. |

## The 4D framework in the development workflow

1. **Delegation:** assign bounded tasks to AI tools—such as drafting an explanation, mapping a lesson, proposing a test, or reviewing code.
2. **Description:** provide the learner context, authoritative sources, constraints, expected output, and acceptance criteria.
3. **Discernment:** challenge the output. Check code with tests, check service claims against current Microsoft Learn sources, and reject unsupported assumptions.
4. **Diligence:** retain human ownership. Record decisions, protect data, review the impact, and do not release content merely because a model produced it.

## ETHOS and data stewardship

The ETHOS guardrails—Empathy, Transparency, Human Impact, Ownership, and Sovereignty—are applied as review questions:

- **Empathy:** does this feature solve a real learner difficulty?
- **Transparency:** can a learner distinguish official scope, supplemental material, and content awaiting verification?
- **Human impact:** could an incorrect answer mislead a learner about examination readiness?
- **Ownership:** is a human reviewer accountable for content and release decisions?
- **Sovereignty:** does the learner understand where progress is stored and how to move or delete their own exported data?

OASIS translates into a minimum-data approach: opt-in, anonymization where appropriate, sovereignty, intentional retention, and security. CloudBridge stores learning progress in the browser and does not require an account. This is a privacy choice, but it also means progress is not synchronized between devices. PRIDE informs the human review model; HORIZON prompts the team to consider long-term effects rather than only immediate usability.

## Deliberate limitations

Applying constraints-aware design does not mean claiming capabilities that have not been built:

- CloudBridge is **not yet offline-first**; the initial site load requires connectivity.
- Progress is **not cloud-synchronized**; it remains in the current browser profile.
- The labs are **simulations**, not live Azure deployments.
- The product does **not** call an AI model at runtime.
- Automated tests check structure and behaviour; they do not prove that every exam question is factually correct.

These limitations are documented because transparency is part of the design, not an afterthought.
