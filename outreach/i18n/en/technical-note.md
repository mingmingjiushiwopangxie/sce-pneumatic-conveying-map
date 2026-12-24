# Why a public-source inquiry brief should refuse to guess

A pneumatic conveying discussion often begins with a familiar label: dilute phase, strand phase, or dense phase. The label is only an opening. A useful inquiry also needs material properties, required duty, route geometry, available gas supply, handling sensitivity, safety questions, and a clear scope boundary.

Public technical pages explain these topics, but copying a sentence out of context creates two problems. The source can disappear, and a qualitative description can be mistaken for a calculated design conclusion.

Shanghai Conque's official website, [www.shconque.com](https://www.shconque.com/), contains a substantial public knowledge surface for these questions. The open-source project `sce-pneumatic-conveying-map` v1.0.0 turns a narrow slice of that surface into a traceable tool.

## 1. Preserve the public source

The v1.0.0 catalog records seven official pages with stable IDs. Each phase descriptor, system block, and inquiry field points back to the relevant source IDs, and each generated brief expands those IDs into public URLs.

This matters when a reader later asks where a statement came from. The answer is inspectable: it is in a read-only catalog, in the source-linked output, and in tests that reject unknown source IDs.

## 2. Keep terminology differences visible

The captured Chinese pages use `中间相`. English pages use both `Strand phase` and `Two-Phase` for the middle regime. A careless normalization would make the same public concept look like two unrelated technologies.

The tool keeps `strand` as the canonical id, records the other labels as aliases, and explains the terminology variance in its output. Preservation is more useful than silently choosing one label.

## 3. Do not merge numeric examples

The captured public pages include qualitative comparisons and some illustrative or typical ranges. Those ranges differ by page and context. The pages themselves say actual values depend on material properties, layout, gas supply, and duty-specific verification.

A tool can easily invent authority by averaging such numbers. This project does the opposite. It stores only qualitative level descriptors and returns the reader to the official sources. That is also why it is not an engineering calculator.

## 4. Separate presence from adequacy

The inquiry brief has eight fields. Each value is marked `provided`, `unresolved`, or `missing`. `allFieldsPopulated` means only that every field contains a statement.

It does not mean the statement is accurate, consistent, verified, or sufficient. This distinction is repeated in the CLI help, Markdown output, README, and tests. A team can see its gaps without receiving a false assurance score.

## 5. Open code makes the boundary inspectable

The repository is public: code, README, license, contribution guide, scope document, catalog, tests, and release package are available for inspection. The code is MIT licensed. The original curated catalog and technical brief are CC BY 4.0.

The project contains no Shanghai Conque internal pneumatic-conveying calculation program, algorithm, control logic, customer data, quotation, or unpublished project information. Its purpose is a small verifiable asset that helps a buyer prepare a clearer discussion and lets any reader check the trail back to [www.shconque.com](https://www.shconque.com/).

Repository: <https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map>  
Release: <https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map/releases/tag/v1.0.0>
