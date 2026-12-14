# Publishing science news

You can write and publish using a browser and your GitHub account. You do not need to install Hugo or use a terminal.

## Create an article

1. Open the repository on GitHub and go to `content/news`.
2. Choose **Add file → Create new file**.
3. In the filename box, enter `your-article-name/index.md`. Use lowercase words separated by hyphens. The folder name becomes the article URL, so keep it stable after publication.
4. Copy this template, including the `---` lines:

```markdown
---
title: 'Your article title'
date: '2026-12-14T09:00:00+05:30'
draft: true
description: 'A short sentence inviting the reader into the story.'
topic: 'Physics'
author: 'Your name'
---

Begin with a question or observation.

## Explain the idea

Write short paragraphs in plain language.

## Why it matters

Connect the explanation to something familiar.

## References

- [A useful source](https://example.org)
```

5. Replace the title, date, description, topic, author, and article text. Dates use the Indian time offset `+05:30`; change the offset if appropriate. Dates in the future will be excluded until a later build.
6. Choose **Commit changes**, select **Create a new branch for this commit and start a pull request**, and use a descriptive branch name, such as `news/your-article-name`.
7. Ask the editor to review the pull request. GitHub checks whether Hugo can build the site and whether internal links work.
8. When ready, change `draft: true` to `draft: false` on that branch. Once checks pass and review is complete, merge into `main` to publish.

**A public repository exposes draft source too.** `draft: true` only keeps the article off the generated website. Do not store confidential drafts here.

The initial workflow validates pull requests; it does not create a hosted visual preview. GitHub's Markdown preview shows basic formatting but not the final theme or Hugo's equation rendering. A maintainer can use `hugo server --buildDrafts` for a full local preview. Repository rules must be configured separately if mandatory approval is needed.

## Markdown basics

```markdown
## Section heading

**Bold**, *italic*, and [a link](https://example.org).

- A list item
- Another item

> A short quotation, with attribution and a source link.

| Quantity | Unit |
| --- | --- |
| Distance | metre |
```

Do not add another `#` top-level heading: the article title already supplies one.

Use Markdown rather than raw HTML. HTML tags are deliberately omitted, and the production workflow treats that warning as a failed check. This keeps scripts and embedded HTML out of published articles.

For a title with an apostrophe, double the apostrophe inside the single-quoted value:

```yaml
title: 'What is inside Earth''s atmosphere?'
```

## Images and captions

On the article branch, open the article folder and choose **Add file → Upload files**. Add a JPG, PNG, or WebP image you own or have permission to use. Resize large photos before uploading; aim for under 500 KB where practical.

Reference it from `index.md` using the filename:

```markdown
![A clear description of what the image shows](experiment.jpg "A short explanatory caption")

*Figure 1. A short explanatory caption. Credit: the image creator.*
```

The text in square brackets is alternative text for people who cannot see the image. The italic paragraph provides the visible caption. Include attribution required by the image licence. Avoid uploading SVGs from untrusted sources.

The sample articles use the optional `illustration` field with built-in values `sky`, `moon`, and `leaf`. Omit that field for a regular article; images in the article body work independently.

## Equations

Use LaTeX between `\(` and `\)` for inline mathematics:

```text
Energy and mass are related by \(E = mc^2\).
```

Use `$$` for an equation on its own line:

```text
$$
F = ma
$$
```

Hugo renders equations to MathML at build time. Modern browsers display them without downloading scripts. Invalid LaTeX fails the build so the published website stays intact.

## Update or remove content

Edit the existing `index.md` on a new branch and submit a pull request. Keep the folder name unchanged to preserve existing links. To unpublish, set `draft: true` and merge. Deleting or unpublishing does not erase public Git history or copies already downloaded.

## Publication timing

Merging to `main` triggers deployment. Future-dated articles require a new build after their date arrives; they do not appear automatically when the clock reaches the publication time. Use **Actions → Check and publish Hugo → Run workflow** when needed.

