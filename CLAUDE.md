# ts-ianf-strict-baseline

See README.md. `devbox run -- task check` runs everything, and must pass before finishing a change.

- After changing `src/core/listing.ts`, run `devbox run -- task rulebook-coverage`, then `check`.
- `docs/eslint-rules-to-build.md` lists every ESLint rule the baseline still needs. When a clause needs a rule the baseline doesn't have, or a requirement for a planned rule arrives or changes, add or change its entry in the same change, in the form the file gives, and don't build the rule in that change. Build one rule to a session, test-first, and delete its entry in the change that adds it. `src/rulebook/eslintRulesToBuild.test.ts` fails on an entry that is incomplete, that names a clause the listing lacks or covers in full, or that names a rule that exists.

## Being phased out

The TypeScript preset, `~/projects/typescript/presets/ts-preset-ianf-strict-2`, replaces this baseline as the way a project gets its checks: don't add features for projects to use here. The preset and agent-payment-gate still link this checkout by absolute path, the preset for its ESLint rules through the `./plugin` export, so it can't move or go until those rules move into the preset or a package of their own and agent-payment-gate stops linking it. It stays on the old task layout, outside the agent worktree pool, and its `rulebook` check fails against code-rulebook since 34da430.
