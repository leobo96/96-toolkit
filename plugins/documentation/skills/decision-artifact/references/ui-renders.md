# Renders for a UI choice

A card about how something looks carries one picture per option, so the person compares what they will ship, not three sentences.

## Before drawing
- Read the repo's design decisions and `DESIGN.md`. A covered choice gets no card: follow what was decided.
- Run the design-repository gate (references first). Put the borrowed pattern's link in the option's `ref`; never copy a screen.

## The renders
- 2 or 3 options that differ on one named axis (layout, density, hierarchy, interaction). A change of colour or wording alone is one option, unless the wording is the choice.
- When the piece exists, option A is today's, unchanged.
- Same crop, same viewport, same data for every option, with content that strains the layout (longest name, many rows, empty). A card for a phone surface is rendered at 390 px.
- Take them from the real rendered page or a story, with the variant injected at run time (`page.addStyleTag`, `page.evaluate`). Never edit product files to make a picture. A new surface with no page yet gets a throwaway mockup using the repo's tokens.
- No customer data, names, emails or secrets in a picture: mocks only.

## On the page
- Save as `renders/<card id>-<option letter>.png` and publish the files with `index.html` and `data.json`. Keep each under 1 MB.
- `alt` says what differs, in one line.
- Recommend one option and say why in its `why`.

## After the vote
- Record the choice where the repo keeps design decisions, and delete any throwaway mockup.
