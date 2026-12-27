# Methodology page discovery

## Confirmed repository facts

The supplied repository snapshot contains only `README.md`. Its contents are `# airankwatch` followed by `airankwatch`. The pinned base commit is the current head of the default branch, according to the supplied repository context.

The README does not identify an application framework, a `/methodology` entrypoint, page layout or styles, tool behavior, editable examples, or product evidence. No product behavior can be verified from the available snapshot.

## Missing evidence

Before writing visitor-facing methodology copy or changing a page, verify how the AI rank tracker handles manual snapshots and visibility scoring, what inputs and outputs it supports, and whether an example can be edited and run. Evidence is also needed for scoring observations, source and sample coverage, limitations, and the current tool-page layout, responsive input behavior, localization, and tracking. Do not infer these from the requested copy brief.

## Follow-up implementation paths to inspect

These are inspection targets, not confirmed paths in this repository:

- Repository manifest and routing configuration (for example, `package.json` and the framework's route files) to identify the framework and `/methodology` entrypoint.
- The methodology page source and its locale or translation files, if present, to preserve language and route conventions.
- The AI rank tracker page and shared tool-page components to verify the manual snapshot flow, editable example behavior, and placement of answers below the tool.
- Shared styles, responsive rules, and tracking integration used by the tool page.
- Product tests, fixtures, or documentation that substantiate scoring and measurement-limit claims.

Once those files are available, update the existing methodology route and its relevant shared components or styles only where verified behavior requires it. Preserve existing routes, localization, and tracking; do not invent product behavior when evidence is absent.