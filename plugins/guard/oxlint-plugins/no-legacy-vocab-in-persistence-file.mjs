// Ported from biome-plugins/no-legacy-vocab-in-persistence-file.grit (GritQL)
// Original message: [96] Legacy*/Deprecated*/LEGACY_* migration vocabulary belongs in the parallel <name>.sanitizer.ts, not in a .dao/.serializer/.model file; move it there and import it.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-legacy-vocab-in-persistence-file": mk((context) => {
      return {
      Identifier(node) {
    if (node.type === "Identifier"){
      if (/^(?:Legacy|Deprecated)[A-Za-z0-9]\w*$|^LEGACY_[A-Za-z0-9]\w*$/.test(node.name)) {
        context.report({ node, message: "[96] Legacy*/Deprecated*/LEGACY_* migration vocabulary belongs in the parallel <name>.sanitizer.ts, not in a .dao/.serializer/.model file; move it there and import it.", loc: node.loc });
      }
      }
      },
      };
    }),
  },
};
