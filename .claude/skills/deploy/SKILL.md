---
name: deploy
description: Deploy the portfolio to GitHub Pages (salman-ahmed.site) through the GitHub Actions workflow.
disable-model-invocation: true
---

Deploys run in CI: `.github/workflows/deploy.yml` builds `dist/` and publishes it to GitHub Pages, which serves https://salman-ahmed.site/. Every push to `master` deploys automatically, so this skill is for re-deploying or checking a deploy.

1. Preflight. Stop and report to the user if any of these fail:
   - `git fetch origin && git status -sb` shows local `master` is not behind `origin/master` (CI deploys what's on GitHub, not local changes)
   - `npm run build` passes locally, so a broken build isn't pushed to CI
2. Trigger a deploy with `gh workflow run deploy.yml --ref master`, unless a push already started one (check `gh run list --workflow deploy.yml --limit 3`).
3. Watch it: `gh run watch <run-id> --exit-status`. If it fails, show the failing step's log (`gh run view <run-id> --log-failed`) and stop. Don't try to fix it during a deploy.
4. Report the deployed commit and tell the user to check https://salman-ahmed.site/ (Pages can take a minute to update).
