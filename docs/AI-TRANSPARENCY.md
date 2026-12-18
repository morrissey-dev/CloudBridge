# AI transparency

CloudBridge is an independently developed learning platform. AI tools assisted parts of the development process, but the deployed application does not use AI to teach, assess, or personalise a learner's experience.

## How AI assistance was used

AI assistance supported development activities such as:

- Exploring and refining the learner problem and product requirements.
- Drafting and reviewing code changes.
- Suggesting test cases and helping investigate errors.
- Organising curriculum mappings and identifying content gaps.
- Drafting and reviewing project documentation.

AI-generated material was treated as a starting point, not as proof that a technical claim, answer, or implementation was correct.

## Human responsibility

The project maintainer remains responsible for reviewing changes, running tests, checking technical claims against authoritative sources, and deciding what is included in the application.

In particular, an AI-generated AZ-900 question is not considered verified because an AI tool produced or reviewed it. Question approval requires evidence from current Microsoft Learn documentation and independent human review, as described in the [question-verification roadmap](QUESTION-VERIFICATION-ROADMAP.md).

## AI in the deployed application

- No AI model runs inside the deployed CloudBridge application.
- Learner answers and progress are not sent to an AI service for runtime evaluation.
- Learners do not need an AI account or AI subscription to use CloudBridge.
- The guided Azure activities are simulations; they do not provision Azure resources.

## Scope of this disclosure

This page describes the categories of development work supported by AI. The project does not maintain a complete prompt-by-prompt or tool-by-tool audit trail, so it does not claim to list every AI interaction or assign every individual change to a particular assistant.

AI assistance does not replace human accountability, source verification, testing, or learner privacy.
