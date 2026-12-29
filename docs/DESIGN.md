# Design

## The idea

"Built by lunch. Yours for ten years." Building software got quick, owning it did not. The logo says the same: a small dot carries a tail. The dot is what you made. The feathers are everything that comes with it.

The page answers a visitor's questions in this order: Is this for me? What do you do? How do you think? Can you do it? Who are you? How do I reach you?

## Principles

1. **One loud thing per section.** Everything beside it is quiet.
2. **Say it once.** If two sections make the same point, cut one.
3. **Show how we think, not how good we are.** No client logos, outcome claims or service cards.
4. **Empty space is for emphasis, not for filling the page.** See the length limit in `TODO.md`.
5. **Neighbouring sections must not look alike.** Not every section can be a heading, an intro and a list.

## Colour

| Variable | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#dfdbd3` | `#1d1b18` | Page |
| `--paper` | `#f3f1ed` | `#2a2723` | Alternate sections |
| `--ink` | `#1c1916` | `#ece8e1` | Text, the dot |
| `--soft` | `#57514a` | `#b3aca2` | Secondary text |
| `--line` | `#b5aea3` | `#4c463f` | Dividers |
| `--blue` | `#2430c4` | `#99a3ff` | The one accent: marks, strike-through lines, focus |
| `--field` | `#2430c4` | `#2029a0` | Blue areas with white text |
| `--teal` | `#007a72` | `#45b8ac` | Logo, and the underline under "build" |
| `--bronze` | `#b56a00` | `#e0a04a` | Logo, and the underline under "study" |

Teal and bronze stay in the tail, apart from those two underlines. The words themselves stay in ink. Blue still underlines "teach", and remains the accent everywhere else.

## Type

- **Host Grotesk** for headings, menu, buttons and labels. Weight 500 for headings, 600 for emphasis.
- **Literata** for reading text, 17 pixels and up.
- Sentence case everywhere. No capitals for labels, no coloured words in headings.
- In What we do, study, build and teach may carry a short underline in bronze, teal and blue.

## Logo

A dot and five feathers, each longer than the last. The colours run from bronze through teal to blue as the feathers grow. Keep it lopsided. Do not turn it into a symmetrical fan.

## Project marks

Each project has one small animated drawing. They follow one rule, taken from "Close the Loop":

> One dot, one movement, and a finished shape that says the title.

- Only the black dot and flat blue shapes. No outlines around the mark, no shadows, no text.
- 1.3 to 2 seconds, with the easing `cubic-bezier(.5, 0, .3, 1)`: slow start, slow finish.
- The line never shows ahead of the dot that draws it.
- The finished drawing must make sense without motion and stay clear at 72 pixels.
- If a mark needs a caption, redraw it.
- Overkill is the one exception: it uses a hammer blow with a hard hit, because that is the joke.

The keyframes for lines are generated. A path is sampled at equal steps in time, and the same samples drive both the dot and the length of the line. To change a path, generate both again.

## Voice

Direct, dry and specific. Short sentences. The joke carries the point, it does not decorate it.

- Say what happens to people, not what technology enables.
- "We built", "we asked", "we teach". No "we empower", "we leverage" or "solutions".
- No em dashes, superlatives or promises about transformation.
- Do not claim that everybody knows, thinks or does something.
- British spelling.
- If a sentence would fit on any consultancy's website, rewrite it.
