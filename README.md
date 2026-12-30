# airankwatch
airankwatch

## Production source verification blocker

The available repository evidence identifies the pinned checkout as `9a5b91e2b1b687d1f467df780819fb985346502a` and reports default branch head `3dbba891387b`, two commits behind the pinned base, with no differing files. This does not establish that the checkout is the production repository, identify the production target branch, or confirm the production site root directory. The referenced commit `83b713bb` is not readable from the repository evidence.

Before product implementation, provide or verify the exact production GitHub repository, target branch, and site root directory, and grant readable scope for the actual application source in the matching fixed checkout, including the app entry, route for `/ai-search-visibility-tracker`, and manual snapshot tool source. Until those bindings and source paths are verified, the runnable baseline and product behavior cannot be confirmed; no application paths should be guessed or created.
