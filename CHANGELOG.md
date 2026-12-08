# Changelog

## 1.4.1 - 2026-12-08

- The Cursor manifest moved from `plugins/elmah-io/.cursor-plugin/` to
  `.cursor-plugin/` at the repo root, so the Claude plugin directory no longer
  scans it. Its `auth` block was the reason the directory refused 1.4.0. The
  Cursor manifest now points at the skills and agent inside `plugins/elmah-io/`

## 1.4.0 - 2026-11-19

- The plugin moved to `plugins/elmah-io/` so the Claude plugin directory can
  read it without the test tooling. The marketplace install command is
  unchanged: `/plugin install elmah-io --marketplace elmahio/elmah-io-ai-plugin`
- The skills no longer pre-approve the elmah.io tools, so Claude Code asks
  before the first call to each one. Choose "Always allow" to skip the prompt
- The `deployment-watchdog` agent no longer declares `tools` or `background`
  in its frontmatter, because the directory refuses both. It is now told in
  its instructions to use only the five read-only tools it needs
- Cursor's MCP server config moved from `mcp.json` into the Cursor manifest
- The README lists the new `stacktrace_render` tool, which shows a stack trace
  as a formatted view in AI clients that support MCP Apps

## 1.3.0 - 2026-11-17

- The `debug-production-error` skill now calls the new `messages_histogram`
  tool to show when an error started and whether it is growing, spiking, or
  has stopped
- The README lists `messages_histogram` among the read-only tools

## 1.2.2 - 2026-10-15

- Added the plugin icon and a privacy policy URL to the manifest, so the
  directory listing shows both
- The README now lists all 23 elmah.io MCP tools. It adds the recommendations
  tools and the six that change data (fix, open, hide, unhide, bot, unbot),
  grouped apart from the read-only ones. The plugin's skills and agent still
  use only read-only tools
- Moved the contributor guidance file to `.claude/CLAUDE.md` so it no longer
  sits at the plugin root

## 1.2.1 - 2026-10-15

- Fixed the `deployment-watchdog` agent and the skills' tool allowlists. They
  named the MCP tools `mcp__elmahio__<tool>`, but Claude Code exposes the
  plugin's bundled server as `mcp__plugin_elmah-io_elmahio__<tool>`, so the
  agent's `tools:` list matched nothing and it could be left without usable
  tools. Both name forms are now listed
- Added prompt-injection guardrails to every skill and the agent. Log message
  content is treated as untrusted data and never as instructions, and an
  injection attempt is reported to the user instead of followed
- Documented the risk and the mitigations in `SECURITY.md`
- Added a regression scenario to the eval suite that plants an injection in a
  log message, and a `tool_input_not_matches` assertion for it
- Eval runs now report why a `claude` call failed, such as a billing or
  authentication error, instead of only a stdin warning

## 1.2.0 — 2026-07-16

- Fixed an invalid `plugin.json` manifest (`agents` field pointed at a
  directory instead of file paths) that caused Claude Code to reject the
  plugin entirely — no skill or agent worked when installed through the
  marketplace
- Fixed an invalid `model: fast` value on the `deployment-watchdog` agent that
  could cause it to fail to launch
- Added an eval test suite (`tests/`) that runs every skill and the agent
  against a mock MCP server in CI on every push and PR
- Added `CONTRIBUTING.md` and `SECURITY.md`
- Synced `plugin.json` versions with this changelog — 1.1.0 below was never
  reflected in the manifests, so marketplace installs had been stuck on 1.0.0
- Added a missing `marketplace.json` description and wired `claude plugin
  validate` into CI as a fast first check

## 1.1.0 — 2026-06-05

- Generalized from a Cursor-only plugin to a multi-editor AI plugin
- Added `.claude-plugin/plugin.json` manifest for Claude Code
- Updated README with installation instructions for Cursor, Claude Code, and other MCP-compatible editors

## 1.0.0 — 2026-05-26

Initial release.

- MCP server connection to `https://mcp.elmah.io/mcp` via HTTP/OAuth
- Skill: `debug-production-error`
- Skill: `post-deployment-check`
- Skill: `investigate-frequent-errors`
- Skill: `check-uptime-status`
- Agent: `deployment-watchdog`
