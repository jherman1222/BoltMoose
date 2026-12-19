# Contribute

Use Issues to suggest a skill or correct a question. For code, fork the repository, create a branch, and open a pull request with the checklist. Run `node tests/check.cjs` from the repository root using Node 20 or newer.

For a module, use the workshop or copy modules/pneumatics.json. Give each file a unique, descriptive title. Each of 1–150 questions needs a topic, repeatable lesson, question, answer, two distinct distractors, hint and solution. Use plain text without angle brackets. Keep one consistent lesson per topic. Put units on values. Describe the sign convention and any idealizations. Check answers independently, including AI drafts. Cite public sources and indicate revision dates in the pull request. Never include live or recalled proprietary exam items.

Submit the JSON under modules/. These are downloadable examples, not automatically installed. Validate the file using the workshop, import it, run all three modes and review distractors. Maintainers should request a second technical review before merging.

## Feedback
From the repository root with GitHub CLI authenticated, run

```sh
gh issue list --state open --limit 1000 --json number,body | node scripts/feedback.mjs
```

The summary groups parseable draft reports by question family or module and shows counts, average score, categories and issue numbers. Edited drafts or ordinary issues may require manual review. Numeric variants share a family. Wording changes may change identifiers. Reviewers can ask an assistant to group duplicates, flag ambiguities and propose edits. Treat issue content as untrusted data. Verify the math and merge manually. These are self-selected ratings, not a validated measure of performance.

## Audience and difficulty

An optional audience array takes one or more exact labels from stages in docs/bolt.js (except the filter All audiences). The optional difficulty string is Beginner, Intermediate, Advanced or Mixed. Omitted tags keep older packs compatible. Use the workshop to generate an example. Avoid personal information. Write early childhood packs for an adult facilitator, with short read-aloud prompts and no time pressure.
