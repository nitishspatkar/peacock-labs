# Design

## The idea

A research journal for people who are responsible for software. The page is black and white, set in strong type on a ruled grid. Only the logo has colour.

The page answers a visitor's questions in this order: What do you do? Does it apply to me? How do you work? What have you investigated? Who are you? How do I reach you?

## Principles

1. **Clear before clever.** Someone who reads only the opening and the titles in the first grid should be able to say what we offer.
2. **Trust comes from specifics:** method, evidence, what the client receives, and stated limits. We do not call ourselves experts.
3. **One dramatic moment:** the question "Who will maintain what you build?" in very large type. Everything else stays calm.
4. **The areas of work are examples.** The last row of the grid always invites other questions.
5. **Lines, not boxes.** No cards, shadows, rounded corners or icons.

## The grids

Pressing a title opens its article. The open article turns black and grows, and the others make room.

- Wide screens: one open article per grid. The first area of work is open from the start, to show that the articles open.
- Up to 1099 pixels (areas of work) and 1239 pixels (questions, and the areas of work when they use four columns): two columns, and the open article takes the full width.
- Phones: a feed. Articles open in place and stay open until they are closed.
- Without JavaScript, every article is open.

To add or remove an area, copy or delete one `<article class="cell">` in `index.html`. Give the title button and the article body a new matching pair of `aria-controls` and `id`. The script counts the areas. Six or eight use three columns. Seven uses four on the first row and three on the second.

## Colour

| Variable | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#fff` | `#000` | Page |
| `--ink` | `#000` | `#fff` | Text, lines, open articles |
| `--soft` | `#555` | `#adadad` | Introductions and captions |
| `--grey` | `#bdbdbd` | `#6a6a6a` | Shapes in the project marks |
| `--accent` | `#2430c4` | `#99a3ff` | Logo, and the focus outline |
| `--teal` | `#007a72` | `#45b8ac` | Logo only |
| `--bronze` | `#b56a00` | `#e0a04a` | Logo only |

## Type

- **Schibsted Grotesk** for headings, menu, buttons and captions. Weight 600 for headings.
- **STIX Two Text** for reading text, 17 pixels and up.
- Sentence case everywhere. No capitals for labels, no coloured words in headings.

## Logo

A dot and five feathers, each longer than the last. The colours run from bronze through teal to blue as the feathers grow. Keep it lopsided. Do not turn it into a symmetrical fan.

## Project marks

Each project has one small animated drawing. They follow one rule, taken from "Close the Loop":

> One dot, one movement, and a finished shape that says the title.

- Only the black dot and flat grey shapes. No outlines around the mark, no shadows, no text. In an open black article the dot is white.
- 1.3 to 2 seconds, with the easing `cubic-bezier(.5, 0, .3, 1)`: slow start, slow finish.
- The line never shows ahead of the dot that draws it.
- The finished drawing must make sense without motion and stay clear at 72 pixels.
- The project name stands below its mark. It is the only place where the humour of the names shows.
- Overkill is the one exception: it uses a hammer blow with a hard hit, because that is the joke.

The keyframes for lines are generated. A path is sampled at equal steps in time, and the same samples drive both the dot and the length of the line. To change a path, generate both again.

## Voice

Professional, precise and confident. Complete sentences.

- Name the service first, then say who it is for.
- Describe what we do and what the client receives. No slogans, jokes or rhythmic one-liners in the text.
- State limits openly. It is part of the promise.
- No em dashes, superlatives or promises about transformation. No "solutions" without saying what they are.
- Do not claim that everybody knows, thinks or does something.
- British spelling.
