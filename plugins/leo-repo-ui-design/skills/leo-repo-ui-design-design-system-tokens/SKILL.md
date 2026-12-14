---
name: leo-repo-ui-design-design-system-tokens
description: Use when defining semantic design tokens — the only place raw values live. Each name says what the value is for, not how it looks.
user-invocable: false
---
# Design-system tokens

Tokens hold every raw value in one place. A screen asks for a job (`--critical`, `--type-title`), never a look (`red`, `24px`).

## Output shape

Deliver `tokens.css` with sections: Colour, Spacing, Type, Other (elevation, border radius, motion, state colours).

## Rules

- Every raw value lives in tokens and nowhere else
- Token names describe purpose, not appearance (`--critical` not `--red`)
- Design decisions about which tokens exist and why are recorded in `DESIGN.md`; `tokens.css` holds values only
- One word in code, contract and Figma for every name a screen uses
