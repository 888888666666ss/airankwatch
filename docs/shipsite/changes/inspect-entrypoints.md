# Site and event implementation entrypoints: inspection findings

## Verified repository evidence

The supplied repository snapshot and matched file index contain only `README.md`. Its contents are a project heading (`airankwatch`) and the same name on the next line. No framework, page entrypoint, hosting configuration, analytics loader or settings implementation, CSP, events route, D1 binding, migration, or `owner-accounts.md` is exposed in this snapshot.

The pinned base commit `3dbba891387b` is reported as the current head of the default branch. That establishes the inspection baseline but provides no additional implementation evidence.

## Implementation paths and unresolved evidence

- **Production analytics:** No production page or analytics source path is verified. The requested `analyticsTags` values and production-only behavior are supplied by the Change, not discovered in repository code. A safe follow-up must locate the actual live page entrypoint and its privacy/consent logic before adding loaders; preserve existing consent and existing GA4 initialization, and load only missing vendors. No CSP file or policy is verified, so the applicable policy and reporting hosts must be located before editing it.
- **Events POST:** No `/api/_site/events` handler or hosting/router entrypoint is verified. The Change names `functions/api/_site/events.ts` with `onRequestPost` as one possible Pages Functions implementation, but this snapshot does not establish that the repository uses Pages Functions or that this path is active. The follow-up must verify the actual hosting structure and ensure the POST is handled before static-asset fallback.
- **D1 and migration:** No Worker configuration, D1 binding, or migration directory/file is verified. Therefore the existing binding name, whether a database is bound, whether any binding is unrelated, and the current migration chain are all unknown. There is no evidence here to select or alter a database binding, create a migration safely, or confirm the `sid` schema state. Inspect the actual Worker configuration and complete ordered migrations first; preserve unrelated bindings and do not guess a database target or ID.
- **Owner plan:** `owner-accounts.md` is not present in the supplied file index. The Events contract quoted in the task is the available instruction, not a verified repository plan file.

## Safe follow-up

This is an entrypoint inventory only, not an implementation recommendation to modify configuration. Once the relevant files are available, trace the production page and consent path, identify the active hosting router and Worker D1 bindings, and inspect the full migration chain before choosing a route or additive migration. Until then, no specific application, deployment, or database configuration path can be verified as safe to change.
