# Data dictionary

## Sources

Each `SOURCES` record has `id`, `url`, `title`, and `scope`. All captured URLs use the public `https://www.shconque.com/a/` route.

## Phases

Each `PHASES` record has a canonical `id`, Chinese and English labels, normalized aliases, four qualitative descriptors (`solidsLoading`, `conveyingVelocity`, `pressurePattern`, `materialState`), a short `publicFit`, and `sourceIds`. No numeric engineering value is stored in a phase record.

## Components

Each `COMPONENTS` record names a public system scope block, its role, publicly listed example equipment categories, and supporting source IDs.

## Inquiry fields

Each `INQUIRY_FIELDS` record has a stable JSON key, display label, neutral prompt, and source IDs. `createTemplate()` emits a blank object using those keys.

## Audit status

- `missing`: the key is absent, null, blank, or contains no populated children.
- `unresolved`: the only content is a recognised placeholder such as `unknown`, `TBD`, `待确认`, or a non-finite number.
- `provided`: at least one non-placeholder statement is present. This is a presence state only.

The summary never converts those counts into an engineering score. `allFieldsPopulated` only means that every checklist key has a statement.
