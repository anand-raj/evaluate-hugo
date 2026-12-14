# Science Notes

A responsive, dependency-light science publication built with **Hugo 0.161.1 Extended**. Source and Markdown content live in GitHub; GitHub Actions builds and publishes to GitHub Pages. The custom theme uses local CSS, system fonts, original SVG illustrations, and server-rendered MathML. No npm install, database, remote fonts, or browser JavaScript is required.

## Read and publish

- [Author guide](docs/AUTHORING.md): create articles, add images and equations, and submit changes from GitHub.
- [Deployment guide](docs/DEPLOYMENT.md): repository setup, Pages settings, and troubleshooting.
- Public pages: Home, About Us, Contact Us, News, and individual articles.

## Local preview

Install Hugo **0.161.1 Extended**, then run:

```sh
hugo server --buildDrafts
```

Open the address Hugo prints. Stop with Ctrl+C. The draft preview is for local use; the production workflow excludes drafts and future-dated articles.

Build and validate (Node.js 22 or newer is needed only for the check script):

```sh
hugo --gc --minify --panicOnWarning
node scripts/check-site.mjs public
```

Test a custom deployment path by overriding both the Hugo build URL and the checker's `SITE_BASE_URL` environment variable. The standard build checks the `baseURL` from `hugo.toml`.

## Structure

```text
content/           Editable pages and news article bundles
archetypes/news/   Template for a new article
layouts/           Small custom Hugo theme
assets/css/        Responsive styles, fingerprinted by Hugo
static/images/     Original SVG illustrations and favicon
docs/              Authoring and deployment instructions
scripts/           Dependency-free generated-site checks
.github/workflows/ Build on PRs; publish main to GitHub Pages
```

## Configuration

Edit `hugo.toml` to change the site title, description, public repository URL, or contact email. The initial contact method is a public GitHub issue; set `params.contactEmail` and update the Contact Us text to switch to email. Do not use the account's private email address without permission.

The three introductory science articles are evaluation content. Review editorial content before promoting the site beyond evaluation. RSS, sitemap, social metadata, a 404 page, image loading hints, equation rendering, print styles, reduced-motion support, and keyboard focus styles are included.

## Security and maintenance

- Markdown raw HTML stays disabled. Do not change `unsafe` to `true` to work around content errors.
- Keep unpublished confidential material out of a public repository, including its Git history.
- The workflow checks downloaded Hugo release checksums and pins GitHub Actions to full commit SHAs.
- Pull requests build with read-only permissions. Only the deployment job receives Pages and OIDC write permissions; checkout does not persist credentials.
- Do not commit tokens, `.env` files, generated output, or personal information.
- When updating Hugo or action pins, build and check the site before merging. Enable GitHub branch rules if strict editor approval is required; the documented review workflow alone does not enforce approval.
- GitHub Pages serves the public site. Custom server response headers cannot be configured by this repository.

