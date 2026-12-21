# No className prop on design-system components

No component accepts a `className` prop. Layout/spacing/sizing (padding, margin, grid, flex, gap, width, height) is done either via component `tv()` variants (for component-internal look/layout states) or by wrapping the component in an HTML element (for context-dependent layout). Never pass `className` to a design-system component.