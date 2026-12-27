# CMP-01 to CMP-04 checks

Four rules decide which components a screen may use.

## Rules

- **CMP-01**: Build only with components that have a contract.
- **CMP-02**: No new variants beyond what a contract lists.
- **CMP-03**: If nothing fits, build a labelled `NewPart` (`name`, `job`, `why`, optional `base`). Unlabelled new parts fail.
- **CMP-04**: Never restyle a component with `style` attribute or style block.

## Output shape

Component-specific checks (e.g. MENU-01) and NewPart labelling checks.

## DESIGN.md gate

Your part: `components`. Flag any component or value not in the file.
