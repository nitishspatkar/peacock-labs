# Rules for AI assistants

Read `TODO.md` and `docs/DESIGN.md` before changing anything. Check `docs/DECISIONS.md` before proposing an idea: it may have been tried and dropped.

## How to work

- Work on one thing at a time. When it is done, tick it off in `TODO.md`.
- If a request conflicts with a design rule or with "Keep it this way" in `TODO.md`, say so before you build it.
- Record a changed direction in `docs/DECISIONS.md`, in one or two lines.
- Keep changes small. Do not reformat or restructure files that the task does not touch.

- This repository may be public. Never copy anything from `*.private.md` files into code, documents, commit messages or issues.

## Technical limits

- Plain HTML, CSS and JavaScript. No framework, library, package or build step without a decision recorded first.
- No requests to other servers: no hosted fonts, embeds or CDNs. The only exception is GoatCounter.
- Use relative paths (`styles.css`, not `/styles.css`). GitHub Pages may serve the site from a subfolder.
- Use the colour variables in `styles.css`. Every colour needs a light and a dark value.
- Do not edit the generated numbers in `marks.css`.

## Never invent

No clients, testimonials, results, numbers, names or project claims. If a fact is missing, ask for it or leave it open in `TODO.md`.

## Before you call something done

- Check widths of 320, 375, 768, 1280 and 1920 pixels, in light and dark mode.
- Check with reduced motion switched on, and with the keyboard only.
- Check the browser console for errors.
- Read new copy against the voice rules in `docs/DESIGN.md`. No em dashes.
