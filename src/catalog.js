function deepFreeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const child of Object.values(value)) deepFreeze(child);
  }
  return value;
}

export const TOOL_VERSION = "1.0.0";
export const SNAPSHOT_UTC = "2026-12-24T03:27:59Z";

export const DISCLAIMER =
  "Editorial public-reference aid only. It checks whether discussion inputs are present; it does not calculate, size, select, approve, or certify a conveying system.";

export const SOURCES = deepFreeze([
  {
    id: "overview",
    url: "https://www.shconque.com/a/p-621523441",
    title: "气力输送系统总览（稀相、中间相与密相）",
    scope: "Bilingual overview of system composition, three conveying modes, and selection inputs.",
  },
  {
    id: "topic-map",
    url: "https://www.shconque.com/a/c-pneumatic-conveying-system",
    title: "气力输送系统｜稀相、密相与中间相选型",
    scope: "Topic map of modes, components, selection quantities, common failure symptoms, and questions.",
  },
  {
    id: "system-notes",
    url: "https://www.shconque.com/a/pneumatic-conveying-system",
    title: "气力输送系统：稀相、中间相与密相",
    scope: "System notes on conveying states, arrangement choices, pipe routing, and application questions.",
  },
  {
    id: "supplier-scope",
    url: "https://www.shconque.com/a/shanghai-pneumatic-conveying-supplier",
    title: "上海气力输送系统供应商怎么选？石化化工项目的 7 项核对",
    scope: "Public discussion of responsibility boundaries, project inputs, evidence, and acceptance.",
  },
  {
    id: "rotary-interface",
    url: "https://www.shconque.com/a/pneumatic-conveying-rotary-valve-selection",
    title: "气力输送旋转阀怎么选？先按压差分档，再用 6 个可核实问题筛厂家",
    scope: "Public account of rotary-valve interface questions in pneumatic conveying.",
  },
  {
    id: "strand-definition",
    url: "https://www.shconque.com/a/n-622035756",
    title: "中间相气力输送（STRANDPHASE）是什么：定义、原理与拉丝控制",
    scope: "Definition and qualitative distinction of strand-phase conveying; this package uses only the definition and mode boundary.",
  },
  {
    id: "dense-definition",
    url: "https://www.shconque.com/a/n-622041202",
    title: "密相输送系统全解析：原理、关键参数与供料方式选型",
    scope: "Definition and qualitative comparison of dense-phase conveying; numerical design guidance is intentionally outside this package.",
  },
]);

export const PHASES = deepFreeze([
  {
    id: "dilute",
    labelZh: "稀相",
    labelEn: "Dilute phase",
    aliases: ["dilute", "dilute-phase", "稀相"],
    solidsLoading: "low",
    conveyingVelocity: "high",
    pressurePattern: "positive- or negative-pressure arrangement; low differential-pressure characteristic",
    materialState: "particles are carried in suspension by the gas stream",
    publicFit: "free-flowing powders or pellets over short-to-medium distance and multi-point distribution",
    sourceIds: ["overview", "topic-map", "system-notes"],
  },
  {
    id: "strand",
    labelZh: "中间相",
    labelEn: "Strand phase",
    aliases: ["strand", "strand-phase", "middle-phase", "two-phase", "中间相", "两相"],
    solidsLoading: "medium",
    conveyingVelocity: "medium",
    pressurePattern: "medium differential-pressure characteristic",
    materialState: "a continuous strand moves at low speed along the lower part of the pipe",
    publicFit: "pellet duties where a middle regime between dilute suspension and dense plug flow is being discussed",
    sourceIds: ["overview", "topic-map", "strand-definition"],
  },
  {
    id: "dense",
    labelZh: "密相",
    labelEn: "Dense phase",
    aliases: ["dense", "dense-phase", "密相"],
    solidsLoading: "high",
    conveyingVelocity: "low",
    pressurePattern: "higher differential pressure; requires a suitable high-pressure gas source",
    materialState: "material moves as plugs, dunes, or grouped masses rather than remaining fully suspended",
    publicFit: "longer-distance, abrasive, or friable duties where lower entrainment speed is the stated rationale",
    sourceIds: ["overview", "topic-map", "system-notes", "dense-definition"],
  },
]);

export const MODE_NOTICE = deepFreeze({
  terminology:
    "The public site uses the Chinese term 中间相 and the English labels Strand phase or Two-Phase on different pages. This tool keeps strand as the canonical id and records the other labels as aliases.",
  numericBoundary:
    "Public pages present different example or typical ranges for velocity, pressure, and solids loading. Those ranges are not merged here. The pages themselves state that actual values depend on material properties, layout, and verification for the duty.",
});

export const COMPONENTS = deepFreeze([
  {
    id: "gas-source",
    labelZh: "气源",
    labelEn: "Gas supply",
    role: "Supplies the conveying gas stream after the arrangement and pressure class are defined.",
    publicExamples: ["Roots blower", "screw compressor", "vacuum pump or nitrogen station where applicable"],
    sourceIds: ["overview", "topic-map", "system-notes"],
  },
  {
    id: "feeding",
    labelZh: "供料装置",
    labelEn: "Feeding device",
    role: "Introduces material into the line and, in pressure service, separates the supply side from the conveying line.",
    publicExamples: ["rotary valve", "blow tank or sending vessel", "venturi or pickup nozzle in applicable arrangements"],
    sourceIds: ["overview", "topic-map", "system-notes"],
  },
  {
    id: "pipeline",
    labelZh: "输送管道、弯头与分路",
    labelEn: "Pipeline, bends, and diversion",
    role: "Defines the route and carries the material; route geometry and bends are public discussion topics for wear and flow stability.",
    publicExamples: ["straight pipe", "bends", "diverting valves", "booster points where applicable"],
    sourceIds: ["topic-map", "system-notes", "overview"],
  },
  {
    id: "terminal-separation",
    labelZh: "末端分离与除尘",
    labelEn: "Terminal separation and dust control",
    role: "Separates conveyed material from the gas and manages the terminal dust load.",
    publicExamples: ["cyclone separator", "filter separator", "bag filter", "receiving hopper"],
    sourceIds: ["overview", "topic-map", "system-notes"],
  },
  {
    id: "storage-blending",
    labelZh: "料仓与掺混",
    labelEn: "Storage and blending",
    role: "Receives, stores, homogenizes, blends, or samples material at the destination.",
    publicExamples: ["product silo", "homogenizing silo", "blending system", "sampler"],
    sourceIds: ["overview"],
  },
  {
    id: "instrumentation",
    labelZh: "仪表与控制",
    labelEn: "Instrumentation and controls",
    role: "Monitors pressure, level, and gas quantity and supports the project's agreed monitoring and interlock scope.",
    publicExamples: ["pressure monitoring", "level monitoring", "gas-quantity monitoring", "interlock scope to be agreed"],
    sourceIds: ["overview", "topic-map", "system-notes"],
  },
]);

export const INQUIRY_FIELDS = deepFreeze([
  {
    key: "material_identity",
    label: "Material identity and primary properties",
    prompt: "State the material form, particle-size information, bulk density, and any other primary property already available.",
    sourceIds: ["overview", "topic-map", "supplier-scope"],
  },
  {
    key: "material_behavior",
    label: "Material sensitivity and handling behavior",
    prompt: "Record moisture or stickiness, flowability observations, friability, abrasiveness, and electrostatic or oxidation sensitivity where relevant.",
    sourceIds: ["topic-map", "system-notes", "overview"],
  },
  {
    key: "target_capacity",
    label: "Target capacity and operating pattern",
    prompt: "State the required mass throughput and whether the process is continuous, batch, or intermittent.",
    sourceIds: ["overview", "supplier-scope", "dense-definition"],
  },
  {
    key: "route_geometry",
    label: "Route geometry and points",
    prompt: "Describe horizontal and vertical distance, bend count or layout, feed points, discharge points, and any site constraints.",
    sourceIds: ["topic-map", "system-notes", "supplier-scope"],
  },
  {
    key: "available_gas_supply",
    label: "Available gas supply and treatment",
    prompt: "State available gas type, pressure and quantity, and known drying, dew-point, filtration, or inert-gas requirements and limits.",
    sourceIds: ["overview", "topic-map", "system-notes"],
  },
  {
    key: "conveying_state_target",
    label: "Candidate conveying state or observations",
    prompt: "State the candidate mode as a hypothesis or describe observed symptoms. Treat the mode as unconfirmed until verified for the actual material and duty.",
    sourceIds: ["overview", "strand-definition", "dense-definition"],
  },
  {
    key: "safety_environment",
    label: "Safety, explosion-protection, and environment",
    prompt: "State applicable dust or gas explosion-protection questions and whether nitrogen or a closed-loop arrangement is being considered.",
    sourceIds: ["overview", "supplier-scope"],
  },
  {
    key: "interfaces_acceptance",
    label: "Responsibility boundary, interfaces, and acceptance",
    prompt: "Clarify who owns each scope, control and interlock interfaces, documentation, inspection or FAT/SAT expectations, and acceptance evidence.",
    sourceIds: ["supplier-scope", "rotary-interface"],
  },
]);

export const LIBRARY = deepFreeze({
  toolVersion: TOOL_VERSION,
  snapshotUtc: SNAPSHOT_UTC,
  disclaimer: DISCLAIMER,
  sources: SOURCES,
  phases: PHASES,
  modeNotice: MODE_NOTICE,
  components: COMPONENTS,
  inquiryFields: INQUIRY_FIELDS,
});
