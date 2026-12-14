# GitHub Pages deployment

## Initial configuration

The planned repository name is `evaluate-hugo`. Create it under the intended GitHub account as a public repository for GitHub Pages on a free plan. Do not add an initial README if you will push this existing project.

Before pushing, update `hugo.toml`:

```toml
baseURL = 'https://YOUR-ACCOUNT.github.io/evaluate-hugo/'

[params]
  repository = 'https://github.com/YOUR-ACCOUNT/evaluate-hugo'
```

Keep the other existing parameters under `[params]`; do not add a second copy of the section. The trailing slash in `baseURL` and the repository path are significant. Navigation and assets use Hugo URL helpers to work under `/evaluate-hugo/`.

## Enable publishing

1. Push the source to the repository's `main` branch.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. In **Actions**, run **Check and publish Hugo** if the initial workflow did not deploy because Pages was not enabled yet.
4. Wait for the build and deploy jobs to succeed, then follow the deployment URL.
5. Verify Home, News, About Us, Contact Us, article images and equations on desktop and mobile.

An authenticated maintainer may instead enable Pages with:

```sh
gh api --method POST repos/YOUR-ACCOUNT/evaluate-hugo/pages -f build_type=workflow
```

## Review permissions

Give authors only the access they need. For enforced approval, configure a rule for `main` requiring a pull request, an independent approval, and the `build` status check. Ensure the repository plan supports the chosen rules. Do not require an independent reviewer for a solo evaluator unless a second maintainer is available.

The initial branch review convention is documented, but repository protection is not assumed to be enabled.

## Troubleshooting

- **Build fails:** Open the failed Actions job. Check front matter, image paths, and equation syntax. The last successfully deployed site remains available if a later build fails.
- **Pages returns 404:** Check Pages is enabled, the workflow has deployed successfully, and the address includes `/evaluate-hugo/`.
- **Images or styles fail:** Check `baseURL`, filename case, and the generated-site validation step.
- **Article missing:** Check `draft: false`, the publication date, and the most recent build result.
- **Contact:** The initial button opens a public GitHub issue. Configure `contactEmail` and update the Contact Us page when a dedicated email is available.

## Change the domain later

Configure the domain and DNS in GitHub Pages, update `baseURL`, and rebuild. Re-run the internal link checks. The templates support either a project subpath or a domain root.
