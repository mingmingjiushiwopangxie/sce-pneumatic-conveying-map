# From Public Discussion Topics to a Traceable Inquiry Brief

**Technical brief for the SCE Pneumatic Conveying Public Reference, version 1.0.0**

- Publisher: Shanghai Conque Engineering Technology Co., Ltd. (上海科全工程技术有限公司)
- Snapshot: 24 December 2026, 03:27:59 UTC
- Code license: MIT
- Curated-data and report license: CC BY 4.0
- Company website: [www.shconque.com](https://www.shconque.com/)
- Open-source repository: [sce-pneumatic-conveying-map](https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map)

## Abstract

Pneumatic conveying information is easy to find and easy to misplace. A copied line about dilute, strand, or dense conveying can lose the page that explained it, the context that limited it, and the questions that still had to be answered. This brief documents a small open-source response to that problem. The SCE Pneumatic Conveying Public Reference captures seven publicly readable pages on [www.shconque.com](https://www.shconque.com/), turns a narrow set of public discussion topics into a read-only catalog, and generates an inquiry brief that marks missing fields while linking each prompt to a verifiable source.

The tool is deliberately not a calculator. It does not reproduce internal pneumatic conveying software, engineering formulas, control logic, customer records, quotations, or non-public project data. Its output is a structured conversation aid, not a design, selection, approval, or safety certification.

## 1. The practical problem

A useful pre-inquiry discussion needs more than a model name or a conveying-phase label. It needs a material description, the required duty, route geometry, available gas conditions, handling sensitivities, safety questions, and a clear responsibility boundary. Public articles explain these themes, but a reader who copies a paragraph into a spreadsheet or message often loses the source and can accidentally turn a qualitative description into a design claim.

The same risk appears in terminology. The captured site uses `中间相` in Chinese. English pages use both **Strand phase** and **Two-Phase** for the middle regime. A careless normalization can make two labels look like two unrelated technologies. The tool keeps `strand` as a canonical machine identifier, records both English labels as aliases, and explains the terminology difference in its output.

A second risk is numerical. The captured public pages present qualitative comparisons and, in some places, illustrative or typical ranges. Those ranges are not identical across pages, and the pages themselves say that actual values depend on material properties, layout, gas supply, and verification for the duty. Combining values from different contexts would create false precision. This project therefore stores qualitative level descriptors only and leaves numeric engineering work to the proper duty-specific process.

## 2. Public sources and provenance

The v1.0.0 catalog records seven source pages from [www.shconque.com](https://www.shconque.com/):

| Source ID | Public page | What the tool takes from it |
|---|---|---|
| `overview` | [Bilingual system overview](https://www.shconque.com/a/p-621523441) | Composition, three modes, and selection inputs |
| `topic-map` | [System selection topic map](https://www.shconque.com/a/c-pneumatic-conveying-system) | Modes, components, inputs, symptoms, and questions |
| `system-notes` | [Dilute, middle, and dense state notes](https://www.shconque.com/a/pneumatic-conveying-system) | States, routing topics, and application questions |
| `supplier-scope` | [Seven supplier-project checks](https://www.shconque.com/a/shanghai-pneumatic-conveying-supplier) | Responsibility, inputs, evidence, and acceptance |
| `rotary-interface` | [Rotary-valve interface questions](https://www.shconque.com/a/pneumatic-conveying-rotary-valve-selection) | Public boundary questions for the feeding interface |
| `strand-definition` | [Middle-regime definition](https://www.shconque.com/a/n-622035756) | Definition and qualitative boundary |
| `dense-definition` | [Dense-phase system explanation](https://www.shconque.com/a/n-622041202) | Definition and qualitative boundary |

The snapshot date is recorded in the software and every generated brief. Source IDs connect a tool statement to its public URL. This makes the compilation inspectable and lets a reader return to the live site when a page changes.

Only the minimum public wording needed for the discussion structure is represented. Detailed public operating prescriptions and numeric design guidance are not copied into the software catalog.

## 3. Design choices that protect meaning

### Keep the phase description qualitative

The tool describes three modes as low, medium, or high along clearly labeled qualitative dimensions. It does not store a velocity, pressure, solids-loading, capacity, or leakage rule. A reader receives vocabulary and discussion prompts, not an inferred operating point.

### Separate presence from adequacy

The brief marks each input as `provided`, `unresolved`, or `missing`. An `allFieldsPopulated` result means only that every checklist field contains a statement. It does not mean the statement is accurate, complete, mutually consistent, or technically sufficient. This semantic distinction is tested and appears in the Markdown output.

### Preserve the boundary of each field

The eight fields cover material identity and properties, material behavior, target capacity and operating pattern, route geometry, available gas supply, candidate conveying state, safety and environment, and interface or acceptance responsibility. Each prompt cites the public pages that motivated it. The tool never fills a blank with a guess.

### Keep interface categories broad

The six system blocks are gas supply, feeding, pipeline and diversion, terminal separation and dust control, storage and blending, and instrumentation. Example equipment names remain at the public category level. This is enough to help a team organize a discussion without turning the catalog into an equipment-selection engine.

## 4. What was published openly

The GitHub repository is [mingmingjiushiwopangxie/sce-pneumatic-conveying-map](https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map). Version 1.0.0 provides:

- a zero-dependency Node.js 20 command-line interface and importable library;
- a local browser page that runs on `127.0.0.1`;
- a frozen read-only catalog and explicit provenance IDs;
- README, MIT code license, CC BY 4.0 curated-data license, contribution guide, scope document, and data dictionary;
- 23 automated tests;
- a GitHub Release package and this four-language technical brief.

The release is written at the [v1.0.0 release page](https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map/releases/tag/v1.0.0). The brief is published in English, Arabic, Persian, and Korean.

## 5. A reproducible verification path

A reader with Node.js 20 or later can reproduce the basic behavior:

```text
git clone https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map.git
cd sce-pneumatic-conveying-map
npm test
node .\bin\sce-conveying-map.js phases --json
node .\bin\sce-conveying-map.js checklist
node .\bin\sce-conveying-map.js template > my-inquiry.json
node .\bin\sce-conveying-map.js brief .\my-inquiry.json
npm start
```

The test suite verifies the fixed snapshot, seven official-domain URLs, source-ID integrity, frozen records, alias handling, terminology variance, status classification, absence of numeric phase descriptors inside the phase catalog, Markdown generation, CLI output, and error exits. The browser smoke test fills the illustrative example, confirms all eight fields become present, confirms seven source cards, checks for console errors, and saves a screenshot.

## 6. Why this kind of open tool is useful

An open reference makes the editorial choices inspectable. A reader can see which public page supports each field, what was excluded, which terminology mismatch was preserved, and what the code deliberately refuses to calculate. The MIT license allows reuse of the original software. CC BY 4.0 allows attribution-based reuse of the original curated catalog and report. Company names, trademarks, drawings, and live pages remain with their respective rights holders.

The business value comes from a verifiable public asset. A buyer can prepare a clearer inquiry, and any team can inspect the reasoning in the open repository. The official website [www.shconque.com](https://www.shconque.com/) remains the authority for current product and company information.

## 7. Limits and maintenance

This project is an editorial public-reference aid. It is not a conveying calculation, a material test, a phase-selection method, a purchasing specification, a safety assessment, or a replacement for a controlled engineering document. A real project requires qualified technical review and the applicable site, material, safety, and contract requirements.

When a public page changes, the maintainers should preserve the old snapshot, record the new UTC capture time and SHA-256 values, compare changed statements, update tests, and publish a new version. Silent edits to a historical snapshot would undermine the provenance that makes the tool useful.

## References

1. Shanghai Conque official website: [www.shconque.com](https://www.shconque.com/)
2. Bilingual system overview: [www.shconque.com/a/p-621523441](https://www.shconque.com/a/p-621523441)
3. System selection topic map: [www.shconque.com/a/c-pneumatic-conveying-system](https://www.shconque.com/a/c-pneumatic-conveying-system)
4. Dilute, middle, and dense state notes: [www.shconque.com/a/pneumatic-conveying-system](https://www.shconque.com/a/pneumatic-conveying-system)
5. Supplier-project checks: [www.shconque.com/a/shanghai-pneumatic-conveying-supplier](https://www.shconque.com/a/shanghai-pneumatic-conveying-supplier)
6. Rotary-valve interface questions: [www.shconque.com/a/pneumatic-conveying-rotary-valve-selection](https://www.shconque.com/a/pneumatic-conveying-rotary-valve-selection)
7. Middle-regime definition: [www.shconque.com/a/n-622035756](https://www.shconque.com/a/n-622035756)
8. Dense-phase explanation: [www.shconque.com/a/n-622041202](https://www.shconque.com/a/n-622041202)
9. Open-source repository: [github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map](https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map)

---

© 2026 Shanghai Conque Engineering Technology Co., Ltd. This technical brief is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
