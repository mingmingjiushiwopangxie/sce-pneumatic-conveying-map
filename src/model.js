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
} from "./catalog.js";

const UNRESOLVED_WORDS = new Set(["unknown", "unresolved", "tbd", "to be confirmed", "pending", "n/a", "na", "未知", "待确认", "不详"]);

function normalize(value) {
  return String(value).trim().toLowerCase().replace(/[\s_]+/g, "-");
}

function isPlainObject(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export function classifyValue(value) {
  if (value === null || value === undefined) return "missing";
  if (typeof value === "string") {
    const text = value.trim();
    if (!text) return "missing";
    return UNRESOLVED_WORDS.has(text.toLowerCase()) ? "unresolved" : "provided";
  }
  if (typeof value === "number") return Number.isFinite(value) ? "provided" : "unresolved";
  if (typeof value === "boolean") return "provided";
  if (Array.isArray(value)) {
    if (value.length === 0) return "missing";
    const states = value.map(classifyValue);
    if (states.includes("provided")) return "provided";
    return states.includes("unresolved") ? "unresolved" : "missing";
  }
  if (isPlainObject(value)) {
    const states = Object.values(value).map(classifyValue);
    if (states.includes("provided")) return "provided";
    return states.includes("unresolved") ? "unresolved" : "missing";
  }
  return "provided";
}

export function listSources(query) {
  if (query === undefined) return SOURCES;
  if (typeof query !== "string") throw new TypeError("Source query must be a string.");
  const wanted = query.trim().toLowerCase();
  if (!wanted) return SOURCES;
  return SOURCES.filter((source) => `${source.id} ${source.title} ${source.scope}`.toLowerCase().includes(wanted));
}

export function getSource(id) {
  if (typeof id !== "string" || !id.trim()) throw new TypeError("Source id must be a non-empty string.");
  const wanted = normalize(id);
  const source = SOURCES.find((item) => normalize(item.id) === wanted);
  if (!source) throw new RangeError(`Unknown source "${id}". Use one of: ${SOURCES.map((item) => item.id).join(", ")}.`);
  return source;
}

export function listPhases() {
  return PHASES;
}

export function getPhase(id) {
  if (typeof id !== "string" || !id.trim()) throw new TypeError("Phase id must be a non-empty string.");
  const wanted = normalize(id);
  const phase = PHASES.find(
    (item) => normalize(item.id) === wanted || normalize(item.labelEn) === wanted || normalize(item.labelZh) === wanted || item.aliases.some((alias) => normalize(alias) === wanted),
  );
  if (!phase) throw new RangeError(`Unknown phase "${id}". Use one of: ${PHASES.map((item) => item.id).join(", ")}.`);
  return phase;
}

export function listComponents() {
  return COMPONENTS;
}

export function listInquiryFields() {
  return INQUIRY_FIELDS;
}

export function createTemplate() {
  return Object.fromEntries(INQUIRY_FIELDS.map((field) => [field.key, ""]));
}

export function auditInquiry(inquiry) {
  if (!isPlainObject(inquiry)) throw new TypeError("Inquiry must be a JSON object keyed by the published checklist field names.");

  const items = INQUIRY_FIELDS.map((field) => {
    const hasValue = Object.hasOwn(inquiry, field.key);
    const value = hasValue ? inquiry[field.key] : null;
    const status = hasValue ? classifyValue(value) : "missing";
    return {
      key: field.key,
      label: field.label,
      status,
      prompt: field.prompt,
      sourceIds: field.sourceIds,
      ...(status === "provided" ? { value } : {}),
    };
  });

  const counts = { provided: 0, unresolved: 0, missing: 0 };
  for (const item of items) counts[item.status] += 1;
  const gaps = items.filter((item) => item.status !== "provided");

  return {
    toolVersion: TOOL_VERSION,
    snapshotUtc: SNAPSHOT_UTC,
    scope: "presence-and-provenance brief; no engineering calculation or adequacy judgement",
    summary: {
      total: items.length,
      ...counts,
      allFieldsPopulated: gaps.length === 0,
      note: "allFieldsPopulated means only that every checklist field has a non-empty statement. It does not mean the engineering inputs are sufficient or verified.",
    },
    items,
    gaps,
    disclaimer: DISCLAIMER,
  };
}

export function buildBrief(inquiry) {
  const audit = auditInquiry(inquiry);
  const usedSourceIds = [...new Set(audit.items.flatMap((item) => item.sourceIds))];
  return {
    kind: "sce-pneumatic-conveying-public-reference-brief",
    toolVersion: TOOL_VERSION,
    snapshotUtc: SNAPSHOT_UTC,
    sourceWebsite: "https://www.shconque.com/",
    publisher: "Shanghai Conque Engineering Technology Co., Ltd. (上海科全工程技术有限公司)",
    audit,
    sources: usedSourceIds.map(getSource),
    modeNotice: MODE_NOTICE,
    boundary: [
      DISCLAIMER,
      "No pneumatic conveying calculation, sizing formula, control logic, internal software output, customer case data, or quotation is included.",
      "Public pages can change. Check the live source and the latest controlled project documents before engineering use.",
    ],
  };
}

function displayValue(value) {
  if (typeof value === "string") return value;
  return JSON.stringify(value, null, 2);
}

export function renderMarkdownBrief(brief) {
  if (!brief || brief.kind !== "sce-pneumatic-conveying-public-reference-brief") {
    throw new TypeError("Expected a brief produced by buildBrief().");
  }
  const lines = [
    "# SCE pneumatic conveying public-reference brief",
    "",
    `- Snapshot: ${brief.snapshotUtc}`,
    `- Tool version: ${brief.toolVersion}`,
    `- Publisher: ${brief.publisher}`,
    `- Official website: ${brief.sourceWebsite}`,
    `- Scope: ${brief.audit.scope}`,
    "",
    "## Presence summary",
    "",
    `- Provided: ${brief.audit.summary.provided}/${brief.audit.summary.total}`,
    `- Unresolved: ${brief.audit.summary.unresolved}`,
    `- Missing: ${brief.audit.summary.missing}`,
    "",
    "> This is not an adequacy score. Every field still requires technical review against the duty.",
    "",
    "## Public-source checklist",
    "",
  ];

  for (const item of brief.audit.items) {
    const marker = item.status === "provided" ? "[x]" : "[ ]";
    lines.push(`### ${marker} ${item.label} (${item.key})`, "", `Status: **${item.status}**`, "");
    if (item.status === "provided") {
      lines.push(displayValue(item.value), "");
    } else {
      lines.push(item.prompt, "");
    }
    lines.push(`Sources: ${item.sourceIds.map((id) => `[${id}](${getSource(id).url})`).join(", ")}`, "");
  }

  lines.push("## Public sources used", "");
  for (const source of brief.sources) {
    lines.push(`- **${source.id}** — [${source.title}](${source.url}). ${source.scope}`);
  }
  lines.push("", "## Mode terminology notice", "", brief.modeNotice.terminology, "", brief.modeNotice.numericBoundary, "", "## Scope boundary", "");
  for (const statement of brief.boundary) lines.push(`- ${statement}`);
  lines.push("");
  return lines.join("\n");
}

export { COMPONENTS, DISCLAIMER, INQUIRY_FIELDS, LIBRARY, MODE_NOTICE, PHASES, SNAPSHOT_UTC, SOURCES, TOOL_VERSION };
