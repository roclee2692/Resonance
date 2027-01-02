# Resonance · 共振

[简体中文](README.md) · [English](README.en.md) · [Deutsch](README.de.md)

A structured conversation tool for dating couples and married/cohabiting partners. Both answer scenario questions independently in sequence, then compare dimension radar charts, differences and conversation prompts. It is not a relationship forecast, clinical test, diagnosis or compatibility verdict.

> No right answers; the point is to understand each other's thinking.

## Features and use

- Couple mode explores tendencies and expectations; married/cohabiting mode explores self-reported current patterns.
- Use one browser and one tab: A answers first, then hands it to B. Both use the same session seed and question configuration; no account needed.
- Chinese/English UI toggle (German README documentation does not mean German UI support).
- Two-person radar comparison, dimension summaries, conversation prompts per dimension and PNG export.

Actual number of questions **per person** (both complete them). Follow the assessment counter: the current English landing incorrectly calls the question count dimensions, and the Full selector always shows 110.

| Version | Quick | Standard | Full |
| --- | ---: | ---: | ---: |
| Couple | 21 (7 dims) | 49 (7 dims) | 110 (10 dims) |
| Married/cohabiting | 21 (7 dims) | 49 (7 dims) | 63 (7 dims) |

Quick/Standard sample within each dimension using the same session seed; the selector prioritizes questions weighted ≥2. Full takes up to 11 per dimension in current bank order.

## Dimensions

| Couple core 7 | Married/cohabiting 7 |
| --- | --- |
| Life Philosophy | Life Direction |
| Core Values | Core Values |
| Money Philosophy | Financial Partnership |
| Conflict Resolution | Conflict Patterns |
| Emotional Maturity | Emotional Connection |
| Parenting Alignment | Parenting Partnership |
| Growth Compatibility | Shared Growth |

Couple Full adds Life Cooperation, Intimacy & Boundaries and Social & Pace. See [dimension configuration](src/data/dimensions.ts) and [question bank](src/data/questions/).

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS, Recharts and react-i18next; Mulberry32 and Fisher-Yates for seeded selection; html2canvas for PNG export. localStorage stores the session; Express serves the built assets and SPA fallback, without an answer submission API or accounts.

## Getting started

The original project specifies Node.js 18+. Use a supported Node.js LTS and npm compatible with the locked dependencies.

```bash
git clone https://github.com/roclee2692/Resonance.git
cd Resonance
npm ci
npm run dev

# Production
npm run build
npm start
```

Use the development URL printed by Vite. `npm run build` runs TypeScript checking and builds `dist/`; `npm start` serves it through Express (default port 5173, configurable with PORT). [Render configuration](render.yaml) is a deployment blueprint, not proof of a live instance or auto-deploy state.

## Privacy and session persistence

Both participants' answers, scores, history and seed are stored in the site's browser localStorage. Reopening with the same browser and origin normally resumes the saved stage automatically; there is no cross-device sync, separate recovery link or account recovery. Blocked storage, cleared site data, browser modes or changes to the question bank can affect resume.

- Use one tab only; stale duplicate tabs may overwrite a newer session. Close duplicates before Retake.
- The page can load external Google Fonts. Browser-local answer data does not mean completely offline or network-free, nor is it encrypted storage.
- The result PNG includes both radar traces and summary labels, not individual answers, but may reveal sensitive information. Native sharing is attempted when supported; otherwise a PNG download is requested, potentially even after cancelling the share sheet. Retake does not delete shared or downloaded copies.

## Project structure

- [src/components/](src/components/): question cards, radar, dimension detail, export and language toggle
- [src/data/](src/data/): dimensions, questions, dialogue prompts and types
- [src/hooks/useAssessment.ts](src/hooks/useAssessment.ts): session state and browser persistence
- [src/pages/](src/pages/): landing, assessment, results
- [src/utils/](src/utils/): scoring, selection, storage, image export
- [src/i18n/](src/i18n/): Chinese and English text

## Scoring and limitations

The implementation first calculates a weighted question average separately for A and B in each dimension (rounded to one decimal), then the absolute dimension gap and dimension-weighted mean D, not a weighted mean of per-question absolute gaps.

```text
avg(A,d) = round_1(Σ(questionWeight × scoreA) / Σ(questionWeight))
gap(d)   = |avg(A,d) - avg(B,d)|
D        = Σ(dimensionWeight × gap(d)) / Σ(dimensionWeight)
```

B is calculated in the same way. Overall label cutoffs are ≤1.2, ≤2.2, ≤3.2, >3.2; dimension summaries use ≤1.5, (1.5, 3], >3. Averaging first can cancel opposite question-level differences, and a question weight of 2 is not an independent veto. Weights and thresholds are design heuristics, not validated clinical criteria or prediction accuracy. Responses depend on context, self-report and time; equal averages do not guarantee equal individual answers.

See [scoring.ts](src/utils/scoring.ts) for implementation and [methodology](docs/METHODOLOGY.md) for design rationale and references; the latter does not establish psychometric validation.

## Contributing

Scenario questions, wording, accessibility and translation improvements are welcome. See [contributing](docs/CONTRIBUTING.md), [question design](docs/QUESTION_DESIGN.md), and the [new question](.github/ISSUE_TEMPLATE/new-question.md) or [bug report](.github/ISSUE_TEMPLATE/bug-report.md) templates.

## License

The repository [LICENSE](LICENSE) is MIT © 2025 contributor; the current app footer separately states “Non-commercial use only.” These statements are inconsistent; this document does not change the license or resolve their interpretation on behalf of the maintainer.
