# Agent instructions

- Always commit and push changes to `main` after completing work. Do not leave finished changes uncommitted or only local.

## GitHub authentication

- Do not store `GH_TOKEN` or `GITHUB_TOKEN` in `~/.config/ai-tools/env.sh`.
- `gh` is logged in as `matyson5235`; the credential is stored in the system keyring and stays logged in.
- Git HTTPS pushes use the `gh auth git-credential` helper configured with `gh auth setup-git`.
- If auth is ever missing, run `gh auth login --hostname github.com --git-protocol https --web`, complete the device flow, then run `gh auth setup-git`.
- Verify with `gh auth status` before pushing. Never print or commit token values.
