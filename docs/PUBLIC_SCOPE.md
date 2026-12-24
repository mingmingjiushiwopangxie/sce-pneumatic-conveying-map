# Public scope and exclusions

This repository is a **public-reference map and discussion-input checklist**. It translates a small set of publicly readable pages on `www.shconque.com` into a stable, testable interface.

## What it does

- Retains seven official source URLs and assigns each public statement to a source ID.
- Describes dilute, strand, and dense conveying qualitatively.
- Lists six system scope blocks repeatedly described on the public pages.
- Checks whether an inquiry JSON contains a statement for each of eight discussion fields.
- Generates a Markdown or JSON brief with source links and explicit gaps.

## What it does not do

- It does not calculate gas quantity, pressure drop, pipe diameter, velocity, solids loading, leakage, rotary-valve speed, capacity, wear rate, explosion severity, or any other engineering result.
- It does not select a phase, supplier, valve, blower, pipe, control scheme, or acceptance limit.
- It does not reproduce any company knowledge-base calculator, internal formula, algorithm, source code, control logic, customer case record, quotation, or non-public engineering value.
- It does not approve a design or certify safety. Presence of a statement is not evidence that the statement is accurate, sufficient, or suitable.

## Why numeric ranges are excluded

The captured official pages do not use one identical set of example ranges. Some describe qualitative levels, while others present different example ranges for different contexts. They also warn that actual values depend on material properties, layout, and verification for the duty. This package therefore keeps the mode comparison qualitative and lets a reader return to the live source pages.

## Maintenance rule

Treat the snapshot as a historical reference. When a public page changes, create a new reviewed version rather than editing history silently. A source change does not automatically change this tool's statements. Review the change, update tests, record the new snapshot time, and publish release notes.
