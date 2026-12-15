
# AI-assisted development and prompt patterns

## What AI does—and does not do—in CloudBridge

AI tools may assist the development team with problem framing, code drafts, test ideas, curriculum mapping, and editorial review. They do not act as the authority for Azure facts or as the final approver of exam questions.

**There is no AI model running inside the CloudBridge application.** Learner answers and progress are not sent to an AI service by the product.

The examples below are reusable prompt patterns reconstructed from the project's requirements and review process. They are not presented as a verbatim archive of every historical prompt.

## Prompt pattern 1: learner problem discovery

~~~text
Act as a product-discovery analyst for an independent AZ-900 learning
companion intended for learners in African contexts.

Start by identifying the learner's task, barriers, environment, and
desired outcome. Consider mobile-first access, low bandwidth, shared
devices, limited budgets, and different levels of prior cloud knowledge.

Do not begin with a feature list. Separate observed facts, assumptions,
and open questions. Produce:
1. a problem statement;
2. the primary learner journey;
3. functional and non-functional requirements;
4. privacy, accessibility, and connectivity constraints;
5. measurable acceptance criteria.

Recommend a feature only when it addresses a stated learner problem.
~~~

## Prompt pattern 2: curriculum alignment

~~~text
Use the current Microsoft AZ-900 study guide as the authority for
examination scope. Compare the supplied learning material with each
official skill statement.

For every statement, identify the exact lesson or practice activity
that supports it. Classify coverage as direct, partial, supplemental,
or missing. Do not infer coverage from a similar-sounding title.

Keep learner-provided objectives separate from Microsoft's official
skills outline. Flag outdated service names, missing concepts, and
content that needs a source check. Include the guide's effective date
and the Microsoft Learn source URL.
~~~

## Prompt pattern 3: question drafting

~~~text
Draft one AZ-900 practice question for the specified objective.

Requirements:
- Use a realistic, self-contained scenario.
- Provide four distinct and plausible options.
- Ensure exactly one option is the best answer under the stated facts.
- Explain why the correct option fits and why each distractor does not.
- Avoid ambiguous wording, hidden assumptions, and outdated service names.
- Map the question to one official skill statement.
- Provide the Microsoft Learn source that a human reviewer should check.

Mark the question as a draft requiring independent verification.
Do not claim that it is an official Microsoft exam question.
Do not invent a source URL or mark it verified.
~~~

## Prompt pattern 4: independent editorial review

~~~text
Review this draft question against the supplied Microsoft Learn source
and the current AZ-900 study guide.

Check the stem, all four options, the answer key, explanation, service
name, version relevance, and objective mapping. Test whether any
distractor could also be correct under the exact wording.

Return one decision: approve for second review, revise, retire, or
unmapped. Quote the precise source section supporting the key and
record the review date. Do not approve the item if the source does not
support the complete claim.
~~~

## Prompt pattern 5: implementation and data safety

~~~text
Inspect the existing architecture before changing code. Solve the
stated learner problem with the smallest coherent change.

Preserve existing learner data and storage compatibility. Use stable
lesson IDs rather than array positions or mutable titles. Add focused
tests for the normal case, legacy data, invalid data, and failure
conditions. Do not add authentication, analytics, a backend, external
services, or an AI runtime unless the requirement explicitly calls
for it and the data flow is approved.
~~~

## Prompt pattern 6: release verification

~~~text
Verify the change rather than relying on a code-generation summary.

Run the type checker, complete test suite, and production build.
Check the affected learner journey at phone, tablet, and desktop
viewports. Check keyboard navigation, focus, reduced motion, storage
failures, and backup/restore behaviour where relevant.

Report what passed, what failed, what was not tested, and any remaining
risk. Do not claim physical-device testing from browser emulation.
~~~

## Applying OCEAN before accepting an AI-assisted draft

Use the AI Safari OCEAN lens as an editorial aid:

- **Original:** does the output add a useful angle, or merely repackage the prompt?
- **Concrete:** are examples, service names, dates, and numbers specific enough to check?
- **Evident:** are claims supported by traceable sources and logical evidence?
- **Assertive:** is the recommendation clear about its assumptions and limits?
- **Narrative:** can the intended learner follow the explanation from context to conclusion?

OCEAN is a review lens, not a substitute for authoritative evidence. For Azure claims, a Microsoft Learn source and human verification are still required. A confident or persuasive explanation must never be treated as proof.

## Human accountability

| Activity | AI may assist with | Human responsibility |
|---|---|---|
| Problem discovery | Organise interview notes and identify assumptions | Confirm the learner problem and context |
| Curriculum mapping | Draft a coverage crosswalk | Check every mapping against the current official guide |
| Question writing | Draft stems, options, and explanations | Verify the key, distractors, and sources; approve or reject |
| Code changes | Propose implementation and tests | Review the diff, run checks, protect learner data |
| Release notes | Draft summaries | Confirm evidence and avoid unsupported claims |

A question is not independently verified because an AI model agrees with it, because a source link is present, or because automated tests pass. The question-verification roadmap requires a traceable Microsoft Learn source and independent human review.

## Disclosure rule

Use wording such as **AI-assisted development** when describing the development process. Do not describe CloudBridge as AI-powered, AI-tutored, or AI-personalised unless a separately approved runtime AI capability is actually implemented and its data handling is documented.
