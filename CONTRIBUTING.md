# Contributing

This repo holds the shared skills and agent for the elmah.io AI plugins.
Contributions, such as new skills and fixes to existing ones, are welcome.

## Adding or editing a skill

Skills live in `skills/<skill-name>/SKILL.md`.

**Naming**: kebab-case, leading with the action the user is trying to take —
`debug-production-error`, `check-uptime-status`. Prefer a verb the user would
actually say over a noun describing the domain.

**Frontmatter**: every `SKILL.md` needs

```yaml
---
name: skill-name
description: What it does, and when an agent should reach for it.
---
```

`description` is what the model uses to decide whether to invoke the skill
unprompted, so be specific about the trigger ("the user shares an error ID,
message text, or stack trace") rather than generic ("helps with errors").

**Body**: follow the existing skills as the template — a "When To Use" list, a
numbered "Workflow" naming the exact MCP tools to call and in what order, an
"Output Shape" example, and a "Guardrails" section covering what not to do
(don't fabricate data, ask before guessing which log, cap list lengths, etc.).
Guardrails are load-bearing: they're usually there because an earlier version
did the wrong thing.

## Adding or editing the agent

`agents/deployment-watchdog.md` follows the same frontmatter idea, plus
`model`. The Claude plugin directory refuses `tools` and `background` from
organizations that aren't verified, so don't add them. Other fields are documented in [Claude Code's plugin
reference](https://code.claude.com/docs/en/plugins-reference). Use a real
model identifier (`sonnet`, `opus`, `haiku`) — not `fast`, which is a Claude
Code session toggle, not a valid subagent model value.

## Testing your change

Before opening a PR, run the eval suite in `tests/` — it drives the real
`claude` CLI against a mock MCP server with synthetic fixture data, so it
needs no elmah.io credential:

```sh
cd tests
npm install
ANTHROPIC_API_KEY=sk-... node run-eval.mjs
```

If you added or changed a skill's workflow, add or update the matching
`tests/<skill-name>/eval.yaml` scenario. See `tests/README.md` for the
assertion schema. CI runs the full suite on every push and PR.

## Where things live

This repository only holds the skills, the agent and the tests. Manifests, MCP config, icons and
packaging live in the plugin repositories listed in `sync.json`, and CI copies `skills/` and
`agents/` into them. A change here reaches users through a new release of each plugin, which is
made in that plugin's repository.

## License

Contributions are accepted under the repo's [Apache 2.0 license](LICENSE).
