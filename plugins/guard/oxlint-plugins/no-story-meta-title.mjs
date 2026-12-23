// Flags `title` on a story file's default export.
export default {
  rules: {
    "no-story-meta-title": {
      meta: { type: "problem" },
      create(context) {
        if (!context.filename.includes(".stories.")) return {};
        const objects = new Map();
        const unwrap = (node) =>
          node?.type === "TSSatisfiesExpression" || node?.type === "TSAsExpression" ? unwrap(node.expression) : node;
        return {
          VariableDeclarator(node) {
            const value = unwrap(node.init);
            if (value?.type === "ObjectExpression") objects.set(node.id.name, value);
          },
          ExportDefaultDeclaration(declaration) {
            const value = unwrap(declaration.declaration);
            const meta = value?.type === "Identifier" ? objects.get(value.name) : value;
            const node = meta?.properties?.find((property) => property.key?.name === "title");
            if (node) context.report({ node, message: "[96] No title: in story meta; let Storybook auto-title from the file path." });
          },
        };
      },
    },
  },
};
