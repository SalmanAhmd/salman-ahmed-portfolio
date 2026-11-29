---
name: deploy
description: Build and deploy the portfolio to GitHub Pages (salman-ahmed.site).
disable-model-invocation: true
---

Deploy publishes `dist/` to the `gh-pages` branch, which serves https://salman-ahmed.site/.

1. Preflight. Stop and report to the user if any of these fail:
   - `git status --porcelain` is empty (clean tree)
   - the current branch is `master`, since changes land through PRs
   - `git fetch origin && git status -sb` shows `master` is not behind `origin/master`
2. Run `npm run deploy`. The `predeploy` script runs `npm run build` (`tsc -b && vite build`) first. If the build fails, show the errors and stop. Don't try to fix them during a deploy.
3. Check that `dist/CNAME` exists and contains `salman-ahmed.site`. If it's missing, the custom domain breaks.
4. Report the deployed commit (`git rev-parse --short HEAD`) and tell the user to check https://salman-ahmed.site/ (GitHub Pages can take a minute to update).
