# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this repo is

The shared source for the elmah.io AI plugins: `skills/`, `agents/` and the `tests/` that check them.
It knows nothing about individual plugins. Manifests, MCP config, icons, READMEs, versions, changelogs
and packaging live in the plugin repositories listed in `sync.json`. Do not add any plugin-specific
file here (no `.claude-plugin/`, `.cursor-plugin/`, `.openai-plugin/`, `.mcp.json`, marketplace files or
per-plugin build scripts). The only place that names the plugin repos is `sync.json`.

## Syncing

`scripts/sync-skills.mjs` copies the folders in `sync.json` (`skills`, `agents`) into every repo listed
there and touches nothing else in them. CI runs it (the `sync-plugins` job, secret `PLUGIN_SYNC_TOKEN`)
after the evals pass on `main`, and on the `repo-split` branch with the evals skipped. Without the
secret it only says what it would sync. Run `node scripts/sync-skills.mjs` for a dry run (set
`PLUGIN_SYNC_TOKEN` to compare against the real repos). The synced folders in the plugin repos are
overwritten on every sync, so never edit them there.

A skill or agent change only reaches users when each plugin repo cuts a release (version bump and
changelog). After finishing a change to a skill or the agent, remind the user that each plugin repo
needs a release. Don't bump versions here: there are none.

Agent frontmatter is restricted by the Claude plugin directory for unverified organizations: only
`name`, `description` and `model`, no `tools` or `background`, and no scripts or package files in a
plugin repo.

## Tests

The evals run every skill and the agent against a mock MCP server (see `tests/README.md`). They load
a throwaway plugin that `tests/run-eval.mjs` builds from `skills/` and `agents/` into `tests/.harness/`.
They use real API credit in CI, so don't re-run them needlessly.

## Commits and pushes

Always ask before committing or pushing, even after being told to go ahead with a task.
