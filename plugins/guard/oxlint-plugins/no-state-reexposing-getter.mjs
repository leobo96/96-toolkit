// Ported from biome-plugins/no-state-reexposing-getter.grit (GritQL)
// Original message: [96] Getter only re-exposes private state (`return this.#field`, `this.#state.<same name>`, `this._field`); expose behavior or a readonly field instead.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-state-reexposing-getter": mk((context) => {
      return {
      Program(node) {
    // Ported from .grit rule but requires manual review of GritQL semantics
    context.report({ node, message: "[96] Getter only re-exposes private state (`return this.#field`, `this.#state.<same name>`, `this._field`); expose behavior or a readonly field instead." + " (port pending)", loc: node.loc });

      },
      };
    }),
  },
};
