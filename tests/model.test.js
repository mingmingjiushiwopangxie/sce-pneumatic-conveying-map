import test from "node:test";
import assert from "node:assert/strict";

import {
  COMPONENTS,
  DISCLAIMER,
  INQUIRY_FIELDS,
  LIBRARY,
  MODE_NOTICE,
  PHASES,
  SNAPSHOT_UTC,
  SOURCES,
  TOOL_VERSION,
  auditInquiry,
  buildBrief,
  classifyValue,
  createTemplate,
  getPhase,
  getSource,
  listSources,
  renderMarkdownBrief,
} from "../src/model.js";
import { readFileSync } from "node:fs";

const sample = JSON.parse(readFileSync(new URL("./fixtures/sample-inquiry.json", import.meta.url), "utf8"));

test("publishes the fixed snapshot and states the boundary in the exported library", () => {
  assert.equal(TOOL_VERSION, "1.0.0");
  assert.equal(SNAPSHOT_UTC, "2026-12-24T03:27:59Z");
  assert.match(DISCLAIMER, /does not calculate/);
  assert.equal(LIBRARY.toolVersion, TOOL_VERSION);
  assert.equal(LIBRARY.snapshotUtc, SNAPSHOT_UTC);
});

test("freezes the public catalog and nested records", () => {
  assert.ok(Object.isFrozen(SOURCES) && Object.isFrozen(PHASES) && Object.isFrozen(COMPONENTS) && Object.isFrozen(INQUIRY_FIELDS));
  assert.ok(SOURCES.every((item) => Object.isFrozen(item)));
  assert.ok(PHASES.every((item) => Object.isFrozen(item) && Object.isFrozen(item.aliases)));
  assert.ok(COMPONENTS.every((item) => Object.isFrozen(item) && Object.isFrozen(item.publicExamples)));
});

test("lists seven distinct, attributable official source pages", () => {
  assert.equal(SOURCES.length, 7);
  assert.equal(new Set(SOURCES.map((item) => item.id)).size, 7);
  assert.equal(new Set(SOURCES.map((item) => item.url)).size, 7);
  for (const source of SOURCES) {
    assert.match(source.url, /^https:\/\/www\.shconque\.com\/a\//);
    assert.ok(source.title.length > 8);
    assert.ok(source.scope.length > 20);
  }
});

test("resolves source ids and rejects unknown sources", () => {
  assert.equal(getSource(" overview ").url, "https://www.shconque.com/a/p-621523441");
  assert.equal(listSources("rotary").some((item) => item.id === "rotary-interface"), true);
  assert.equal(listSources("").length, SOURCES.length);
  assert.throws(() => getSource("missing"), /Unknown source/);
});

test("keeps three qualitative conveying modes without normalizing conflicting numeric ranges", () => {
  assert.deepEqual(PHASES.map((item) => item.id), ["dilute", "strand", "dense"]);
  assert.deepEqual(PHASES.map((item) => item.labelZh), ["稀相", "中间相", "密相"]);
  assert.doesNotMatch(JSON.stringify(PHASES), /\d/);
  assert.match(MODE_NOTICE.numericBoundary, /not merged/i);
});

test("resolves phase names, aliases, and the published terminology variance", () => {
  assert.equal(getPhase("dilute-phase").id, "dilute");
  assert.equal(getPhase("中间相").id, "strand");
  assert.equal(getPhase("two phase").id, "strand");
  assert.equal(getPhase("dense_phase").id, "dense");
  assert.throws(() => getPhase("unknown"), /Unknown phase/);
});

test("links every phase, component, and checklist item to known source ids", () => {
  const known = new Set(SOURCES.map((item) => item.id));
  for (const group of [PHASES, COMPONENTS, INQUIRY_FIELDS]) {
    assert.ok(group.every((item) => item.sourceIds.length > 0 && item.sourceIds.every((id) => known.has(id))));
  }
});

test("describes six public system scope blocks without importing deduster brands", () => {
  assert.deepEqual(COMPONENTS.map((item) => item.id), ["gas-source", "feeding", "pipeline", "terminal-separation", "storage-blending", "instrumentation"]);
  const text = JSON.stringify(COMPONENTS);
  assert.doesNotMatch(text, /除粉器|Pelletron|DeDuster/);
  assert.match(text, /Terminal separation and dust control/);
});

test("publishes eight unique inquiry fields and a matching blank template", () => {
  assert.equal(INQUIRY_FIELDS.length, 8);
  assert.equal(new Set(INQUIRY_FIELDS.map((item) => item.key)).size, 8);
  assert.deepEqual(Object.keys(createTemplate()), INQUIRY_FIELDS.map((item) => item.key));
  assert.ok(Object.values(createTemplate()).every((value) => value === ""));
});

test("classifies missing, unresolved, and provided values", () => {
  assert.equal(classifyValue(null), "missing");
  assert.equal(classifyValue("  "), "missing");
  assert.equal(classifyValue([]), "missing");
  assert.equal(classifyValue({}), "missing");
  assert.equal(classifyValue({ a: "", b: null }), "missing");
  assert.equal(classifyValue("unknown"), "unresolved");
  assert.equal(classifyValue("待确认"), "unresolved");
  assert.equal(classifyValue({ a: "", b: "TBD" }), "unresolved");
  assert.equal(classifyValue({ a: "filled", b: "" }), "provided");
});

test("treats zero, false, and ordinary non-empty values as present statements", () => {
  assert.equal(classifyValue(0), "provided");
  assert.equal(classifyValue(false), "provided");
  assert.equal(classifyValue([0]), "provided");
  assert.equal(classifyValue("a supplied statement"), "provided");
});

test("audits a complete illustrative inquiry without mistaking presence for adequacy", () => {
  const audit = auditInquiry(sample);
  assert.equal(audit.summary.provided, 8);
  assert.equal(audit.summary.missing, 0);
  assert.equal(audit.summary.unresolved, 0);
  assert.equal(audit.summary.allFieldsPopulated, true);
  assert.match(audit.summary.note, /does not mean/);
  assert.equal(audit.scope, "presence-and-provenance brief; no engineering calculation or adequacy judgement");
});

test("reports partial, unresolved, and absent fields as gaps", () => {
  const audit = auditInquiry({ material_identity: "sample", target_capacity: "unknown" });
  assert.equal(audit.summary.provided, 1);
  assert.equal(audit.summary.unresolved, 1);
  assert.equal(audit.summary.missing, 6);
  assert.deepEqual(audit.gaps.map((item) => item.key), ["material_behavior", "target_capacity", "route_geometry", "available_gas_supply", "conveying_state_target", "safety_environment", "interfaces_acceptance"]);
  assert.equal("value" in audit.gaps.find((item) => item.key === "target_capacity"), false);
});

test("does not mutate inquiry input and rejects non-object input", () => {
  const input = { material_identity: "Example only" };
  const before = JSON.stringify(input);
  auditInquiry(input);
  assert.equal(JSON.stringify(input), before);
  assert.throws(() => auditInquiry([]), /Inquiry must be a JSON object/);
  assert.throws(() => auditInquiry("text"), /Inquiry must be a JSON object/);
});

test("builds a source-attached brief and markdown without a scoring claim", () => {
  const brief = buildBrief(sample);
  assert.equal(brief.kind, "sce-pneumatic-conveying-public-reference-brief");
  assert.equal(brief.sourceWebsite, "https://www.shconque.com/");
  assert.equal(brief.sources.length, SOURCES.length);
  assert.ok(brief.boundary.some((line) => /No pneumatic conveying calculation/.test(line)));
  const markdown = renderMarkdownBrief(brief);
  assert.match(markdown, /SCE pneumatic conveying public-reference brief/);
  assert.match(markdown, /www\.shconque\.com/);
  assert.match(markdown, /not an adequacy score/i);
  assert.equal((markdown.match(/\[x\]/g) || []).length, 8);
});

test("rejects an arbitrary object in the markdown renderer", () => {
  assert.throws(() => renderMarkdownBrief({ kind: "other" }), /Expected a brief/);
});
