// Ported from biome-plugins/prefer-array-methods.grit (GritQL)
// Original message: [96] Imperative loop or forEach; prefer array methods (reduce/filter/map/flatMap/some/every/find, Object.entries for objects). for...of is for await, early exit or pure side effects (call statements, no accumulating); use a classic for loop when declarative code is impossible; never for...of over Array.from({ length }).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "prefer-array-methods": mk((context) => {
      return {
      CallExpression(node) {
    if (node.callee.type === "MemberExpression" && node.callee.property.name === "forEach") {
      context.report({ node, message: "[96] Imperative loop or forEach; prefer array methods (reduce/filter/map/flatMap/some/every/find, Object.entries for objects). for...of is for await, early exit or pure side effects (call statements, no accumulating); use a classic for loop when declarative code is impossible; never for...of over Array.from({ length })." });
    }
      },
      ForOfStatement(node) {
    const bodyText = context.sourceCode.getText(node);
    if (/Array\.from\(\s*\{/.test(bodyText) ||
        (!bodyText.includes("await") && !bodyText.includes("break") &&
         !bodyText.includes("return") &&
         (/\.push\(/.test(bodyText) || /\.set\(/.test(bodyText) ||
          /\.add\(/.test(bodyText) || /\.unshift\(/.test(bodyText)))) {
      context.report({ node, message: "[96] Imperative loop or forEach; prefer array methods (reduce/filter/map/flatMap/some/every/find, Object.entries for objects). for...of is for await, early exit or pure side effects (call statements, no accumulating); use a classic for loop when declarative code is impossible; never for...of over Array.from({ length }).", loc: node.loc });
    }
      },
      ForInStatement(node) {
    context.report({ node, message: "[96] Imperative loop or forEach; prefer array methods (reduce/filter/map/flatMap/some/every/find, Object.entries for objects). for...of is for await, early exit or pure side effects (call statements, no accumulating); use a classic for loop when declarative code is impossible; never for...of over Array.from({ length }).", loc: node.loc });

      },
      ForStatement(node) {
    context.report({ node, message: "[96] Imperative loop or forEach; prefer array methods (reduce/filter/map/flatMap/some/every/find, Object.entries for objects). for...of is for await, early exit or pure side effects (call statements, no accumulating); use a classic for loop when declarative code is impossible; never for...of over Array.from({ length }).", loc: node.loc });

      },
      };
    }),
  },
};
