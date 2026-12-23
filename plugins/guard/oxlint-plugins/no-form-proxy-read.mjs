// Flags form.watch(...) and form.formState reads; a subscription (form.watch(callback)) is allowed.
export default {
  rules: {
    "no-form-proxy-read": {
      meta: { type: "problem" },
      create(context) {
        const isForm = (callee, name) =>
          callee.type === "MemberExpression" && callee.object.name === "form" && callee.property.name === name;
        const report = (node) => context.report({ node, message: "[96] form.watch()/formState are stale under the React compiler; use useWatch, useFormState or form.getValues()." });
        return {
          CallExpression(node) {
            const first = node.arguments[0]?.type;
            if (isForm(node.callee, "watch") && first !== "ArrowFunctionExpression" && first !== "FunctionExpression") {
              report(node);
            }
          },
          MemberExpression(node) {
            if (isForm(node, "formState")) report(node);
          },
        };
      },
    },
  },
};
