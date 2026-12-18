// Ported from biome-plugins/no-envelope-typed-execute.grit (GritQL)
// Original message: [96] execute() takes a minimal named-fields input, never the envelope type.
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-envelope-typed-execute": mk((context) => {
      return {
      MethodDefinition(node) {
    if (node.key.type === "Identifier"){
      if (node.key.type === "Identifier" && node.key.name === "execute" && node.value) {
        const ret = node.value.returnType;
        if (ret && !(ret.typeAnnotation?.type === "TSVoidKeyword")) {
          context.report({ node: ret, message: "[96] execute() takes a minimal named-fields input, never the envelope type.", loc: ret.loc });
          return;
        }
        for (const p of node.value.params) {
          if (p.typeAnnotation && p.typeAnnotation.typeAnnotation &&
              p.typeAnnotation.typeAnnotation.type === "TSTypeReference" &&
              /EnvelopeSchema$/.test(
                p.typeAnnotation.typeAnnotation.typeName?.name || "")) {
            context.report({
              node: p.typeAnnotation.typeAnnotation,
              message: "[96] execute() takes a minimal named-fields input, never the envelope type.",
              loc: p.typeAnnotation.loc,
            });
            return;
          }
        }
      }
      }
      },
      };
    }),
  },
};
