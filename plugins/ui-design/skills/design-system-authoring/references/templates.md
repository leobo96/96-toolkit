# Design-system templates

Templates are whole screens built from components: a list page, a detail page and a form page. Each template has a contract.

## Output shape

Three templates in `src/templates/`: list, detail, form. Each has a contract (what it is, when to use it, never, which components it uses, which checks enforce it).

## Rules

- A screen starts from the template that fits its job
- Templates use only contracted components; no new variants, no restyling
