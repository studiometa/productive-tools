# Changelog

All notable changes to this project will be documented in this file. Each pull request adds a fragment in `.changelog/`; the Release workflow folds them in here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 0.10.22 - 2026-12-26

### Added

- **MCP**: Log the Productive user ID of each `run_script` call on stderr, without the token or the script ([#209])

[#209]: https://github.com/studiometa/productive-tools/pull/209

## 0.10.21 - 2026-12-24

### Security

- **MCP**: Check the credentials against the Productive API before `run_script` runs a script ([#208])

[#208]: https://github.com/studiometa/productive-tools/pull/208

## 0.10.20 - 2026-11-16

### Dependencies

- Update dependency zod to v4.6.6 [SECURITY] ([#196])

[#196]: https://github.com/studiometa/productive-tools/pull/196

## 0.10.19 - 2026-10-13

### Changed

- **CI**: Replace the `## [Unreleased]` section with `.changelog/` fragments checked on pull requests by `weareikko/changelog`, and release each merge into `main` with a `Release` workflow that bumps the version from the fragments, folds them into `CHANGELOG.md`, tags and publishes ([#187])

### Security

- **MCP**: Update `@modelcontextprotocol/sdk` to 1.32.1 (GHSA-6qxp-vccf-f47h) ([#188])
- **MCP**: Update `hono` to 4.13.13 (GHSA-rv63-4mwf-qqc2, GHSA-wgpf-jwqj-8h8p, GHSA-88fw-hqm2-52qc, GHSA-wwfh-h76j-fc44, GHSA-j6c9-x7qj-28xf, GHSA-xgm2-5f3f-mvvc, GHSA-hvrm-45r6-mjfj, GHSA-w62v-xxxg-mg59, GHSA-8j4g-w8fx-2239, GHSA-f23p-vx2j-j53r, GHSA-79qm-7rj5-m7r9, GHSA-54fx-42gc-7vw4, GHSA-gqvv-2mrq-wpjv, GHSA-g6gw-c38x-mqfc, GHSA-crvj-82cr-hjcx, GHSA-hxh3-vqpv-xpqv) and `@hono/node-server` to 2.1.4 (GHSA-frvp-7c67-39w9), and remove their `overrides` ([#188])
- **MCP**: Update `proxy-addr` to 2.0.8 (GHSA-jqcg-44mw-7w3h), `body-parser` to 2.3.0 (GHSA-v422-hmwv-36x6), `qs` to 6.16.0 (GHSA-x5fp-wj9c-mxmx, GHSA-4mjr-xmp4-gh2g), `ip-address` to 10.7.3 (GHSA-mwp4-54f8-5fhr, GHSA-4xrf-jv44-h6hh, GHSA-22jq-vg5j-6vgg, GHSA-rpw4-54j3-4h4q, GHSA-2vr4-cq9g-pvrc, GHSA-j6r3-76f7-8jcv, GHSA-h3mg-xc3c-68pw) and `fast-uri` to 3.1.8 (GHSA-v2hh-gcrm-f6hx, GHSA-7p8r-x3mc-p8w7, GHSA-f65p-4m7j-42xc, GHSA-fph4-wmhf-6fwf, GHSA-jqff-g426-hqxp, GHSA-4c8g-83qw-93j6, GHSA-qw65-cvwx-89v3, GHSA-hrr3-gc8f-f4qj) ([#188])
- **Dev**: Update `oxfmt` to 0.67.0 for `tinypool` 2.1.2 (GHSA-5gmw-xhrv-c9v3, GHSA-85c8-ppgw-ccpr), `lint-staged` to 16.4.0 to drop `braces` (GHSA-vfj7-8cjw-p6xm), `vitest` to 4.1.11 (GHSA-82fw-gwwq-j7x9), `postcss` to 8.5.29 (GHSA-fxqj-rqcc-2cmp, GHSA-r28c-9q8g-f849), `nanoid` to 3.3.20 (GHSA-28wg-ghj8-5hjv, GHSA-2v37-7h3g-55p8) and `source-map-js` to 1.2.2 (GHSA-68fv-2mgg-jv7q) ([#188])

[#187]: https://github.com/studiometa/productive-tools/pull/187
[#188]: https://github.com/studiometa/productive-tools/pull/188

## [0.10.18] - 2026.09.30

### Added

- **MCP**: Add a read-only `productive_read` tool (`readOnlyHint: true`) for clients that gate tools on annotations ([#185])

### Changed

- **MCP**: Record `discussions resolve` and any action that is not a known read in `run_script` dry-run mode instead of running it ([#185])
- **CI**: Fix Semgrep security findings: pin GitHub Actions to commit SHAs and add a Renovate minimum release age ([#186])

[0.10.18]: https://github.com/studiometa/productive-tools/compare/0.10.17...0.10.18
[#185]: https://github.com/studiometa/productive-tools/pull/185
[#186]: https://github.com/studiometa/productive-tools/pull/186

## [0.10.17] - 2026.06.10

### Changed

- **MCP**: Clarify the `run_script` scripting docs (served by `search_docs`) — the injected `productive` client returns flattened records and `list` returns `{ data, meta }` (use `meta.total_count`); read field keys directly (`id`, `name`, `number`) rather than JSON:API `.type`/`.attributes`, and bound large queries with `opts` like `{ per_page: 50 }` ([#183])

[0.10.17]: https://github.com/studiometa/productive-tools/compare/0.10.16...0.10.17
[#183]: https://github.com/studiometa/productive-tools/pull/183

## [0.10.16] - 2026.06.10

### Added

- **MCP**: Allow `run_script` to be delegated to a separate runner so script execution (memory/CPU/OOM) is isolated from the main server. When `PRODUCTIVE_MCP_RUN_RUNNER_URL` is set, the front forwards a stateless `{ code, args, flags, dry_run, credentials }` POST to the runner and relays its `ToolResult`; otherwise it runs locally as before. Adds a token-gated `/run` endpoint (`PRODUCTIVE_MCP_RUN_RUNNER_TOKEN`) on the HTTP transport. The contract is infrastructure-agnostic and load-balancer-ready (stateless, must not be proxy-retried since non-dry-run scripts can mutate) ([#182])

[0.10.16]: https://github.com/studiometa/productive-tools/compare/0.10.15...0.10.16
[#182]: https://github.com/studiometa/productive-tools/pull/182

## [0.10.15] - 2026.06.10

### Added

- **MCP**: Add a sandboxed `run_script` tool that runs agent-authored JavaScript/TypeScript in a QuickJS WASM isolate with no direct network or filesystem access — Productive API access is provided through an injected `productive`/`api` client whose calls are executed on the host and re-enter the same validated, rate-limited tool pipeline, with `args`/`flags` inputs, `dry_run` mutation recording, and memory/CPU/wall-clock/API-call/output limits. Results are returned as MCP `structuredContent` (with a declared `outputSchema`) plus a Markdown rendering in the text block — `output.table`/`csv`/`json` become Markdown tables and fenced code blocks. Disabled unless `PRODUCTIVE_MCP_ENABLE_RUN=true` ([ceb3579], [#180])
- **MCP**: Add a single global `search_docs` tool for documentation discovery across everything the server exposes, over one shared index: no query returns a cross-domain table of contents; a query returns ranked matches across resources (drill in via `action=help`), raw API endpoints (drill in via `api_read describe`), and the run_script scripting API (full sections returned inline). Also adds `productive` `action=help` with a `query` for cross-resource search and `api_read` `search="<term>"` to discover endpoints by keyword (path now optional). Supersedes the separate `run_script_search_docs` tool, whose content is now part of `search_docs` ([#181])

[0.10.15]: https://github.com/studiometa/productive-tools/compare/0.10.14...0.10.15
[#180]: https://github.com/studiometa/productive-tools/pull/180
[#181]: https://github.com/studiometa/productive-tools/pull/181
[ceb3579]: https://github.com/studiometa/productive-tools/commit/ceb3579

## [0.10.14] - 2026.06.09

### Fixed

- **CLI**: Make the `@studiometa/productive-cli`, `.../script` and `@studiometa/productive-sdk` packages resolvable from `productive run` scripts that live outside any `node_modules` tree (e.g. `~/Downloads`) — the wrapper now registers an ESM resolve hook mapping those bare specifiers to the CLI's installed copies before importing the script, instead of failing with `ERR_MODULE_NOT_FOUND` ([182c653], [#179])

[0.10.14]: https://github.com/studiometa/productive-tools/compare/0.10.13...0.10.14
[182c653]: https://github.com/studiometa/productive-tools/commit/182c653
[#179]: https://github.com/studiometa/productive-tools/pull/179

## [0.10.13] - 2026.06.03

### Changed

- **API**: Route every list/get method through a shared `buildListQuery(ListParams)` helper (both now exported) so the common query params forward by construction and no method can silently drop one ([ebe09eb], [#175])
- **Core**: Add a `buildListParams()` helper spread into every list executor, and promote `DEFAULT_PAGE_SIZE` to `@studiometa/productive-api` as the single cross-package default ([513ea65], [#175])
- **SDK**: Alias every collection's `*ListOptions` to the shared `BaseListOptions` so the fluent builder and the option types can no longer drift apart ([eddfaa5], [#175])
- **SDK**: Collapse the 13 identical `*GetOptions` interfaces into a shared, exported `IncludeOptions` type (the `include` half of `BaseListOptions`) ([a129c6e], [#175])
- **SDK**: Remove the unused `createIterator` helper from `BaseCollection` — dead code that still hardcoded the pre-consolidation page size of 200 ([1866110], [#175])
- **API**: Index each `included` array once (memoized by reference) instead of re-scanning it with `Array.find` per relationship, so resolving sideloads while formatting a list is O(records) rather than O(records × includes) ([82c6136], [#175])
- **API/MCP**: Extract `applyIncluded()` and `withIncluded()` so the sideloaded-include threading lives in one place per package instead of being copy-pasted across the eight API formatters and sixteen MCP wrappers ([1082df4], [#175])

### Fixed

- **API**: Forward the `include` query param in `getProjects`/`getProject` and the previously-affected `getPeople`/`getPerson`, `getServices`, `getCompanies`/`getCompany`, `getAttachments`/`getAttachment`, `getPages`/`getPage`, `getDiscussions`/`getDiscussion` and `getCustomFieldOptions` methods ([7a88366], [#175])
- **SDK**: Expose and forward `include` on the projects, people, services, companies, attachments, pages and discussions collections (list/get) plus `time.get()`, so included relationships such as `project.company` resolve consistently ([77177b1], [#175])
- **Core**: Forward `include` and return `included` from the projects, people, services, companies, attachments and time list/get executors — the MCP/CLI path silently dropped sideloads even when the include was validated as supported ([9433686], [#175])
- **Core**: Return `included` from the comments, bookings and timers list executors, which forwarded `include` but discarded the sideloaded resources ([9ff9682], [#175])
- **Core**: Forward `include` from the pages and discussions list/get executors, which returned an always-empty `included` because the param was never sent ([dbc5a0e], [#175])
- **API/SDK**: Add the `sort` param to `getServices`, `getComments`, `getAttachments`, `getActivities`, `getCustomFields` and `getCustomFieldOptions`, and declare `sort` on the matching SDK list options so `QueryBuilder.orderBy()` is no longer silently dropped ([36aa8a8], [#175])
- **SDK**: Add `timers.start()`/`timers.stop()` and `discussions.resolve()`/`discussions.reopen()`, which existed in every other layer but were missing from the SDK ([09844e9], [#175])
- **API/Core/SDK/CLI**: Support `end_date` when creating a deal — it was settable on update but silently unavailable on create ([d50575a], [#175])
- **SDK/Core**: Consolidate the default list page size to a shared `DEFAULT_PAGE_SIZE` (100); SDK `all()` iterators previously defaulted to 200 and two core executors to 25 ([93204e2], [#175])
- **API/MCP**: Resolve sideloaded `include` relationships into the formatted output — the `include` param was forwarded and the `included` array returned, but the CLI/MCP formatters discarded it, so `project.company` (and `person.company`, `service.deal`, `page.creator`, etc.) never surfaced for any resource except tasks/deals/comments/bookings; add a shared `resolveRelationships()` helper wired into the project/person/company/service/time-entry/page/discussion/attachment formatters ([519d8ca], [#175])
- **MCP**: Forward `include` in the `people` (get/me/list) and `services` list handlers, which never passed it to their executors, leaving the new include support unreachable from MCP for those two resources ([1b85cc1], [#175])
- **MCP**: Validate `include` values for the projects, people, companies, services, pages, discussions and attachments resources — a typo previously passed straight through to a raw API 400 instead of returning a helpful suggestion like every other resource ([3c8ae3d], [#175])
- **CLI**: Add `--include` to the projects, people, companies, services, pages, discussions and attachments list/get commands (via a shared `ctx.getInclude()`) and surface the resolved relationships in the output ([94802f7], [#175])
- **CLI**: Document `--end-date` in the `deals add` command help — it was wired into the handler but undiscoverable ([f607546], [#175])
- **Core**: Normalize a non-positive `page`/`perPage` (e.g. from `--size 0`) to the defaults in `buildListParams`, which previously forwarded an out-of-range 0 that `buildListQuery` then silently dropped ([2a9dde4], [#175])
- **CLI**: Forward script args through `productive run` via a `--` separator — the global arg parser previously stripped every `--flag` and misclassified slash-less tokens, so a script's `flags` was always `{}` and a positional after a slash-path crashed with `ERR_MODULE_NOT_FOUND`. Everything after `--` is now forwarded to the script verbatim while run-options stay before it, and `parseArgs` honors `--` as end-of-options so `--version`/`--help` after it reach the script instead of the CLI ([740a04c], [#178])

### Security

- **MCP**: Update `@modelcontextprotocol/sdk` and `h3` and refresh the lockfile to patched transitive versions, clearing 5 advisories (high `fast-uri` path traversal/host confusion, plus `hono`, `ip-address`, `express-rate-limit` and `qs`) ([7a0dedc], [#175])

[0.10.13]: https://github.com/studiometa/productive-tools/compare/0.10.12...0.10.13
[7a88366]: https://github.com/studiometa/productive-tools/commit/7a88366
[77177b1]: https://github.com/studiometa/productive-tools/commit/77177b1
[9433686]: https://github.com/studiometa/productive-tools/commit/9433686
[9ff9682]: https://github.com/studiometa/productive-tools/commit/9ff9682
[dbc5a0e]: https://github.com/studiometa/productive-tools/commit/dbc5a0e
[36aa8a8]: https://github.com/studiometa/productive-tools/commit/36aa8a8
[09844e9]: https://github.com/studiometa/productive-tools/commit/09844e9
[d50575a]: https://github.com/studiometa/productive-tools/commit/d50575a
[93204e2]: https://github.com/studiometa/productive-tools/commit/93204e2
[519d8ca]: https://github.com/studiometa/productive-tools/commit/519d8ca
[1b85cc1]: https://github.com/studiometa/productive-tools/commit/1b85cc1
[3c8ae3d]: https://github.com/studiometa/productive-tools/commit/3c8ae3d
[1866110]: https://github.com/studiometa/productive-tools/commit/1866110
[a129c6e]: https://github.com/studiometa/productive-tools/commit/a129c6e
[94802f7]: https://github.com/studiometa/productive-tools/commit/94802f7
[f607546]: https://github.com/studiometa/productive-tools/commit/f607546
[ebe09eb]: https://github.com/studiometa/productive-tools/commit/ebe09eb
[513ea65]: https://github.com/studiometa/productive-tools/commit/513ea65
[eddfaa5]: https://github.com/studiometa/productive-tools/commit/eddfaa5
[82c6136]: https://github.com/studiometa/productive-tools/commit/82c6136
[1082df4]: https://github.com/studiometa/productive-tools/commit/1082df4
[2a9dde4]: https://github.com/studiometa/productive-tools/commit/2a9dde4
[7a0dedc]: https://github.com/studiometa/productive-tools/commit/7a0dedc
[740a04c]: https://github.com/studiometa/productive-tools/commit/740a04c
[#175]: https://github.com/studiometa/productive-tools/pull/175
[#178]: https://github.com/studiometa/productive-tools/pull/178

## [0.10.12] - 2026.05.27

### Added

- **CLI**: Add `productive run` (alias `productive script`) command to execute JS/TS scripts with a pre-configured Productive SDK client injected automatically ([ff1e486], [#173])
- **CLI**: Export `@studiometa/productive-cli/script` subpath with `ScriptContext`, `ScriptOutput`, `ScriptSpinner` types and `createScriptOutput()` factory for testing scripts in isolation ([ff1e486], [#173])
- **CLI**: Add `@studiometa/productive-sdk` as a dependency so `productive run` can inject the SDK client into user scripts without additional installation ([ff1e486], [#173])
- **CLI**: Add parsed `flags` object to `ScriptContext` — named flags like `--from 2025-01-01 --mine` are parsed and available as `flags.from` and `flags.mine` alongside positional `args` ([c432a57], [#173])
- **CLI**: Add wrap-style `output.spinner(msg, asyncFn)` overload — spinner starts and auto-stops when the async task resolves or fails ([2de17c8], [#173])
- **CLI**: Enable `--enable-source-maps` in `productive run` subprocess so TypeScript stack traces show original line numbers from the stripped output ([f1074c2], [#173])
- **CLI**: Add `--dry-run` flag to `productive run` — intercepts mutating API calls (POST/PATCH/PUT/DELETE) via a `globalThis.fetch` wrapper, records them without executing, and prints a summary table ([4068429], [#173])
- **CLI**: Add `export const meta: ScriptMeta` convention and `productive run --list [dir]` for script discovery — lists `.ts`/`.js` files in a directory with name, description, and usage from each script's `meta` export ([db674cd], [#173])

[0.10.12]: https://github.com/studiometa/productive-tools/compare/0.10.11...0.10.12
[ff1e486]: https://github.com/studiometa/productive-tools/commit/ff1e486
[c432a57]: https://github.com/studiometa/productive-tools/commit/c432a57
[2de17c8]: https://github.com/studiometa/productive-tools/commit/2de17c8
[f1074c2]: https://github.com/studiometa/productive-tools/commit/f1074c2
[4068429]: https://github.com/studiometa/productive-tools/commit/4068429
[db674cd]: https://github.com/studiometa/productive-tools/commit/db674cd
[#173]: https://github.com/studiometa/productive-tools/pull/173

## [0.10.11] - 2026.05.19

### Added

- **API**: Add `requestRaw()` public method on `ProductiveApi` for passthrough requests reusing existing auth and rate limiting ([876da24], [#172])
- **Core**: Add `apiRead` executor with auto-pagination support (up to 50 pages, configurable via `max_pages`) ([876da24], [#172])
- **Core**: Add `apiWrite` executor for raw POST/PATCH/PUT/DELETE requests ([876da24], [#172])
- **MCP**: Add `api_read` tool — read-only passthrough to any documented Productive API GET endpoint, validated against the official OpenAPI reference ([1ea8a23], [#172])
- **MCP**: Add `api_write` tool — gated write access to documented endpoints, requires `PRODUCTIVE_MCP_ENABLE_API_WRITE=true` and `confirm: true` per call, supports `dry_run` preview ([1ea8a23], [#172])
- **MCP**: Add OpenAPI reference generator script (`npm run api-reference:update`) producing a typed TypeScript reference for 362 endpoints with filters, sort fields, path params, and HTTP methods ([80fc190], [#172])
- **MCP**: Add `describe: true` mode on `api_read` to return endpoint documentation (filters, sort values, supported methods) without fetching data ([c57f884], [#172])
- **MCP**: Document `api_read` / `api_write` filter syntax, pagination, and workflow examples in SKILL.md ([1ea8a23], [#172])

[0.10.11]: https://github.com/studiometa/productive-tools/compare/0.10.10...0.10.11
[876da24]: https://github.com/studiometa/productive-tools/commit/876da24
[80fc190]: https://github.com/studiometa/productive-tools/commit/80fc190
[1ea8a23]: https://github.com/studiometa/productive-tools/commit/1ea8a23
[c57f884]: https://github.com/studiometa/productive-tools/commit/c57f884
[#172]: https://github.com/studiometa/productive-tools/pull/172

## [0.10.10] - 2026.04.08

### Added

- **API**: Add `overhead` and `started_at` attributes to `ProductiveTimeEntry` type ([baddee1], [#156])
- **API**: Add `custom_fields` attribute to `ProductivePerson` type ([baddee1], [#156])
- **API**: Add `billing_type_id` attribute to `ProductiveService` type ([baddee1], [#156])
- **API**: Add `billable_time` support to `updateTimeEntry()` ([baddee1], [#156])
- **API**: Add `include` parameter to `getTimeEntry()` ([baddee1], [#156])
- **API**: Add `getService()` method for fetching a single service by ID ([baddee1], [#156])
- **SDK**: Add `ServicesCollection.get(id)` method ([baddee1], [#156])
- **Core**: Add `getService` executor with `include` support ([a9c0245], [#156])
- **Core**: Forward `include` parameter in `getTimeEntry` executor ([a9c0245], [#156])
- **Core**: Forward `billable_time` in `updateTimeEntry` executor ([a9c0245], [#156])
- **MCP**: Wire `services` `get` action (was list-only) ([a9c0245], [#156])
- **MCP**: Add `billable_time` to time entry update mapping ([a9c0245], [#156])
- **MCP**: Document new fields in help and schema (`overhead`, `started_at`, `custom_fields`, `billing_type_id`) ([a9c0245], [#156])

### Changed

- **MCP**: Align remote HTTP transport with SDK Streamable HTTP on `/mcp`, keep stateless bearer auth with encoded Productive credentials, and drop legacy metadata/SSE compatibility routes ([288f841], [#171])
- **MCP**: Use immediate OAuth redirects for authorization success instead of HTML success pages for strict clients ([9322002], [#171])
- Update dependencies to fix audit findings (`@modelcontextprotocol/sdk` 1.29.0, `vite` 8.0.7) ([4a7bfc0], [#171])

### Fixed

- Fix lint issues in OAuth and integration helpers after the HTTP transport migration ([cb72e55], [#171])
- **MCP**: Format SDK-aligned HTTP transport docs and tests after the transport migration ([1bfd081], [#171])

[0.10.10]: https://github.com/studiometa/productive-tools/compare/0.10.9...0.10.10
[baddee1]: https://github.com/studiometa/productive-tools/commit/baddee1
[a9c0245]: https://github.com/studiometa/productive-tools/commit/a9c0245
[288f841]: https://github.com/studiometa/productive-tools/commit/288f841
[9322002]: https://github.com/studiometa/productive-tools/commit/9322002
[4a7bfc0]: https://github.com/studiometa/productive-tools/commit/4a7bfc0
[cb72e55]: https://github.com/studiometa/productive-tools/commit/cb72e55
[1bfd081]: https://github.com/studiometa/productive-tools/commit/1bfd081
[#156]: https://github.com/studiometa/productive-tools/pull/156
[#171]: https://github.com/studiometa/productive-tools/pull/171

## [0.10.9] - 2026.03.04

### Fixed

- **API**: Fix `data_type_id` attribute name for custom fields (was read as `data_type`, always returning `undefined`) ([a1e85dd], [#153])

### Changed

- **MCP**: Upgrade `h3` to v2, migrating to web-standard APIs (`new H3()`, `event.req/res`, `event.runtime?.node`) ([56a64e7], [#154])
- Replace `tsc` with `tsgo` for type checking ([1fc8c61])
- Update dependencies ([ca0a297])

[0.10.9]: https://github.com/studiometa/productive-tools/compare/0.10.8...0.10.9
[a1e85dd]: https://github.com/studiometa/productive-tools/commit/a1e85dd
[56a64e7]: https://github.com/studiometa/productive-tools/commit/56a64e7
[1fc8c61]: https://github.com/studiometa/productive-tools/commit/1fc8c61
[ca0a297]: https://github.com/studiometa/productive-tools/commit/ca0a297
[#153]: https://github.com/studiometa/productive-tools/pull/153
[#154]: https://github.com/studiometa/productive-tools/pull/154

## [0.10.8] - 2026-02-26

### Added

- **API**: Add `ProductiveCustomField` and `ProductiveCustomFieldOption` types, `getCustomFields()`, `getCustomField()`, `getCustomFieldOptions()` client methods, and `formatCustomField()`/`formatCustomFieldOption()` formatters ([bec0243], [#152], [#151])
- **API**: Add `createNumericStatusMap()` factory and `CUSTOM_FIELD_DATA_TYPE` constant for bidirectional data type lookup ([d1b2f44], [#152])
- **API**: Expose `custom_fields` attribute on `formatTask()`, `formatDeal()`, `formatCompany()` when non-empty ([bec0243], [#152])
- **Core**: Add `listCustomFields`, `getCustomField`, and `resolveCustomFieldValues` executors for custom field definitions and value resolution ([dd02395], [#152])
- **MCP**: Add `custom_fields` resource with `list`, `get`, `help`, `schema` actions via `createResourceHandler()` factory ([81e8653], [#152])
- **MCP**: Add custom fields contextual hints to task, deal, and company `get` actions ([03d5170], [#152])
- **CLI**: Add `custom-fields` command with `list`/`ls`/`get` subcommands via `createCommandRouter()` ([8dbd1e2], [#152])
- **SDK**: Add `CustomFieldsCollection` (list, get, where, all) and `CustomField` typed resource ([49499c7], [#152])

[0.10.8]: https://github.com/studiometa/productive-tools/compare/0.10.7...0.10.8
[bec0243]: https://github.com/studiometa/productive-tools/commit/bec0243
[dd02395]: https://github.com/studiometa/productive-tools/commit/dd02395
[81e8653]: https://github.com/studiometa/productive-tools/commit/81e8653
[8dbd1e2]: https://github.com/studiometa/productive-tools/commit/8dbd1e2
[d1b2f44]: https://github.com/studiometa/productive-tools/commit/d1b2f44
[03d5170]: https://github.com/studiometa/productive-tools/commit/03d5170
[49499c7]: https://github.com/studiometa/productive-tools/commit/49499c7
[#151]: https://github.com/studiometa/productive-tools/issues/151
[#152]: https://github.com/studiometa/productive-tools/pull/152

## [0.10.7] - 2026-02-26

### Added

- **MCP**: Add pre-validation guard pipeline that catches common agent mistakes (e.g. `params` instead of `filter`) before Zod strips unknown fields ([7ce0503], [#144], [#141])
- **MCP**: Expose resources via MCP `resources/` capability — static resources (schema, instructions), resource templates (projects, tasks, people, deals by ID), nested lists (project tasks/services), and dynamic summaries (my_day, team_pulse) ([bf3fd60], [#145], [#138])
- **SDK**: Add 8 remaining resource collections — services, comments, timers, discussions, bookings, pages, attachments, activities ([79e8bc4], [#146], [#137])
- Add git hooks for commit message validation and tag prefix rejection ([566bf65])

### Changed

- **MCP**: Audit all resource help docs and schema against Productive API docs — add missing `query` filter and 60+ other filters across 14 resources, update SKILL.md files ([0367274], [#147], [#143])

### Fixed

- **API**: Remove config migration script that could delete `~/.config/productive-cli/config.json` when a subprocess ran without `XDG_CONFIG_HOME` ([551f8be], [#150], [#149])
- **MCP**: Fix 3 lint warnings — duplicate import in activity renderer, function scoping in test files ([bf3fd60], [#145])

### Testing

- Improve test coverage for under-tested files — cache.ts, http.ts, config.ts, CLI command handlers, MCP handler branches ([af17210], [#148], [#139])

[0.10.7]: https://github.com/studiometa/productive-tools/compare/0.10.6...0.10.7
[7ce0503]: https://github.com/studiometa/productive-tools/commit/7ce0503
[0367274]: https://github.com/studiometa/productive-tools/commit/0367274
[79e8bc4]: https://github.com/studiometa/productive-tools/commit/79e8bc4
[af17210]: https://github.com/studiometa/productive-tools/commit/af17210
[bf3fd60]: https://github.com/studiometa/productive-tools/commit/bf3fd60
[551f8be]: https://github.com/studiometa/productive-tools/commit/551f8be
[566bf65]: https://github.com/studiometa/productive-tools/commit/566bf65
[#137]: https://github.com/studiometa/productive-tools/issues/137
[#138]: https://github.com/studiometa/productive-tools/issues/138
[#139]: https://github.com/studiometa/productive-tools/issues/139
[#141]: https://github.com/studiometa/productive-tools/issues/141
[#143]: https://github.com/studiometa/productive-tools/issues/143
[#144]: https://github.com/studiometa/productive-tools/pull/144
[#145]: https://github.com/studiometa/productive-tools/pull/145
[#146]: https://github.com/studiometa/productive-tools/pull/146
[#147]: https://github.com/studiometa/productive-tools/pull/147
[#148]: https://github.com/studiometa/productive-tools/pull/148
[#149]: https://github.com/studiometa/productive-tools/issues/149
[#150]: https://github.com/studiometa/productive-tools/pull/150

## [0.10.6] - 2026-02-24

### Added

- **API**: Add `createStatusMap()` factory and 16 typed bidirectional lookup constants (`TASK_STATUS`, `PROJECT_STATUS`, `DEAL_STATUS`, `DEAL_TYPE`, `SERVICE_STATUS`, `PERSON_STATUS`, `DISCUSSION_STATUS`, `TIME_ENTRY_TYPE`, etc.) — forward lookup + `fromValue()` reverse lookup with TypeScript literal types ([e95085d], [#136])
- **SDK**: Add `loadConfig()` for zero-config credential loading from env vars → system keychain → config file, with `_sources` provenance tracking ([93fc489], [#135])
- **SDK**: Add `Productive.fromEnv()` static factory — one-liner to create a configured SDK instance ([93fc489], [#135])
- **SDK**: Add `ConfigurationError` with actionable error messages listing checked sources ([93fc489], [#135])
- **SDK**: Re-export all status/type constants from `@studiometa/productive-api` ([ecd49af], [#136])

### Changed

- **Core**: Replace all magic string `STATUS_MAP` objects and hardcoded `'1'`/`'2'`/`'3'` values across 14 executor files with typed constants from `productive-api` ([3e3ba73], [#136])

[0.10.6]: https://github.com/studiometa/productive-tools/compare/0.10.5...0.10.6
[e95085d]: https://github.com/studiometa/productive-tools/commit/e95085d
[3e3ba73]: https://github.com/studiometa/productive-tools/commit/3e3ba73
[ecd49af]: https://github.com/studiometa/productive-tools/commit/ecd49af
[93fc489]: https://github.com/studiometa/productive-tools/commit/93fc489
[#135]: https://github.com/studiometa/productive-tools/issues/135
[#136]: https://github.com/studiometa/productive-tools/issues/136

## [0.10.5] - 2026-02-24

### Added

- **MCP**: Add 5 prompt templates for guided workflows — `end-of-day`, `project-review`, `plan-sprint`, `weekly-report`, `invoice-prep` ([373fbff], [#123], [#121])
- **SDK**: Add `@studiometa/productive-sdk` — fluent TypeScript SDK with JSON:API include resolution, async pagination, and resource collections for projects, tasks, time, people, companies, deals ([b1b4658], [#124], [#122])
- **SDK**: Add typed resource interfaces (`Task`, `Project`, `TimeEntry`, `Person`, `Company`, `Deal`) derived from API types via `FlattenResource` mapped type — replaces generic `ResolvedResource` for full autocomplete and compile-time safety ([e44deca], [#129], [#126])
- **SDK**: Add typed error hierarchy — `ProductiveError`, `ResourceNotFoundError`, `RateLimitError`, `ValidationError`, `AuthenticationError`, `NetworkError` with `wrapError()` utility and `isProductiveError()` type guard ([04b3fbe], [#130], [#128])
- **SDK**: Add fluent query builder — `where()` method on all 6 collections for chainable `filter()`, `orderBy()`, `include()`, `page()`, `perPage()` with `list()` and `all()` execution ([0c23003], [#131], [#127])
- **API+Core+CLI+MCP**: Support `hidden` boolean on comments — create and update comments as "hidden from client" matching the Productive.io web UI feature ([f89c28f], [#133], [#132])
- **CLI**: Add `--filter key=value` (repeatable) and `--include resources` flags to `productive api` command — builds `filter[key]=value` and `include=` query params automatically, GET-only ([245ee43], [#134], [#125])
- **CLI**: Add repeatable option support to argument parser — `--field`, `--raw-field`, `--header`, `--filter` are collected into arrays when specified multiple times ([1841f6f], [#134])

### Fixed

- **CLI**: Fix pagination duplicating query params on subsequent pages — `--field`, `--filter`, `--include` params were appended on every page instead of only the first ([2edfaaf], [#134])

[373fbff]: https://github.com/studiometa/productive-tools/commit/373fbff
[b1b4658]: https://github.com/studiometa/productive-tools/commit/b1b4658
[e44deca]: https://github.com/studiometa/productive-tools/commit/e44deca
[04b3fbe]: https://github.com/studiometa/productive-tools/commit/04b3fbe
[0c23003]: https://github.com/studiometa/productive-tools/commit/0c23003
[f89c28f]: https://github.com/studiometa/productive-tools/commit/f89c28f
[#121]: https://github.com/studiometa/productive-tools/issues/121
[#122]: https://github.com/studiometa/productive-tools/issues/122
[#123]: https://github.com/studiometa/productive-tools/pull/123
[#124]: https://github.com/studiometa/productive-tools/pull/124
[#126]: https://github.com/studiometa/productive-tools/issues/126
[#127]: https://github.com/studiometa/productive-tools/issues/127
[#128]: https://github.com/studiometa/productive-tools/issues/128
[#129]: https://github.com/studiometa/productive-tools/pull/129
[#130]: https://github.com/studiometa/productive-tools/pull/130
[#131]: https://github.com/studiometa/productive-tools/pull/131
[#125]: https://github.com/studiometa/productive-tools/issues/125
[#132]: https://github.com/studiometa/productive-tools/issues/132
[#133]: https://github.com/studiometa/productive-tools/pull/133
[#134]: https://github.com/studiometa/productive-tools/pull/134
[1841f6f]: https://github.com/studiometa/productive-tools/commit/1841f6f
[245ee43]: https://github.com/studiometa/productive-tools/commit/245ee43
[2edfaaf]: https://github.com/studiometa/productive-tools/commit/2edfaaf

## [0.10.4] - 2026-02-22

### Fixed

- **Core**: Fix `person_id: "me"` resolution — resolver now substitutes `"me"` with current userId for person-type filters instead of searching API for people named "me" ([7f4014b], [#120], [#118])
- **Core**: Fix `weekly_standup` showing "Unknown Project" for time entries — add `include: ["project"]` to time entries fetch and merge included resources ([7f4014b], [#120], [#119])
- **API**: Add `include` parameter support to `getTimeEntries()` client method ([7f4014b], [#120])

[0.10.5]: https://github.com/studiometa/productive-tools/compare/0.10.4...0.10.5
[0.10.4]: https://github.com/studiometa/productive-tools/compare/0.10.3...0.10.4
[7f4014b]: https://github.com/studiometa/productive-tools/commit/7f4014b
[#118]: https://github.com/studiometa/productive-tools/issues/118
[#119]: https://github.com/studiometa/productive-tools/issues/119
[#120]: https://github.com/studiometa/productive-tools/pull/120

## [0.10.3] - 2026-02-22

### Added

- **MCP**: Add compound workflows resource — `complete_task`, `log_day`, `weekly_standup` chain multiple API calls into single tool invocations ([fd7d2fb], [#114], [#98])
- **MCP**: Add proactive `_suggestions` in responses — data-aware warnings like overdue tasks, unassigned tasks, time totals, long-running timers ([325521e], [#115], [#101])
- **MCP+CLI**: Add `activities` resource — read-only audit log of create/update/delete events across the organization, full stack from API to CLI ([184db5c], [#116], [#102])
- **MCP**: Auto-resolve `person_id` to current user on `time.create` when omitted — eliminates the 2-step `people.me` then `time.create` pattern ([ec467b5], [#109], [#80])
- **MCP**: Detect `params` wrapper and return helpful error suggesting `filter` instead ([f366a97], [#110], [#81])
- **MCP**: Validate `include` values per resource and return helpful suggestions for invalid ones ([b13e4c8], [#113], [#82])
- **MCP**: Add helpful redirects for known wrong actions and resources — `resource="docs"` → `pages`, `action="search"` on specific resources → `action="list"` with `query`, `get_*` function-style actions → proper pattern ([293af18], [#111], [#83])
- **MCP**: Add `services.list` contextual hint showing `deal_id` filter pattern when not already filtering by deal ([a79e966], [#112], [#85])

### Changed

- **CLI**: Move `--field` vs URL params warning to top of `api` section in SKILL.md for better discoverability, add note promoting named commands over raw `api` calls ([f02ef76], [#108], [#84])
- **MCP**: Extract `routeToHandler` from main handler function to keep cyclomatic complexity under limit ([fd7d2fb], [#114])

[184db5c]: https://github.com/studiometa/productive-tools/commit/184db5c
[fd7d2fb]: https://github.com/studiometa/productive-tools/commit/fd7d2fb
[325521e]: https://github.com/studiometa/productive-tools/commit/325521e
[ec467b5]: https://github.com/studiometa/productive-tools/commit/ec467b5
[f366a97]: https://github.com/studiometa/productive-tools/commit/f366a97
[b13e4c8]: https://github.com/studiometa/productive-tools/commit/b13e4c8
[293af18]: https://github.com/studiometa/productive-tools/commit/293af18
[a79e966]: https://github.com/studiometa/productive-tools/commit/a79e966
[f02ef76]: https://github.com/studiometa/productive-tools/commit/f02ef76
[#80]: https://github.com/studiometa/productive-tools/issues/80
[#81]: https://github.com/studiometa/productive-tools/issues/81
[#82]: https://github.com/studiometa/productive-tools/issues/82
[#83]: https://github.com/studiometa/productive-tools/issues/83
[#84]: https://github.com/studiometa/productive-tools/issues/84
[#85]: https://github.com/studiometa/productive-tools/issues/85
[#98]: https://github.com/studiometa/productive-tools/issues/98
[#101]: https://github.com/studiometa/productive-tools/issues/101
[#102]: https://github.com/studiometa/productive-tools/issues/102
[#108]: https://github.com/studiometa/productive-tools/pull/108
[#109]: https://github.com/studiometa/productive-tools/pull/109
[#110]: https://github.com/studiometa/productive-tools/pull/110
[#111]: https://github.com/studiometa/productive-tools/pull/111
[#112]: https://github.com/studiometa/productive-tools/pull/112
[#113]: https://github.com/studiometa/productive-tools/pull/113
[#114]: https://github.com/studiometa/productive-tools/pull/114
[#115]: https://github.com/studiometa/productive-tools/pull/115
[#116]: https://github.com/studiometa/productive-tools/pull/116

## [0.10.2] - 2026-02-21

### Added

- **API**: Add `RateLimiter` class with sliding window throttling and exponential backoff with jitter for 429 retries ([9f0d991], [#107], [#104])
- **API**: Integrate rate limiting into `ProductiveApi.request()` — proactive throttling before requests, automatic retry on 429, separate tracking for report endpoints (10/30s vs 100/10s), configurable via `ApiOptions.rateLimit` ([9f0d991], [#107], [#104])
- **MCP**: Add `action=context` on tasks, projects, and deals — fetches the resource plus all related data (comments, time entries, subtasks/services) in a single tool call via parallel API calls ([1b5ab62], [#105], [#99])
- **MCP**: Add `resource=summaries` with `my_day`, `project_health`, and `team_pulse` actions — dashboard-style views that aggregate multiple resources in one call ([9bc253c], [#106], [#100])
- **Core**: Add `context` executors for tasks, projects, and deals with parallel fetching ([1b5ab62], [#105], [#99])
- **Core**: Add `summaries` executors: `getMyDaySummary`, `getProjectHealthSummary`, `getTeamPulseSummary` ([9bc253c], [#106], [#100])
- **Core**: Add `context`, `my_day`, `project_health`, `team_pulse` to `ACTIONS` and `summaries` to `RESOURCES` constants ([1b5ab62], [9bc253c], [#105], [#106])

[0.10.2]: https://github.com/studiometa/productive-tools/compare/0.10.1...0.10.2
[9f0d991]: https://github.com/studiometa/productive-tools/commit/9f0d991
[1b5ab62]: https://github.com/studiometa/productive-tools/commit/1b5ab62
[9bc253c]: https://github.com/studiometa/productive-tools/commit/9bc253c
[#99]: https://github.com/studiometa/productive-tools/issues/99
[#100]: https://github.com/studiometa/productive-tools/issues/100
[#104]: https://github.com/studiometa/productive-tools/issues/104
[#105]: https://github.com/studiometa/productive-tools/pull/105
[#106]: https://github.com/studiometa/productive-tools/pull/106
[#107]: https://github.com/studiometa/productive-tools/pull/107

## [0.10.1] - 2026-02-21

### Added

- **MCP**: Guide agents to use `action=help` before interacting with resources — `handleHelpOverview()` now returns a `_tip` field, unknown-resource errors include an `action=help` suggestion, and SKILL.md has a Quick Start section ([dfee2b4], [#91], [#87])
- **MCP**: Add `action=schema` for compact machine-readable resource specs — returns actions, filters, create fields, and includes without prose or examples, optimized for LLM consumption ([ac43fd6], [#92], [#89])
- **Core**: Add `schema` to `ACTIONS` constant ([ac43fd6], [#92], [#89])
- **MCP**: Add `resource=batch action=run` to execute up to 10 operations in parallel in a single tool call — per-operation error isolation, returns `{ _batch: { total, succeeded, failed }, results: [...] }` ([d265fc6], [#93], [#88])
- **Core**: Add `batch` to `RESOURCES` and `run` to `ACTIONS` constants ([d265fc6], [#93], [#88])
- **MCP**: Improve tool description — restructured as newline-separated sections, clearer per-parameter docs clarifying which resource/action each field applies to ([5be9420], [#94], [#86])
- **MCP**: Add `resource=search action=run` for cross-resource text search — fans out `query` across projects, companies, people, and tasks simultaneously, returning grouped results in one tool call ([61c0153], [#95], [#90])
- **Core**: Add `search` to `RESOURCES` constant ([61c0153], [#95], [#90])

## [0.10.0] - 2026-02-18

### Removed

- **All**: Remove `budgets` resource — the Productive.io API has no `/budgets` endpoint, budgets are deals with `type=2` ([898587e], [b1abbed], [#40])
- **API**: Remove `ProductiveBudget` type, `getBudgets()`, `getBudget()` client methods, `formatBudget()` formatter ([898587e], [#40])
- **Core**: Remove `budgets` from `RESOURCES` constant, delete budgets executors ([898587e], [#40])
- **CLI**: Remove `productive budgets` command, renderer, shell completions, productive links ([898587e], [#40])
- **MCP**: Remove budgets handler, hints, and formatter ([898587e], [#40])

### Added

- **CLI**: Add `--budget` flag to `productive deals list` as shortcut for `--type budget` ([898587e], [#40])
- **MCP**: Add helpful redirect error when agents try `resource=budgets` — points to `deals` with `filter[type]=2` ([898587e], [b1abbed], [#40])
- **MCP**: Add `delete` action to time handler — was missing from MCP while available in CLI and core ([6408d3b], [#43])
- **MCP**: Add `resolve` action to help docs for projects, tasks, time, deals, people, companies ([e213594], [#42])
- **MCP**: Document ID resolution patterns in help — `get` descriptions now mention supported formats ([cc3e59e], [#47])
- **MCP**: Extract `createResourceHandler` factory for MCP handlers — refactors projects as proof of concept ([1dff6d8], [#50])
- **CLI**: Extract `createCommandRouter` utility — refactors tasks command as proof of concept ([d273eae], [#49])
- **CLI**: Migrate remaining 13 CLI commands to `createCommandRouter` factory ([5ecb958], [#69], [#67])
- **MCP**: Migrate services, companies, and pages handlers to `createResourceHandler` factory ([c908a2a], [#70], [#68])
- **MCP**: Extend `createResourceHandler` with `customActions`, `listFilterFromArgs`, `resolveArgsFromArgs`, and `validateArgs` ([81a632b], [#72], [#71])
- **MCP**: Migrate deals, tasks, time, attachments, bookings, comments, discussions, and timers handlers to factory ([81a632b], [#72], [#71])
- **MCP**: Add `PRODUCTIVE_BASE_URL` support in HTTP handler — `executeToolWithCredentials` now injects `baseUrl` from env, enabling mock server redirection in integration tests ([dda72b6], [#78])

### Fixed

- **MCP**: Remove false `get` action from services help — no `getService(id)` exists ([832b709], [#41])
- **MCP**: Remove stale budget mocks from handler tests ([11d99ef], [#45])
- **Core**: Add empty-update validation to `updateComment` executor — was missing unlike all other update executors ([d6a2d5f], [#46])
- **CLI**: Remove stale `budgets` from available commands hint in error message ([6eb55c2], [#44])

### Changed

- **CLI**: Deduplicate HTML utility — `stripHtml` now delegates to API's base implementation ([5404334], [#48])

### Tests

- **Integration**: Add end-to-end integration tests for CLI and MCP in a sandboxed environment with a mock Productive.io API — no real API calls ([d630808], [3847568], [090b486], [#78], [#73])
- **CLI**: Add `command.test.ts` routing tests for 12 resources ([a61244c], [#51])
- **CLI**: Add tests for CSV, table, JSON, and kanban renderers ([453cbe4], [#53])
- **CLI**: Improve `cache.ts` test coverage with 53 new test cases ([f775d56], [#52])

## [0.9.2] - 2026-02-17

### Fixed

- **MCP**: Fix tool schema missing `pages`, `discussions`, `budgets`, `attachments` resources and `delete`, `resolve`, `reopen` actions — MCP clients rejected valid resources ([5c982a8], [#37])
- **MCP**: Add missing `page_id`, `parent_page_id`, `comment_id` parameters to tool schema ([5c982a8], [#37])

### Changed

- **Core**: Centralize `RESOURCES`, `ACTIONS`, `REPORT_TYPES` constants as single source of truth in `core/constants.ts` ([56ce4c8], [#37])
- **MCP**: Derive tool schema enums and description from core constants — no more manual sync ([59afd31], [#37])

## [0.9.1] - 2026-02-17

### Fixed

- **API**: Auto-migrate legacy config from `~/.config/` to `~/Library/Application Support/` on macOS ([8ba9e89], [#36])
- **CLI**: Print one-time notice when config migration occurs ([8ba9e89], [#36])
- **API**: Add missing `repository` field in productive-api `package.json` (fixes npm provenance error) ([b68c5f6])
- **API**: Add missing `author` and `keywords` in productive-api `package.json` ([a620069])

## [0.9.0] - 2026-02-17

### Added

- **API**: Add `ProductivePage` and `ProductiveDiscussion` types with full CRUD client methods ([#33])
- **API**: Add `formatPage()` and `formatDiscussion()` formatters ([#33])
- **Core**: Add page executors: `listPages`, `getPage`, `createPage`, `updatePage`, `deletePage` ([#33])
- **Core**: Add discussion executors: `listDiscussions`, `getDiscussion`, `createDiscussion`, `updateDiscussion`, `deleteDiscussion`, `resolveDiscussion`, `reopenDiscussion` ([#33])
- **CLI**: Add `pages` command with `list`, `get`, `create`, `update`, `delete` subcommands ([#33])
- **CLI**: Add `discussions` command with `list`, `get`, `create`, `update`, `delete`, `resolve`, `reopen` subcommands ([#33])
- **MCP**: Add `pages` and `discussions` resource handlers with full CRUD + resolve/reopen ([#33])
- **MCP**: Add `delete`, `resolve`, `reopen` to `ActionSchema` ([#33])
- **API**: Add `ProductiveAttachment` type, `getAttachments()`, `getAttachment()`, `deleteAttachment()` client methods ([#32])
- **API**: Add `formatAttachment()` formatter with human-readable file size ([#32])
- **Core**: Add `listAttachments`, `getAttachment`, `deleteAttachment` executors ([#32])
- **CLI**: Add `attachments` command with `list`, `get`, `delete` subcommands ([#32])
- **MCP**: Add `attachments` resource handler with `list`, `get`, `delete` actions ([#32])
- **MCP**: Add `delete` to `ActionSchema` (also unblocks time entry delete) ([#32])
- **API**: Enrich `ProductiveBudget` type with `name`, `budget_type`, `billable`, dates, `currency` fields ([#34])
- **API**: Add `getBudget(id)` method to `ProductiveApi` client ([#34])
- **Core**: Add `getBudget` executor and enrich `ListBudgetsOptions` with `dealId`, `billable`, `budgetType` filters ([#34])
- **CLI**: Add `budgets get <id>` subcommand with detail renderer ([#34])
- **MCP**: Add `budgets` resource handler with `list` and `get` actions ([#34])
- **Core**: New `@studiometa/productive-core` package with executor architecture ([#25])
  - Pure executor functions `(options, context) → ExecutorResult<T>` for all 12 resource types
  - `ExecutorContext` with dependency injection: `api`, `resolver`, `config`
  - `createTestExecutorContext()` for zero-mock testing
  - `createResourceResolver()` factory with optional cache injection
  - Bridge functions: `fromCommandContext()`, `fromHandlerContext()`
- **API**: New `@studiometa/productive-api` package as foundation layer ([#25])
  - `ProductiveApi` client with explicit config injection (no side effects)
  - All resource types, formatters, `ProductiveApiError`, `ApiCache` interface
  - Shared config, html utils, config-store
- **CLI**: `resolve` command for looking up resources by human-friendly identifiers ([#23])
  - Resolve people by email: `productive resolve "user@example.com"`
  - Resolve projects by number: `productive resolve "PRJ-123"`
  - Resolve companies, deals, services by name
  - `detect` subcommand for debugging pattern detection
  - Quiet mode (`-q`) for scripting: `productive tasks list --assignee $(productive resolve "user@email" -q)`
- **CLI**: Auto-resolution of human-friendly identifiers in all command filters ([#23])
  - `--assignee user@example.com` → resolves email to person ID
  - `--project PRJ-123` → resolves project number to ID
  - `--company "Studio Meta"` → resolves company name to ID
  - Works in tasks, time, services, bookings, projects, people, deals, reports commands
- **MCP**: `resolve` action for finding resources by email, name, or number ([#23])
  - `{ resource: "people", action: "resolve", query: "user@example.com" }`
  - `{ resource: "projects", action: "resolve", query: "PRJ-123" }`
- **MCP**: Auto-resolution in filter parameters for all resources ([#23])
  - `{ filter: { assignee_id: "user@example.com" } }` → resolves automatically
  - Response includes `_resolved` metadata with original input and resolved label
- **MCP**: Auto-resolution in `get` action for ID parameters ([#23])
  - `{ resource: "projects", action: "get", id: "PRJ-123" }` → works directly

### Changed

- Centralize `tsconfig.json` and Vite config with shared `tsconfig.base.json` and `vite.config.base.ts` ([95c5cbe], [#27])
- Single `vite.config.ts` per package for both build and test (remove separate `vitest.config.ts` files) ([95c5cbe], [#27])
- Fix MCP build target `node20` → `node24` to match engines requirement ([95c5cbe], [#27])
- Add missing coverage thresholds to CLI package ([c22d2da], [#27])
- Remove unused `vitest/globals` from tsconfig types and `globals: true` from vitest config ([95c5cbe], [#27])
- **Architecture**: Restructured from 3 to 4 packages with clean dependency layering ([#25])
  - `productive-api → (nothing)`, `productive-core → api`, `productive-cli → core + api`, `productive-mcp → core + api`
  - MCP no longer depends on CLI
  - Zero reverse/circular imports
- **CLI**: All handlers now delegate to core executors — zero direct `ctx.api` calls ([#25])
  - CLI `api.ts`: 971 → 30 LOC (thin wrapper), `types.ts`: 280 → 30 LOC (re-exports)
  - Formatters re-exported from `@studiometa/productive-api` (deleted 12 duplicate files)
- **CLI**: Resolver functions added to `CommandContext` for better testability ([#23])
  - `ctx.resolveFilters()` and `ctx.tryResolveValue()` methods
- **MCP**: Handlers use `ctx.executor()` instead of direct API calls ([#25])
  - `resolve.ts`: 460 → 62 LOC thin wrapper around core resolver
- **Testing**: `vi.mock()` calls reduced from 197 to 16 across the monorepo ([#25])
  - Remaining mocks are for Node.js builtins (`node:fs`, `node:os`) and singletons only
  - Coverage thresholds enforced: API 90/80, Core 90/90, CLI 84/70, MCP 90/85

### Tests

- 2,142 tests across 4 packages, all passing ([#25], [#32], [#33], [#34])
  - API: 229 tests
  - Core: 295 tests
  - CLI: 1,229 tests
  - MCP: 389 tests
- **CLI/MCP**: Comprehensive test coverage for smart ID resolution ([#23])
- Colocate test files next to source files, removing `__tests__/` directories ([#26])
- Fix `vi.mock()` and dynamic `import()` paths after test file relocation ([#26])
- Silence `console.error` in unknown subcommand tests to clean up test output ([#26])

[0.10.3]: https://github.com/studiometa/productive-tools/compare/0.10.2...0.10.3
[0.10.1]: https://github.com/studiometa/productive-tools/compare/0.10.0...0.10.1
[dfee2b4]: https://github.com/studiometa/productive-tools/commit/dfee2b4
[ac43fd6]: https://github.com/studiometa/productive-tools/commit/ac43fd6
[d265fc6]: https://github.com/studiometa/productive-tools/commit/d265fc6
[5be9420]: https://github.com/studiometa/productive-tools/commit/5be9420
[61c0153]: https://github.com/studiometa/productive-tools/commit/61c0153
[#86]: https://github.com/studiometa/productive-tools/issues/86
[#87]: https://github.com/studiometa/productive-tools/issues/87
[#88]: https://github.com/studiometa/productive-tools/issues/88
[#89]: https://github.com/studiometa/productive-tools/issues/89
[#90]: https://github.com/studiometa/productive-tools/issues/90
[#91]: https://github.com/studiometa/productive-tools/pull/91
[#92]: https://github.com/studiometa/productive-tools/pull/92
[#93]: https://github.com/studiometa/productive-tools/pull/93
[#94]: https://github.com/studiometa/productive-tools/pull/94
[#95]: https://github.com/studiometa/productive-tools/pull/95
[0.10.0]: https://github.com/studiometa/productive-tools/compare/0.9.2...0.10.0
[898587e]: https://github.com/studiometa/productive-tools/commit/898587e
[b1abbed]: https://github.com/studiometa/productive-tools/commit/b1abbed
[d6a2d5f]: https://github.com/studiometa/productive-tools/commit/d6a2d5f
[6eb55c2]: https://github.com/studiometa/productive-tools/commit/6eb55c2
[5404334]: https://github.com/studiometa/productive-tools/commit/5404334
[a61244c]: https://github.com/studiometa/productive-tools/commit/a61244c
[453cbe4]: https://github.com/studiometa/productive-tools/commit/453cbe4
[f775d56]: https://github.com/studiometa/productive-tools/commit/f775d56
[d273eae]: https://github.com/studiometa/productive-tools/commit/d273eae
[11d99ef]: https://github.com/studiometa/productive-tools/commit/11d99ef
[832b709]: https://github.com/studiometa/productive-tools/commit/832b709
[e213594]: https://github.com/studiometa/productive-tools/commit/e213594
[6408d3b]: https://github.com/studiometa/productive-tools/commit/6408d3b
[cc3e59e]: https://github.com/studiometa/productive-tools/commit/cc3e59e
[1dff6d8]: https://github.com/studiometa/productive-tools/commit/1dff6d8
[#40]: https://github.com/studiometa/productive-tools/pull/40
[#41]: https://github.com/studiometa/productive-tools/issues/41
[#42]: https://github.com/studiometa/productive-tools/issues/42
[#43]: https://github.com/studiometa/productive-tools/issues/43
[#44]: https://github.com/studiometa/productive-tools/issues/44
[#45]: https://github.com/studiometa/productive-tools/issues/45
[#46]: https://github.com/studiometa/productive-tools/issues/46
[#47]: https://github.com/studiometa/productive-tools/issues/47
[#48]: https://github.com/studiometa/productive-tools/issues/48
[#49]: https://github.com/studiometa/productive-tools/issues/49
[#50]: https://github.com/studiometa/productive-tools/issues/50
[#51]: https://github.com/studiometa/productive-tools/issues/51
[#52]: https://github.com/studiometa/productive-tools/issues/52
[#53]: https://github.com/studiometa/productive-tools/issues/53
[5ecb958]: https://github.com/studiometa/productive-tools/commit/5ecb958
[c908a2a]: https://github.com/studiometa/productive-tools/commit/c908a2a
[#67]: https://github.com/studiometa/productive-tools/issues/67
[#68]: https://github.com/studiometa/productive-tools/issues/68
[#69]: https://github.com/studiometa/productive-tools/pull/69
[#70]: https://github.com/studiometa/productive-tools/pull/70
[81a632b]: https://github.com/studiometa/productive-tools/commit/81a632b
[#71]: https://github.com/studiometa/productive-tools/issues/71
[#72]: https://github.com/studiometa/productive-tools/pull/72
[dda72b6]: https://github.com/studiometa/productive-tools/commit/dda72b6
[60d0dc1]: https://github.com/studiometa/productive-tools/commit/60d0dc1
[d630808]: https://github.com/studiometa/productive-tools/commit/d630808
[3847568]: https://github.com/studiometa/productive-tools/commit/3847568
[090b486]: https://github.com/studiometa/productive-tools/commit/090b486
[#73]: https://github.com/studiometa/productive-tools/issues/73
[#78]: https://github.com/studiometa/productive-tools/pull/78
[0.9.2]: https://github.com/studiometa/productive-tools/compare/0.9.1...0.9.2
[5c982a8]: https://github.com/studiometa/productive-tools/commit/5c982a8
[59afd31]: https://github.com/studiometa/productive-tools/commit/59afd31
[56ce4c8]: https://github.com/studiometa/productive-tools/commit/56ce4c8
[#37]: https://github.com/studiometa/productive-tools/pull/37
[0.9.1]: https://github.com/studiometa/productive-tools/compare/0.9.0...0.9.1
[8ba9e89]: https://github.com/studiometa/productive-tools/commit/8ba9e89
[b68c5f6]: https://github.com/studiometa/productive-tools/commit/b68c5f6
[a620069]: https://github.com/studiometa/productive-tools/commit/a620069
[#36]: https://github.com/studiometa/productive-tools/pull/36
[0.9.0]: https://github.com/studiometa/productive-tools/compare/0.8.5...0.9.0
[95c5cbe]: https://github.com/studiometa/productive-tools/commit/95c5cbe
[c22d2da]: https://github.com/studiometa/productive-tools/commit/c22d2da
[#23]: https://github.com/studiometa/productive-tools/pull/23
[#24]: https://github.com/studiometa/productive-tools/issues/24
[#25]: https://github.com/studiometa/productive-tools/pull/25
[#32]: https://github.com/studiometa/productive-tools/pull/32
[#33]: https://github.com/studiometa/productive-tools/pull/33
[#34]: https://github.com/studiometa/productive-tools/pull/34
[#26]: https://github.com/studiometa/productive-tools/pull/26
[#27]: https://github.com/studiometa/productive-tools/pull/27

## [0.8.5] - 2026-02-10

### Fixed

- **MCP**: Expose `hidden` attribute for comments to distinguish private from public ([fcf6a7b], [#21])

[0.8.5]: https://github.com/studiometa/productive-tools/compare/0.8.4...0.8.5
[fcf6a7b]: https://github.com/studiometa/productive-tools/commit/fcf6a7b
[#21]: https://github.com/studiometa/productive-tools/pull/21

## [0.8.4] - 2026-02-10

### Fixed

- **MCP**: Add version to stderr startup message for debugging ([c5f9898])
- Fix 0.8.3 version link in changelog ([0b181de])

[0.8.4]: https://github.com/studiometa/productive-tools/compare/0.8.3...0.8.4
[c5f9898]: https://github.com/studiometa/productive-tools/commit/c5f9898
[0b181de]: https://github.com/studiometa/productive-tools/commit/0b181de

## [0.8.3] - 2026-02-09

### Added

- **MCP**: Contextual hints system for AI agents - responses include `_hints` field with suggestions for related resources and common actions ([47061f4], [1873439], [#18])
- **MCP**: `no_hints` parameter to disable contextual hints when not needed ([1873439], [#18])

### Changed

- **MCP**: Documentation improved with "Getting Task Context" section and common mistakes to avoid ([be0e07f], [#18])
- **CLI**: Documentation clarified for `api` command - query params vs request body ([be0e07f], [#18])

### Dependencies

- Upgrade vitest `^2.1.8` → `^4.0.18` and @vitest/coverage-v8 `^2.1.9` → `^4.0.18` ([0367efa], [#19])
- Upgrade vite `^6.0.7` → `^7.3.1` ([0367efa], [#19])
- Upgrade @modelcontextprotocol/sdk `^1.0.4` → `^1.26.0` ([0367efa], [#19])

### Fixed

- Fix test mocks for vitest 4 compatibility — arrow functions replaced with function expressions for class constructors ([80cbb77], [#19])
- Fix exit code assertions for 404 errors (`NOT_FOUND_ERROR = 5`) ([80cbb77], [#19])

[0.8.3]: https://github.com/studiometa/productive-tools/compare/0.8.2...0.8.3
[47061f4]: https://github.com/studiometa/productive-tools/commit/47061f4
[1873439]: https://github.com/studiometa/productive-tools/commit/1873439
[be0e07f]: https://github.com/studiometa/productive-tools/commit/be0e07f
[#18]: https://github.com/studiometa/productive-tools/pull/18
[0367efa]: https://github.com/studiometa/productive-tools/commit/0367efa
[80cbb77]: https://github.com/studiometa/productive-tools/commit/80cbb77
[#19]: https://github.com/studiometa/productive-tools/pull/19

## [0.8.2] - 2026-02-03

### Added

- **CLI**: Extended filters for time entries - `status`, `task`, `company`, `deal`, `budget`, `billing-type`, `invoicing-status` ([e5b3d7f], [#17])
- **CLI**: Extended filters for tasks - `workflow-status`, `board`, `company`, `creator`, `parent`, `overdue`, `due-date` ([ea85a0b], [#17])
- **CLI**: Extended filters for projects - `type`, `responsible`, `person`, `status` ([d2910fe], [#17])
- **CLI**: Extended filters for services - `budget-status`, `billing-type`, `time-tracking`, `task`, `person` ([c06cc55], [#17])
- **CLI**: Extended filters for people - `type`, `status`, `project`, `role`, `team` ([fd593e0], [#17])
- **CLI**: Extended filters for deals - `project`, `responsible`, `pipeline`, `budget-status` ([fd593e0], [#17])
- **CLI**: Extended filters for bookings - `project`, `company`, `service`, `event`, `type`, `tentative` ([fd593e0], [#17])
- **CLI**: Extended filters for comments - `page`, `discussion` ([fd593e0], [#17])
- **CLI**: Extended filters for timers - `time-entry` ([fd593e0], [#17])
- **MCP**: Updated skill documentation with all new filter options ([d18d2e9], [#17])

[0.8.2]: https://github.com/studiometa/productive-tools/compare/0.8.1...0.8.2
[e5b3d7f]: https://github.com/studiometa/productive-tools/commit/e5b3d7f
[ea85a0b]: https://github.com/studiometa/productive-tools/commit/ea85a0b
[d2910fe]: https://github.com/studiometa/productive-tools/commit/d2910fe
[c06cc55]: https://github.com/studiometa/productive-tools/commit/c06cc55
[fd593e0]: https://github.com/studiometa/productive-tools/commit/fd593e0
[d18d2e9]: https://github.com/studiometa/productive-tools/commit/d18d2e9
[#17]: https://github.com/studiometa/productive-tools/pull/17

## [0.8.1] - 2026-02-03

### Fixed

- **MCP**: Clarify `query` parameter documentation - behavior varies by resource and may include related fields ([ee87df8])

[0.8.1]: https://github.com/studiometa/productive-tools/compare/0.8.0...0.8.1
[ee87df8]: https://github.com/studiometa/productive-tools/commit/ee87df8

## [0.8.0] - 2026-02-03

### Added

- **CLI**: Shareable skill (`skills/SKILL.md`) for AI agents with commands reference and best practices ([1d8336c], [#14])
- **CLI**: Hints support for all error classes with `toFormattedMessage()` method ([5557df1], [#16])
- **CLI**: `ErrorMessages` factory for consistent, helpful error messages ([3559391], [#16])
- **CLI**: Export all error classes and `ErrorMessages` from main package ([3559391], [#16])
- **CLI**: Tests for timers command ([0f65f07], [#16])
- **MCP**: Shareable skill (`skills/SKILL.md`) for AI agents with tool documentation and examples ([3d40f18], [#14])
- **MCP**: Native `instructions` support for Claude Desktop - skill content sent during initialization ([d20ff5f], [#14])
- **MCP**: MCP annotations for directory compliance (`readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`) ([8a29b74], [#15])
- **MCP**: Zod schemas for input validation with LLM-friendly descriptions ([3c9d6e6], [#15])
- **MCP**: `UserInputError` class with actionable hints for LLM agents ([3c9d6e6], [#15])

### Changed

- **CLI**: Error messages now include hints to guide users on how to resolve issues ([5557df1], [#16])
- **MCP**: Error messages now include hints to guide LLMs on how to resolve issues ([2dfe416], [#15])

[0.8.0]: https://github.com/studiometa/productive-tools/compare/0.7.0...0.8.0
[1d8336c]: https://github.com/studiometa/productive-tools/commit/1d8336c
[3d40f18]: https://github.com/studiometa/productive-tools/commit/3d40f18
[d20ff5f]: https://github.com/studiometa/productive-tools/commit/d20ff5f
[8a29b74]: https://github.com/studiometa/productive-tools/commit/8a29b74
[3c9d6e6]: https://github.com/studiometa/productive-tools/commit/3c9d6e6
[2dfe416]: https://github.com/studiometa/productive-tools/commit/2dfe416
[5557df1]: https://github.com/studiometa/productive-tools/commit/5557df1
[3559391]: https://github.com/studiometa/productive-tools/commit/3559391
[0f65f07]: https://github.com/studiometa/productive-tools/commit/0f65f07
[#14]: https://github.com/studiometa/productive-tools/pull/14
[#15]: https://github.com/studiometa/productive-tools/pull/15
[#16]: https://github.com/studiometa/productive-tools/pull/16

## [0.7.0] - 2026-02-02

### Added

- **MCP**: `include` parameter to fetch related resources in a single request ([34019d6], [#12])
- **MCP**: `help` action for resource-specific documentation with filters, fields, and examples ([5c7c67b], [#12])
- **MCP**: `query` parameter for text search on list actions ([ce971b8], [#12])
- **CLI**: 7 new report types for advanced reporting ([c851dff], [#11])
  - `invoice` - Invoice amounts, status, outstanding balances
  - `payment` - Payment tracking and cash flow
  - `service` - Service-level budget vs worked time
  - `task` - Task completion and workload metrics
  - `company` - Client profitability analysis
  - `deal` - Sales pipeline and deal metrics
  - `timesheet` - Timesheet approval status
- **MCP**: Reports resource with 11 report types ([97c20e0], [#11])

### Changed

- **MCP**: Smart `compact` defaults - `false` for `get` actions, `true` for `list` ([34019d6], [#12])

[0.7.0]: https://github.com/studiometa/productive-tools/compare/0.6.4...0.7.0
[34019d6]: https://github.com/studiometa/productive-tools/commit/34019d6
[5c7c67b]: https://github.com/studiometa/productive-tools/commit/5c7c67b
[ce971b8]: https://github.com/studiometa/productive-tools/commit/ce971b8
[c851dff]: https://github.com/studiometa/productive-tools/commit/c851dff
[97c20e0]: https://github.com/studiometa/productive-tools/commit/97c20e0
[43897fa]: https://github.com/studiometa/productive-tools/commit/43897fa
[#11]: https://github.com/studiometa/productive-tools/pull/11
[#12]: https://github.com/studiometa/productive-tools/pull/12

## [0.6.4] - 2026-02-02

### Fixed

- **MCP**: Add `WWW-Authenticate` header on 401 responses to trigger OAuth re-authentication (RFC 6750) ([65aa7d5])

[0.6.4]: https://github.com/studiometa/productive-tools/compare/0.6.3...0.6.4
[65aa7d5]: https://github.com/studiometa/productive-tools/commit/65aa7d5

## [0.6.3] - 2026-02-02

### Added

- **MCP**: OAuth Protected Resource Metadata endpoint `/.well-known/oauth-protected-resource` (RFC 9728 / MCP spec 2025-03-26) ([aa25804])

[0.6.3]: https://github.com/studiometa/productive-tools/compare/0.6.2...0.6.3
[aa25804]: https://github.com/studiometa/productive-tools/commit/aa25804

## [0.6.2] - 2026-02-02

### Added

- **MCP**: Prepublish script to sync CLI dependency version automatically ([ed4293c])

[0.6.2]: https://github.com/studiometa/productive-tools/compare/0.6.1...0.6.2
[ed4293c]: https://github.com/studiometa/productive-tools/commit/ed4293c

## [0.6.1] - 2026-02-02

### Fixed

- **MCP**: Pin CLI dependency to ^0.6.0 to ensure formatBooking export is available

[0.6.1]: https://github.com/studiometa/productive-tools/compare/0.6.0...0.6.1

## [0.6.0] - 2026-02-02

### Added

- **CLI**: Companies resource with full CRUD support ([86ba32e], [#8])
- **CLI**: Comments resource for tasks, deals, and companies ([bf263a7], [#8])
- **CLI**: Timers resource for real-time tracking ([8e19f00], [#8])
- **CLI**: Deals resource for sales pipeline management ([1496a9d], [#8])
- **CLI**: Bookings resource for scheduling ([381a9df], [#8])
- **CLI**: Reports resource for time/project/budget/person reports ([c6c0cd4], [#8])
- **CLI**: Task create/update commands ([f28defc], [#8])
- **MCP**: Success page after OAuth authorization ([537a598], [#6])
- **CI**: JUnit test reports for Codecov ([8880538], [#10])
- **CI**: Security workflow with npm audit and Semgrep ([e0e5197], [db471fa], [#9])
- **CI**: Renovate configuration for automated dependency updates ([12f79cf], [#9])
- **CI**: CODEOWNERS for security-sensitive files ([d9d8dc5], [#9])
- Pre-commit hooks with husky, lint-staged, and Semgrep ([2462b82], [#9])
- Type-aware linting with oxlint ([d68dc10], [#8])

### Changed

- **MCP**: Refactored handlers into 13 focused modules ([8a10051], [#8])
- oxlint upgraded to v1.43.0 with typescript, import, vitest, promise, node plugins ([d68dc10], [#8])
- oxfmt configured with Studio Meta preferences ([294b323], [#8])
- Consolidated to single root CHANGELOG.md ([ca186cc])

### Fixed

- Dockerfile runs as non-root user ([781dd4b], [#9])
- postbuild.js uses safe format strings ([f20c87d], [#9])
- crypto.ts specifies GCM auth tag length ([e75a3f5], [#9])

[0.6.0]: https://github.com/studiometa/productive-tools/compare/0.5.0...0.6.0
[86ba32e]: https://github.com/studiometa/productive-tools/commit/86ba32e
[bf263a7]: https://github.com/studiometa/productive-tools/commit/bf263a7
[8e19f00]: https://github.com/studiometa/productive-tools/commit/8e19f00
[1496a9d]: https://github.com/studiometa/productive-tools/commit/1496a9d
[381a9df]: https://github.com/studiometa/productive-tools/commit/381a9df
[c6c0cd4]: https://github.com/studiometa/productive-tools/commit/c6c0cd4
[f28defc]: https://github.com/studiometa/productive-tools/commit/f28defc
[537a598]: https://github.com/studiometa/productive-tools/commit/537a598
[8880538]: https://github.com/studiometa/productive-tools/commit/8880538
[e0e5197]: https://github.com/studiometa/productive-tools/commit/e0e5197
[db471fa]: https://github.com/studiometa/productive-tools/commit/db471fa
[12f79cf]: https://github.com/studiometa/productive-tools/commit/12f79cf
[d9d8dc5]: https://github.com/studiometa/productive-tools/commit/d9d8dc5
[2462b82]: https://github.com/studiometa/productive-tools/commit/2462b82
[d68dc10]: https://github.com/studiometa/productive-tools/commit/d68dc10
[8a10051]: https://github.com/studiometa/productive-tools/commit/8a10051
[294b323]: https://github.com/studiometa/productive-tools/commit/294b323
[ca186cc]: https://github.com/studiometa/productive-tools/commit/ca186cc
[781dd4b]: https://github.com/studiometa/productive-tools/commit/781dd4b
[f20c87d]: https://github.com/studiometa/productive-tools/commit/f20c87d
[e75a3f5]: https://github.com/studiometa/productive-tools/commit/e75a3f5
[#6]: https://github.com/studiometa/productive-tools/pull/6
[#8]: https://github.com/studiometa/productive-tools/pull/8
[#9]: https://github.com/studiometa/productive-tools/pull/9
[#10]: https://github.com/studiometa/productive-tools/pull/10

## [0.5.0] - 2026-02-02

### Changed

- **MCP**: Consolidated 13 tools into single `productive` tool with `resource` and `action` parameters ([a622bc1], [#4])
- **MCP**: Token overhead reduced by 86% (~1,300 → ~180 tokens) ([#4])
- **MCP**: Compact output mode enabled by default for list responses ([#4])
- **MCP**: Default page size reduced from 50 to 20 items ([#4])

### Fixed

- **CI**: Simplified GitHub release notes ([f0ef187], [#5])

[0.5.0]: https://github.com/studiometa/productive-tools/compare/0.4.6...0.5.0
[a622bc1]: https://github.com/studiometa/productive-tools/commit/a622bc1
[f0ef187]: https://github.com/studiometa/productive-tools/commit/f0ef187
[#4]: https://github.com/studiometa/productive-tools/pull/4
[#5]: https://github.com/studiometa/productive-tools/pull/5

## [0.4.6] - 2026-02-02

### Fixed

- **MCP**: Tool execution correctly passes credentials to ProductiveApi ([e50803d])

[0.4.6]: https://github.com/studiometa/productive-tools/compare/0.4.5...0.4.6
[e50803d]: https://github.com/studiometa/productive-tools/commit/e50803d

## [0.4.5] - 2026-02-02

### Fixed

- Repository URL now points to productive-tools monorepo ([ce27b36])

[0.4.5]: https://github.com/studiometa/productive-tools/compare/0.4.4...0.4.5
[ce27b36]: https://github.com/studiometa/productive-tools/commit/ce27b36

## [0.4.4] - 2026-02-02

### Changed

- Version is now dynamically injected from package.json at build time ([9f66138])

[0.4.4]: https://github.com/studiometa/productive-tools/compare/0.4.3...0.4.4
[9f66138]: https://github.com/studiometa/productive-tools/commit/9f66138

## [0.4.3] - 2026-02-02

### Fixed

- **CI**: Tag pattern updated to match tags without v prefix ([fff06a8])

[0.4.3]: https://github.com/studiometa/productive-tools/compare/0.4.2...0.4.3
[fff06a8]: https://github.com/studiometa/productive-tools/commit/fff06a8

## [0.4.2] - 2026-02-02

### Added

- **MCP**: Version info in server startup logs ([db8bea3])

### Fixed

- **MCP**: Use centralized version constant ([b51d506])

[0.4.2]: https://github.com/studiometa/productive-tools/compare/0.4.1...0.4.2
[db8bea3]: https://github.com/studiometa/productive-tools/commit/db8bea3
[b51d506]: https://github.com/studiometa/productive-tools/commit/b51d506

## [0.4.1] - 2026-02-02

### Fixed

- **MCP**: Use centralized version constant ([b51d506-2])

[0.4.1]: https://github.com/studiometa/productive-tools/compare/0.4.0...0.4.1
[b51d506-2]: https://github.com/studiometa/productive-tools/commit/b51d506

## [0.4.0] - 2026-02-01

### Added

- **MCP**: OAuth 2.0 support for Claude Desktop ([f46e8bd], [#3])

[0.4.0]: https://github.com/studiometa/productive-tools/compare/v0.3.0...0.4.0
[f46e8bd]: https://github.com/studiometa/productive-tools/commit/f46e8bd
[#3]: https://github.com/studiometa/productive-tools/pull/3

## [0.3.0] - 2026-02-01

### Added

- **CLI**: Renderer infrastructure with pluggable output rendering system ([e5fa4fc], [cc93bf8])
- **CLI**: Budget links - clickable links to budgets in terminal output ([76966a4])

### Changed

- **CLI**: Command architecture split into modular files ([14ad00b], [6df0e37], [0538e59], [fcfd100], [1e8df6e], [1535a27])
- **CLI**: Centralized error handling with Context/DI pattern ([07c5302], [1b399c4])
- **CLI**: Refactored all commands to use new renderer system ([bad60f9], [fdcdd3f], [33ea6cb], [5251a31])

### Fixed

- CI workflow now builds CLI before running MCP tests ([76966a4])

[0.3.0]: https://github.com/studiometa/productive-tools/compare/0.2.4...v0.3.0
[e5fa4fc]: https://github.com/studiometa/productive-tools/commit/e5fa4fc
[cc93bf8]: https://github.com/studiometa/productive-tools/commit/cc93bf8
[76966a4]: https://github.com/studiometa/productive-tools/commit/76966a4
[14ad00b]: https://github.com/studiometa/productive-tools/commit/14ad00b
[6df0e37]: https://github.com/studiometa/productive-tools/commit/6df0e37
[0538e59]: https://github.com/studiometa/productive-tools/commit/0538e59
[fcfd100]: https://github.com/studiometa/productive-tools/commit/fcfd100
[1e8df6e]: https://github.com/studiometa/productive-tools/commit/1e8df6e
[1535a27]: https://github.com/studiometa/productive-tools/commit/1535a27
[07c5302]: https://github.com/studiometa/productive-tools/commit/07c5302
[1b399c4]: https://github.com/studiometa/productive-tools/commit/1b399c4
[bad60f9]: https://github.com/studiometa/productive-tools/commit/bad60f9
[fdcdd3f]: https://github.com/studiometa/productive-tools/commit/fdcdd3f
[33ea6cb]: https://github.com/studiometa/productive-tools/commit/33ea6cb
[5251a31]: https://github.com/studiometa/productive-tools/commit/5251a31

## [0.2.4] - 2026-01-21

### Added

- **Dynamic Argument Completion** - Intelligent autocomplete from local cache ([6a6382c])
  - Config keys completion for `config set/get` commands
  - Project names completion for `--project` flag
  - Service names completion for `--service` flag
  - Person names completion for `--assignee` and `--person` flags
  - Hidden `__completion_helper` command for shell scripts
  - Works in Bash, Zsh, and Fish shells
  - Fast and responsive using SQLite cache
  - Graceful fallback when cache is empty

[0.2.4]: https://github.com/studiometa/productive-tools/compare/0.2.3...0.2.4
[6a6382c]: https://github.com/studiometa/productive-tools/commit/6a6382c

## [0.2.3] - 2026-01-21

### Added

- **Shell Completion** - Automatic installation of tab completion for Bash, Zsh, and Fish ([a634018], [d9a16f7])
  - `completion` command installs to standard directories without editing RC files
  - Installs to `~/.local/share/bash-completion/completions/` (Bash)
  - Installs to `~/.local/share/zsh/site-functions/` (Zsh)
  - Installs to `~/.config/fish/completions/` (Fish)
  - `--print` flag to output script without installing
  - Smart directory detection with fallback to user-local paths
  - Comprehensive help with troubleshooting instructions

### Fixed

- Suppress SQLite experimental warning globally ([1e92112])
  - Warning no longer appears on any CLI command
  - Applied at module load time for complete coverage

[0.2.3]: https://github.com/studiometa/productive-tools/compare/0.2.2...0.2.3
[a634018]: https://github.com/studiometa/productive-tools/commit/a634018
[d9a16f7]: https://github.com/studiometa/productive-tools/commit/d9a16f7
[1e92112]: https://github.com/studiometa/productive-tools/commit/1e92112

## [0.2.2] - 2026-01-21

### Fixed

- Suppress SQLite experimental warning during module import

[0.2.2]: https://github.com/studiometa/productive-tools/compare/0.2.1...0.2.2

## [0.2.1] - 2026-01-21

### Added

- **Secure Keychain Storage** - Cross-platform secure credential storage ([20b8c1e])
  - macOS: Keychain Access (via `security` CLI)
  - Linux: libsecret (via `secret-tool` CLI)
  - Automatic fallback to config file when keychain is unavailable
  - API tokens are automatically stored securely

[0.2.1]: https://github.com/studiometa/productive-tools/compare/0.2.0...0.2.1
[20b8c1e]: https://github.com/studiometa/productive-tools/commit/20b8c1e

## [0.2.0] - 2026-01-21

### Added

- **SQLite Cache** - High-performance unified cache with SQLite backend ([94cc95d], [92a1e4b], [de9f8de], [9616f81])
  - Replaces file-based cache with single SQLite database
  - Stale-while-revalidate pattern for faster responses
  - Background refresh queue for cache updates
  - `cache status` command shows cache statistics
  - `cache clear` command to purge cache
  - `cache queue` command to view pending refresh jobs
- **Custom API Command** - `api` command for direct API requests ([9ec58a9], [28a3dce])
  - Supports GET, POST, PATCH, DELETE methods
  - Field auto-typing with `--field` and `--raw-field`
  - Pagination support with `--paginate`
  - File input with `--input`
- **Kanban View** - `tasks list --format kanban` displays tasks in columns by status ([d7d1d2b])
  - Groups tasks by workflow status name
  - Shows task number, title, and assignee
  - Clickable task links in terminal
- **Enhanced Tasks Output** - Improved task list and get commands ([a696ac2], [7f0e8ec])
  - Shows task number, project, assignee, workflow status
  - Displays worked time vs estimate with over-budget highlighting
  - Clickable links for projects and assignees
- **Terminal Hyperlinks** - Underlined clickable links in supported terminals ([79f2858])
- **CLI Arguments for Credentials** - Pass `--token`, `--org-id`, `--user-id` directly
- Comprehensive AI Agent Integration Guide with CLI argument examples
- Cache architecture documentation ([8c5b8a5])

### Fixed

- Remove unsupported API filters (archived, active, completed) that caused 400 errors
- Projects list now works correctly with Productive.io API
- People list returns all results without filtering issues
- Tasks list works without completion filter errors

### Changed

- Migrated from file-based cache to SQLite for better performance ([de9f8de])
- Updated documentation to match fox-pilot style guide
- Enhanced README with better structure and examples
- Improved error messages and API compatibility

[0.2.0]: https://github.com/studiometa/productive-tools/compare/0.1.0...0.2.0
[94cc95d]: https://github.com/studiometa/productive-tools/commit/94cc95d
[92a1e4b]: https://github.com/studiometa/productive-tools/commit/92a1e4b
[de9f8de]: https://github.com/studiometa/productive-tools/commit/de9f8de
[9616f81]: https://github.com/studiometa/productive-tools/commit/9616f81
[9ec58a9]: https://github.com/studiometa/productive-tools/commit/9ec58a9
[28a3dce]: https://github.com/studiometa/productive-tools/commit/28a3dce
[d7d1d2b]: https://github.com/studiometa/productive-tools/commit/d7d1d2b
[a696ac2]: https://github.com/studiometa/productive-tools/commit/a696ac2
[7f0e8ec]: https://github.com/studiometa/productive-tools/commit/7f0e8ec
[79f2858]: https://github.com/studiometa/productive-tools/commit/79f2858
[8c5b8a5]: https://github.com/studiometa/productive-tools/commit/8c5b8a5

## [0.1.0] - 2026-01-16

### Added

#### Core Features

- **CLI Tool** - Complete command-line interface for Productive.io API
- **Zero Dependencies** - Built entirely with native Node.js APIs (fetch, streams, fs)
- **TypeScript Support** - Full type definitions and type-safe API client
- **Multi-format Output** - JSON, CSV, Table, and Human-readable formats

#### Commands

- **Configuration** - Manage credentials with XDG-compliant storage
  - `config set/get/validate/clear`
- **Projects** - List and retrieve project information
  - `projects list/get` with pagination and sorting
- **Time Entries** - Full CRUD operations on time tracking
  - `time list/get/add/update/delete` with filtering by date, person, project
- **Tasks** - View task information
  - `tasks list/get` with project filtering
- **People** - Browse team members
  - `people list/get`
- **Services** - List available services
  - `services list`
- **Budgets** - View budget information
  - `budgets list` with project filtering

#### AI Agent Optimization

- Structured JSON output for all commands
- Consistent error response format with status codes
- Non-interactive, scriptable commands
- Environment variable configuration
- Deterministic output suitable for parsing
- Exit code conventions (0=success, 1=error)

#### Developer Experience

- **Testing** - 210 tests with 92.38% coverage
  - Vitest test runner
  - Comprehensive unit and integration tests
  - Mock API responses for reliable testing
- **CI/CD** - GitHub Actions workflows
  - Automated testing on push and PR
  - Coverage reporting with Codecov
  - Multi-format coverage reports (text, JSON, HTML, LCOV)
- **Code Quality** - Modern tooling
  - oxlint for fast linting
  - oxfmt for code formatting
  - TypeScript strict mode
  - Pre-publish build validation

#### Documentation

- Comprehensive README with usage examples
- Contributing guide for new developers
- API documentation with TypeScript types
- Environment variable reference
- XDG Base Directory compliance documentation

#### Library Usage

- Exported API client for programmatic use
- Type-safe methods for all API endpoints
- Configuration helpers
- Error handling utilities

### Technical Details

- **Node.js 24+** required (native fetch, type stripping)
- **Vite 6** for fast builds
- **TypeScript 5** with strict type checking
- **Native APIs** only - no runtime dependencies
- **ESM** module format
- **XDG** compliant configuration storage

[0.1.0]: https://github.com/studiometa/productive-tools/releases/tag/0.1.0
