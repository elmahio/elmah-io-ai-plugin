# elmah.io AI plugin: shared source

The skills and the agent behind the elmah.io plugins, plus the tests that check them. This repository
does not contain any plugin: manifests, MCP config, icons, READMEs and packaging live in the
plugin repositories listed in [`sync.json`](sync.json). CI copies `skills/` and `agents/` into each of them.

| Folder | What it is |
|---|---|
| `skills/` | The skills, one `SKILL.md` per folder |
| `agents/` | The agent definitions |
| `tests/` | Evals that run the skills and agents against a mock MCP server |
| `scripts/sync-skills.mjs` | Copies the shared folders to the repositories in `sync.json` |

See [CONTRIBUTING.md](CONTRIBUTING.md) to change a skill, and [SECURITY.md](SECURITY.md) for how the
skills and the agent are restricted.

## License

Apache 2.0, see [LICENSE](LICENSE)
