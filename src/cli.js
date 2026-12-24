import { readFileSync } from "node:fs";

import {
  DISCLAIMER,
  LIBRARY,
  MODE_NOTICE,
  SNAPSHOT_UTC,
  TOOL_VERSION,
  buildBrief,
  createTemplate,
  getPhase,
  getSource,
  listComponents,
  listInquiryFields,
  listPhases,
  listSources,
  renderMarkdownBrief,
} from "./model.js";

const HELP = `sce-conveying-map ${TOOL_VERSION}

Source-backed public reference and inquiry-brief generator for pneumatic conveying systems.
It does not calculate, size, select, approve, or certify a system.

Usage:
  sce-conveying-map sources [query] [--json]
  sce-conveying-map source <id> [--json]
  sce-conveying-map phases [id] [--json]
  sce-conveying-map components [--json]
  sce-conveying-map checklist [--json]
  sce-conveying-map template
  sce-conveying-map brief <inquiry.json|-> [--json]
  sce-conveying-map snapshot [--json]
  sce-conveying-map --help | --version
`;

function emitJson(io, value) {
  io.stdout(JSON.stringify(value, null, 2));
}

function parseFlags(args) {
  const positional = [];
  let json = false;
  for (const arg of args) {
    if (arg === "--json") json = true;
    else positional.push(arg);
  }
  return { positional, json };
}

function sourceLine(source) {
  return `${source.id}\t${source.url}\n  ${source.scope}`;
}

function phaseText(phase) {
  return [
    `${phase.id}: ${phase.labelZh} / ${phase.labelEn}`,
    `  solids loading: ${phase.solidsLoading}`,
    `  conveying velocity: ${phase.conveyingVelocity}`,
    `  pressure pattern: ${phase.pressurePattern}`,
    `  material state: ${phase.materialState}`,
    `  public fit: ${phase.publicFit}`,
    `  sources: ${phase.sourceIds.join(", ")}`,
  ].join("\n");
}

function readInquiry(path) {
  const text = path === "-" ? readFileSync(0, "utf8") : readFileSync(path, "utf8");
  const parsed = JSON.parse(text);
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new TypeError("Inquiry JSON must be an object.");
  }
  return parsed;
}

export function run(argv, io = { stdout: console.log, stderr: console.error }) {
  const [command = "--help", ...rest] = argv;
  const { positional, json } = parseFlags(rest);

  try {
    if (command === "--help" || command === "-h" || command === "help") {
      io.stdout(HELP.trimEnd());
      return 0;
    }
    if (command === "--version" || command === "-v" || command === "version") {
      io.stdout(TOOL_VERSION);
      return 0;
    }
    if (command === "sources") {
      const sources = listSources(positional[0]);
      if (json) emitJson(io, sources);
      else io.stdout(sources.map(sourceLine).join("\n\n"));
      return 0;
    }
    if (command === "source") {
      if (positional.length !== 1) throw new TypeError("Usage: sce-conveying-map source <id>");
      const source = getSource(positional[0]);
      if (json) emitJson(io, source);
      else io.stdout(`${source.id}\n${source.title}\n${source.url}\n${source.scope}`);
      return 0;
    }
    if (command === "phases") {
      const phases = positional[0] ? [getPhase(positional[0])] : listPhases();
      if (json) emitJson(io, phases.length === 1 ? phases[0] : phases);
      else io.stdout(phases.map(phaseText).join("\n\n"));
      return 0;
    }
    if (command === "components") {
      const items = listComponents();
      if (json) emitJson(io, items);
      else io.stdout(items.map((item) => `${item.id}: ${item.labelZh} / ${item.labelEn}\n  ${item.role}\n  public examples: ${item.publicExamples.join("; ")}\n  sources: ${item.sourceIds.join(", ")}`).join("\n\n"));
      return 0;
    }
    if (command === "checklist") {
      const items = listInquiryFields();
      if (json) emitJson(io, items);
      else io.stdout(items.map((item, index) => `${index + 1}. ${item.key}\n   ${item.label}\n   ${item.prompt}\n   sources: ${item.sourceIds.join(", ")}`).join("\n\n"));
      return 0;
    }
    if (command === "template") {
      io.stdout(JSON.stringify(createTemplate(), null, 2));
      return 0;
    }
    if (command === "snapshot") {
      const value = { toolVersion: TOOL_VERSION, snapshotUtc: SNAPSHOT_UTC, disclaimer: DISCLAIMER, modeNotice: MODE_NOTICE, sources: LIBRARY.sources.length };
      if (json) emitJson(io, value);
      else io.stdout(`tool=${TOOL_VERSION}\nsnapshot=${SNAPSHOT_UTC}\nsources=${value.sources}\n${DISCLAIMER}`);
      return 0;
    }
    if (command === "brief") {
      if (positional.length !== 1) throw new TypeError("Usage: sce-conveying-map brief <inquiry.json|-> [--json]");
      const brief = buildBrief(readInquiry(positional[0]));
      if (json) emitJson(io, brief);
      else io.stdout(renderMarkdownBrief(brief).trimEnd());
      return 0;
    }
    io.stderr(`Unknown command: ${command}\n\n${HELP.trimEnd()}`);
    return 2;
  } catch (error) {
    io.stderr(`Error: ${error.message}`);
    return 2;
  }
}
