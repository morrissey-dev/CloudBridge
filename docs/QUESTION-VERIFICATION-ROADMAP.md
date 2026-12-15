
# AZ-900 question-verification roadmap

## Current baseline

The baseline below is calculated from **docs/question-review-register.csv** in the current repository snapshot.

| Classification | Cloud concepts | Architecture and services | Management and governance | Total |
|---|---:|---:|---:|---:|
| Explicitly flagged needs-verification | 71 | 93 | 42 | 206 |
| notes-reviewed only | 0 | 0 | 18 | 18 |
| unclassified | 11 | 19 | 10 | 40 |
| **Total** | **82** | **112** | **70** | **264** |

The judge's **224-question explicit verification queue** is the 206 questions marked needs-verification plus 18 questions compared with supplied notes only. The 18 notes-reviewed questions still need independent review against current Microsoft documentation. The other 40 questions are unclassified and need triage.

**No question in the current bank is independently verified against current Microsoft Learn documentation.** Structural validation, a populated source link, or an AI review is not a substitute for independent human review.

## Review sequence

Review all 264 questions in batches of no more than 25. This includes the explicit 224-question queue and the 40 unclassified questions.

| Domain | Questions | Planned batches |
|---|---:|---|
| Cloud concepts | 82 | 25 + 25 + 25 + 7 |
| Azure architecture and services | 112 | 25 + 25 + 25 + 25 + 12 |
| Azure management and governance | 70 | 25 + 25 + 20 |
| **Total** | **264** | **12 batches** |

Start by triaging unclassified questions, then work through the explicit queue. Keep the register updated as decisions are made; do not change a question's status merely to make the backlog look smaller.

## Review checklist for each question

1. **Map the objective.** Identify the exact current Microsoft AZ-900 skill statement. If no defensible mapping exists, mark the question as supplemental or retire it from the exam pool.
2. **Check authoritative sources.** Use the current study guide and the relevant Microsoft Learn product documentation. Record the exact source URL and the date checked.
3. **Check the stem.** Confirm that the scenario is self-contained, current, and unambiguous.
4. **Check every option.** Confirm that exactly one option satisfies the complete question. Review all distractors for accidental correctness, outdated product names, and unsupported assumptions.
5. **Check the explanation.** Explain why the correct answer fits and why each distractor does not. Do not use the explanation to repair a vague question.
6. **Record a decision.** Choose approve for second review, revise, retire, or supplemental/unmapped. Record the rationale.
7. **Obtain independent review.** A second human reviewer must independently check the source, answer key, and distractors. The second reviewer must be a different person from the primary reviewer.
8. **Update the register and export.** Record the source, both reviewers, review dates, and decision. Run npm run review:export and the project checks.

Use [the question review record template](QUESTION-REVIEW-RECORD-TEMPLATE.csv) for traceable decisions.

## Release gate

A question may be described as independently verified only when all of the following are recorded:

- A current Microsoft Learn source URL that supports the complete answer.
- A primary reviewer and review date.
- A distinct second reviewer and second-review date.
- A decision of approve after both reviews.
- Any required corrections to the stem, options, answer key, and explanation.

Until then, keep the question visibly marked as pending or unclassified. Do not claim that the five practice exams predict Microsoft exam readiness. Before describing an exam pool as independently verified, every question in that pool must have passed the release gate. If there are not enough approved questions, keep the pool labelled as draft practice rather than silently treating pending questions as approved.

## What automated checks can establish

The current audit in **src/questionQuality.ts** can detect structural problems such as:

- Missing explanations.
- Incorrect option counts or duplicate options.
- Answer keys that do not appear in the option list.
- Duplicate question IDs or repeated stems.
- Missing review-source metadata for items marked notes-reviewed.

These checks do **not** establish whether an Azure fact is current, whether the correct answer is factually right, or whether a distractor is misleading. Those remain editorial review tasks.

## Review record

Use **docs/question-review-register.csv** as the baseline register and the generated **docs/QUESTION-REVIEW-QUEUE-V1.9.csv** as the working queue. Preserve question IDs so that a correction can be traced through practice exams and review history.

The status terms mean:

- **needs-verification:** explicitly flagged for official-source review.
- **notes-reviewed:** compared with supplied learner notes only; official Microsoft review remains pending.
- **unclassified:** no review classification recorded.
- **Independently verified:** not currently assigned to any question. Only assign after the full release gate is met.
