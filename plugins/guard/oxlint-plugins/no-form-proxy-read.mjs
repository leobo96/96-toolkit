// Flags form/methods .watch(...) and .formState reads, also destructured; a subscription (watch(callback)) is allowed.
export default {
  rules: {
    "no-form-proxy-read": {
      meta: { type: "problem" },
      create(context) {
        const isForm = (node) => /^(form|methods)$/.test(node?.name ?? node?.property?.name ?? "");
        const isCallback = (node) =>
          node?.type === "ArrowFunctionExpression" ||
          node?.type === "FunctionExpression" ||
          (node?.type === "Identifier" && /^(on|handle)[A-Z]|Callback$/.test(node.name));
        const reads = (name) => name === "watch" || name === "formState";
        const report = (node) => context.report({ node, message: "[96] form.watch()/formState are stale under the React compiler; use useWatch, useFormState or form.getValues()." });
        return {
          CallExpression(node) {
            const callee = node.callee;
            if (callee.type === "MemberExpression" && callee.property.name === "watch" && isForm(callee.object)) {
              if (!isCallback(node.arguments[0])) report(node);
            }
          },
          MemberExpression(node) {
            if (node.property.name === "formState" && isForm(node.object)) report(node);
          },
          VariableDeclarator(node) {
            if (node.id.type !== "ObjectPattern" || !node.init) return;
            const fromHook = node.init.type === "CallExpression" && /^useForm(Context)?$/.test(node.init.callee.name ?? "");
            if ((fromHook || isForm(node.init)) && node.id.properties.some((p) => reads(p.key?.name))) report(node);
          },
        };
      },
    },
  },
};
