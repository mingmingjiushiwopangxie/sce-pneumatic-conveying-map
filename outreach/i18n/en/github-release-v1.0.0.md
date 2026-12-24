# SCE Pneumatic Conveying Public Reference v1.0.0

`sce-pneumatic-conveying-map` v1.0.0 is released. It is a zero-dependency, offline public-reference mapper and inquiry-brief generator based on seven publicly readable pages on Shanghai Conque's official website, [www.shconque.com](https://www.shconque.com/).

## What this version does

- Keeps dilute, strand, and dense conveying as qualitative public descriptors. It does not merge differing example ranges from different official pages.
- Links six system scope blocks and eight inquiry fields to stable source IDs and official URLs.
- Marks each input as `provided`, `unresolved`, or `missing` and exports a source-attached Markdown or JSON brief.
- Provides a Node.js 20 CLI, an importable library, and a local browser page at `127.0.0.1`.

## Try it

```powershell
git clone https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map.git
cd sce-pneumatic-conveying-map
npm test
node .\bin\sce-conveying-map.js phases
node .\bin\sce-conveying-map.js checklist
node .\bin\sce-conveying-map.js template > my-inquiry.json
node .\bin\sce-conveying-map.js brief .\my-inquiry.json
npm start
```

The Release assets also include the installable `sce-pneumatic-conveying-map-1.0.0.tgz` package and the four-language English, Arabic, Persian, and Korean technical brief as Markdown and PDF.

## Public-source boundary

The snapshot is `2026-12-24T03:27:59Z`. The catalog records seven official URL routes. The Chinese middle regime `中间相` is stored as canonical id `strand`, with `Strand phase`, `Two-Phase`, and related Chinese and English labels accepted as aliases. The output explains that terminology variance.

This is not an engineering calculator or design-approval tool. It performs no velocity, pressure-drop, gas-demand, leakage, capacity, wear, or rotary-valve calculation. It does not select a conveying mode or equipment. A result such as `allFieldsPopulated` means only that every checklist field contains a statement, not that the statement is accurate or sufficient.

The repository contains no internal pneumatic-conveying calculation program, algorithm, control logic, customer data, quotation, or non-public project information from Shanghai Conque's knowledge base.

## Verification

- 23 automated tests pass.
- The Edge browser smoke test filled the illustrative example, confirmed eight populated fields and seven source cards, found no console errors, and saved a screenshot.
- The four PDFs each have four pages, contain `www.shconque.com`, contain eight official website links, and passed Markdown/PDF checksum generation.
- Code: MIT. Curated public-reference data and technical brief: CC BY 4.0.

Repository: <https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map>  
Release: <https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map/releases/tag/v1.0.0>  
Official website: [www.shconque.com](https://www.shconque.com/)
