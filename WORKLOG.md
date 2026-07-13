# Worklog

## 2026-07-13 - Public release hardening for 2.0.4

**What changed**: Added CI across supported development runtimes, contribution and security guidance, a production-only TypeScript build, and a registry-count test. Corrected public metadata from 90+ or 101 tools to the actual 102 tools, including `ir_auth_status`. The npm build now cleans `dist` before compiling and excludes test files and helpers from the package.

**Verification**: All 143 tests passed, the production build passed, `npm pack --dry-run` contained 75 entries with no tests or test helpers, and current-tree plus full-history gitleaks scans reported no findings. npm reports 2.0.4 as the current public version.

**Decisions made**: Keep Node 18 as the runtime floor in package metadata, while running development and CI on Node 20 or newer because Vitest 4 requires Node 20. Keep Image Relay and Canto names and marks outside the MIT license and use GitHub private vulnerability reporting.

---

## 2026-04-06 — 1Password CLI fallback for credential resolution

**What changed**: Added optional 1Password CLI fallback to credential resolution at startup. When an API key is not set, the server can resolve a caller-provided `op://` reference with a 10-second timeout. The fallback is a silent no-op if 1Password CLI is unavailable.

**Decisions made**: Used `execFileSync` instead of a shell to avoid command-injection behavior. Kept the environment variable path primary and the 1Password lookup optional.

**Left off at**: Published and pushed.

**Open questions**: None.

---



## 2026-03-22 — Ralph Loop: 5 new tools, bug fixes, field-level API gaps closed

**What changed**: Ran 10-iteration Ralph Loop review of the entire MCP server. Added 5 new tools (ir_create_upload_job, ir_check_upload_job_status, ir_create_file_version, ir_complete_file_version, ir_get_catalog). Fixed .json suffix bug on upload/version endpoints. Added missing fields to existing tools: dimension IDs on ir_create_product, summary on ir_update_catalog, 7 image transform params on ir_create_quick_link, 4 custom fields on ir_invite_user. /simplify review caught a silent gap in upload job status formatting (finished:false branch) and an unnecessary intermediate variable. 96→101 tools, 131→142 tests. README updated to match.

**Decisions made**:
- Upload job and file version tools provide JSON management endpoints only — binary chunk transfer is excluded since MCP is JSON-only. This means the server handles job lifecycle but the actual chunk POST requires an external HTTP client.
- `dupicate` endpoint spelling is intentional — it matches the actual Image Relay API typo. Not a bug in our code.
- `terms: null` in upload_file_from_url is intentional per API docs ("terms can be null").
- Kept small reference list endpoints (catalogs, categories, templates, dimensions) as non-paginated apiRequest calls — these are typically <50 items.

**Left off at**: API coverage is complete for all JSON endpoints. Remaining items from prior sessions still apply:
- Exclude `*.test.*` from npm tarball
- Consider npm publish of v2.1.0 with the new tools
- The `finished: false` vs `finished: null` distinction in upload job status should be verified against the live API when possible

**Open questions**:
- Quick link `purpose` field: live docs say required, scraped docs were ambiguous. Changed to required — verify this doesn't break existing callers that omit it.

---

## 2026-03-21 — README, MCP connector sync, Fantastical integration

**What changed**: Created comprehensive GitHub README with marketing-forward design (centered logo, badge bar, 96-tool reference across 16 collapsible sections). Added Image Relay + META MCP servers to dotfiles config (manifest.json, productivity.json) and chat sync script (sync-connectors-to-chat) with logo PNGs. Installed Image Relay as DXT extension in Claude Chat. Added Fantastical MCP to Claude Code via the DXT binary already installed in Claude Chat. Updated credentials/apple README to reflect distribution.p12 now present. All 4 repos (imagerelay-mcp-server, dotfiles, scripts, credentials) committed and pushed.

**Decisions made**:
- Image Relay uses the process environment variable `IMAGERELAY_API_KEY`.
- META excluded from Claude Chat install since no access tokens are configured yet — script will pick it up automatically when tokens are added.
- Fantastical added to Claude Code by pointing directly to the DXT binary at `~/Library/Application Support/Claude/Claude Extensions/ant.dir.gh.flexibits.fantastical-mcp/server/FantasticalMCP.app/Contents/MacOS/FantasticalMCP`.

**Left off at**: Everything is deployed and working. Remaining items:
- Exclude `*.test.*` files from npm tarball (they compile to dist/ and ship unnecessarily — add a `tsconfig.build.json` or tweak `files` in package.json)
- Consider adding Image Relay `update-asset-thumbnail` if binary upload support is ever needed

**Open questions**:
- Fantastical DXT path is hardcoded to the Chat extension directory — if the extension updates, the binary path could change. May want a symlink or lookup.

---

## 2026-03-21 — Complete API coverage: 33 new endpoints, bug fixes, npm 2.0.0 publish

**What changed**: Expanded from ~57 to ~91 MCP tools covering the entire Image Relay API (except binary uploads and chunked file uploads which aren't MCP-compatible). Added 3 new tool modules (invited-users, permissions, custom-attributes) and significantly expanded products.ts with variants, dimensions, templates, and catalog CRUD. Fixed 5 endpoint bugs found by cross-referencing scraped docs against live API. Bumped to v2.0.0 and published to npm. Test suite grew from 104 to 131 tests.

**Decisions made**:
- Skipped chunked file uploads (multi-step stateful workflow doesn't fit single MCP tool calls) and update-asset-thumbnail (requires binary octet-stream upload, not JSON). These are the only two API features not covered.
- Used PATCH for variant updates per API docs — required adding PATCH to the api-client's allowed methods.
- SSO user creation uses `role_id` (string) rather than `permission_id` (int) — the API naming is inconsistent across endpoints.
- Bumped to 2.0.0 since adding 33 endpoints is a major expansion.

**Left off at**: Package is published and feature-complete. Next steps would be:
- Exclude test files from npm tarball (add `tsconfig.build.json` that excludes `*.test.ts`, or update the `files` field)
- Add a README with usage instructions and tool listing
- Consider adding the `update-asset-thumbnail` endpoint if binary upload support is needed (would require streaming the file through axios with different Content-Type)

**Open questions**:
- The API docs list some ID params as `string` type (folder_id in upload, keyword_ids) while our code sends numbers. Works fine with Rails APIs but could be tightened if the API ever enforces strict typing.

---
