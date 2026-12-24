# Contributing

Contributions are welcome when they improve source traceability, accessibility, tests, or the usefulness of the discussion brief without turning this project into an engineering calculator.

## Allowed changes

- Correct a transcription or a citation to an already public page on `www.shconque.com`.
- Add a clearly attributed public source, preserving its URL, title, capture time, and scope boundary.
- Improve the CLI, local browser page, tests, documentation, translations of interface text, or accessibility.
- Add a test that demonstrates a provenance or behavior defect.

## Changes outside this project's scope

Do not submit internal calculation software, sizing formulas, proprietary algorithms, control logic, customer records, quotations, credentials, unpublished engineering values, or personal data. Do not convert a public example into a prediction or an approval rule.

Do not present a trademark, partner, or third-party brand as the company's own brand. Do not use wording such as authorised distributor, sole agent, official original, or original factory supply unless a separate written source clearly supports that exact statement and the maintainers accept it.

## Source-first workflow

1. Open an issue describing the exact field or statement that needs correction.
2. Capture the public page with an explicit UTC timestamp and SHA-256. Keep the source URL and page title.
3. Quote only the minimum public wording needed to support the change.
4. Keep conflicting public statements visible. Do not silently average or merge differing public ranges.
5. State the boundary: presence, lookup, provenance, or checklist output is not engineering approval.
6. Run `npm test`. Update documentation when public output changes.
7. In a pull request, explain what became more accurate, useful, or verifiable.

## Style

Use short, direct English for code and documentation. Preserve original Chinese labels where they carry meaning. Keep dependencies at zero unless a demonstrated need outweighs the provenance and maintenance cost.

By contributing, you agree that code contributions are licensed under MIT and curated-data contributions are licensed under CC BY 4.0, consistent with this repository.
