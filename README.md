# Peacock Labs website

One page, in plain HTML, CSS and a small script. No build step, no dependencies, nothing loaded from other servers.

## Look at it locally

Check the page here before you push. GitHub Pages only shows what is already on `main`.

```
python3 -m http.server 8770
```

Then open http://localhost:8770. If that port is taken, use another free port. Any static server works.

## Files

| File | What it holds |
|---|---|
| `index.html` | All text and structure. Change copy here. |
| `styles.css` | Fonts, colours, spacing and layout, in page order |
| `marks.css` | Animation of the four project marks (partly generated, see `docs/DESIGN.md`) |
| `script.js` | Opens the articles in the grids, plays the project marks, prepares the contact message |
| `impressum.html`, `privacy.html` | Legal pages. Drafts, with blanks marked "To be added" |
| `404.html` | Shown by GitHub Pages for unknown addresses |
| `fonts/` | Schibsted Grotesk and STIX Two Text, with their licences |
| `images/` | Logo and browser icon |
| `TODO.md` | What is open, what to decide, and what to keep |
| `docs/DESIGN.md` | Design principles, colours, type, marks and voice |
| `docs/DECISIONS.md` | What was decided and why, including ideas that were dropped |
| `docs/launch.private.md` | Private checks before launch. Git ignores it, so keep your own copy. |
| `AGENTS.md` | Rules for AI assistants such as Cursor |

## Publish with GitHub Pages

1. Push these files to the `main` branch of a repository. `index.html` must sit at the top level.
2. On GitHub, open Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`.
4. The address appears on the same page after a minute or two.

The page is marked `noindex`, which asks search engines not to list it. Anyone with the address can still open it, and so can anyone who sees the repository. Work through `TODO.md` before you share it.

Upload with Git, not by dragging the folder into the GitHub website: only Git respects `.gitignore`, which keeps the private notes out.

Pages needs a public repository on GitHub's free plan. Read the limits on commercial use before launch: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Change the company name or email

The name and address are written as plain text. Search all files for `Peacock Labs` and for `hello@peacock-labs.example` and replace them. `script.js` reads the address from `index.html`.
