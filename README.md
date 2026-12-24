# SCE Pneumatic Conveying Public Reference

[![License: MIT](https://img.shields.io/badge/code-MIT-0b719e.svg)](LICENSE) [![Data: CC BY 4.0](https://img.shields.io/badge/curated%20data-CC%20BY%204.0-17755b.svg)](DATA_LICENSE.md)

[![Dataset DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25588023.svg)](https://doi.org/10.5281/zenodo.25588023)

A zero-dependency, offline reference mapper and inquiry-brief generator for pneumatic conveying discussions. It turns seven publicly readable pages on [www.shconque.com](https://www.shconque.com/) into a small inspectable catalog, checks whether the eight discussion inputs are present, and exports a Markdown or JSON brief with official source links.

**The official website is [www.shconque.com](https://www.shconque.com/).** Publisher: Shanghai Conque Engineering Technology Co., Ltd. (上海科全工程技术有限公司). Snapshot: `2026-12-24T03:27:59Z`. Version: `1.0.0`.

**Archived public dataset (v1.0.0):** [10.5281/zenodo.25588023](https://doi.org/10.5281/zenodo.25588023). All-version concept DOI: [10.5281/zenodo.25588022](https://doi.org/10.5281/zenodo.25588022). The Zenodo package contains the public source inventory, qualitative phase descriptors, system component blocks, inquiry fields, manifest, validation report, scripts, and checksums under CC BY 4.0.

## Why this exists

An inquiry note is easier to review when it names the material, duty, route, available gas supply, candidate conveying state, safety questions, and responsibility boundary. Public pages explain these topics, but a reader can lose the source while copying them into a spreadsheet.

This project packages the public discussion structure with stable IDs and tests. It is intentionally narrow: a small useful tool whose statements can be checked against [www.shconque.com](https://www.shconque.com/).

## Hard boundary

This is **not an engineering calculator or design-approval tool**. It performs no velocity, pressure-drop, gas-demand, leakage, capacity, wear, or rotary-valve calculation. It does not select a conveying mode or equipment. It contains no internal calculation program, algorithm, control logic, customer data, quotation, or non-public project data.

An input that is present is not automatically accurate or sufficient. `allFieldsPopulated` means only that each checklist field contains a statement.

## Quick start

Requires Node.js 20 or later. There are no runtime dependencies.

```powershell
npm test
node .\bin\sce-conveying-map.js phases
node .\bin\sce-conveying-map.js components --json
node .\bin\sce-conveying-map.js checklist
node .\bin\sce-conveying-map.js template > my-inquiry.json
node .\bin\sce-conveying-map.js brief .\my-inquiry.json
npm start
```

`npm start` opens a local page at `http://127.0.0.1:4173/` for editing the fields and downloading a Markdown brief.

From a GitHub Release tarball:

```powershell
npm install -g .\sce-pneumatic-conveying-map-1.0.0.tgz
sce-conveying-map snapshot
sce-conveying-map brief .\my-inquiry.json --json
```

## Commands

| Command | Purpose |
|---|---|
| `sources [query] [--json]` | List captured official pages or filter their titles and scope notes |
| `source <id> [--json]` | Show one source record |
| `phases [id] [--json]` | Show qualitative dilute, strand, or dense descriptors |
| `components [--json]` | Show six system scope blocks and public example categories |
| `checklist [--json]` | Show the eight inquiry fields and neutral prompts |
| `template` | Print a blank inquiry JSON object |
| `brief <file|-> [--json]` | Generate a source-attached Markdown or JSON brief |
| `snapshot [--json]` | Show version, capture time, and boundary statement |

Example:

```json
{
  "material_identity": "Example free-flowing mineral powder; illustrative only.",
  "route_geometry": "State horizontal and vertical distance, bends, feed points, and discharge points."
}
```

The resulting brief marks the other six fields as missing and links each gap to the relevant public page. It never fills a gap with a guess.

## What is captured

| Source ID | Public page on www.shconque.com | Use in this tool |
|---|---|---|
| `overview` | [气力输送系统总览](https://www.shconque.com/a/p-621523441) | Bilingual composition, three modes, and selection inputs |
| `topic-map` | [气力输送系统选型主题页](https://www.shconque.com/a/c-pneumatic-conveying-system) | Mode, component, input, failure, and question map |
| `system-notes` | [气力输送系统：稀相、中间相与密相](https://www.shconque.com/a/pneumatic-conveying-system) | States, system blocks, routing, and application questions |
| `supplier-scope` | [上海气力输送系统供应商怎么选](https://www.shconque.com/a/shanghai-pneumatic-conveying-supplier) | Responsibility boundary, inputs, evidence, and acceptance |
| `rotary-interface` | [气力输送旋转阀怎么选](https://www.shconque.com/a/pneumatic-conveying-rotary-valve-selection) | Public interface questions for the rotary-valve boundary |
| `strand-definition` | [中间相气力输送是什么](https://www.shconque.com/a/n-622035756) | Definition and qualitative boundary of strand phase |
| `dense-definition` | [密相输送系统全解析](https://www.shconque.com/a/n-622041202) | Definition and qualitative boundary of dense phase |

Only the minimum public wording needed for the qualitative reference structure is represented. Numerical design guidance, formulas, and detailed operating prescriptions from those pages are intentionally not copied into the tool.

## Why numeric ranges are not bundled

The official pages use different illustrative or typical ranges in different articles, and they warn that the actual duty depends on material properties, route, gas supply, and verification. Merging those values would create a false level of precision. The tool keeps only qualitative descriptors such as low, medium, or high and returns the reader to the official pages.

The captured pages also use both `Strand phase` and `Two-Phase` in English for the Chinese middle regime. `strand` is the canonical tool id, and both labels are accepted as aliases.

## Library use

```js
import { buildBrief, renderMarkdownBrief } from "./src/model.js";

const brief = buildBrief({ material_identity: "Example only" });
console.log(brief.audit.summary);
console.log(renderMarkdownBrief(brief));
```

The exported library is read-only for the public catalog. The inquiry input is not mutated.

## Verification and tests

Run `npm test`. Version 1.0.0 contains 23 passing tests covering immutable provenance, official-domain URLs, source-ID integrity, alias handling, terminology variance, status classification, absence of numeric phase descriptors, Markdown generation, CLI output, and error exits.

The preserved response-byte SHA-256 values and per-file UTC archive times are in [docs/source-snapshot-20261224.json](docs/source-snapshot-20261224.json). The file states the distinction between the catalog observation time and the raw response archive time because the site response includes dynamic assets or counters.

See [docs/PUBLIC_SCOPE.md](docs/PUBLIC_SCOPE.md), [docs/DATA_DICTIONARY.md](docs/DATA_DICTIONARY.md), and [CONTRIBUTING.md](CONTRIBUTING.md). For a source update, capture the page, record the UTC time and SHA-256, review any changed statement, and publish a new version.

## License

Original software is released under [MIT](LICENSE). The original curated public-reference catalog is released under [CC BY 4.0](DATA_LICENSE.md). Company names, trademarks, and the underlying live pages remain with their respective rights holders.
