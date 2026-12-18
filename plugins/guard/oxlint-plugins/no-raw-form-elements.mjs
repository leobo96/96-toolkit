// Ported from biome-plugins/no-raw-form-elements.grit (GritQL)
// Original message: [96] No raw input/select/textarea/label; use the shared form primitives (exempt the primitive package via biome overrides).
const mk = (create) => ({
  meta: { type: "error" },
  create,
});

export default {
  rules: {
    "no-raw-form-elements": mk((context) => {
      return {
      JSXOpeningElement(node) {
    if (node.name.type === "JSXIdentifier") {
      const tag = node.name.name;
      if (/^(input|select|textarea|label)$/.test(tag)) {
        context.report({ node: node.name, message: "[96] No raw input/select/textarea/label; use the shared form primitives (exempt the primitive package via biome overrides).", loc: node.name.loc });
        return;
      }
      if (/^(table|thead|tbody|tfoot|tr|td|th)$/.test(tag)) {
        context.report({ node: node.name, message: "[96] No raw input/select/textarea/label; use the shared form primitives (exempt the primitive package via biome overrides).", loc: node.name.loc });
        return;
      }
      if (tag === "Card") {
        for (const attr of node.attributes) {
          if (attr.type === "JSXAttribute" &&
              attr.name.type === "JSXIdentifier" &&
              attr.name.name === "feedback" &&
              attr.value && typeof attr.value.value === "string" &&
              /secondary/.test(attr.value.value)) {
            context.report({ node: attr, message: "[96] No raw input/select/textarea/label; use the shared form primitives (exempt the primitive package via biome overrides).", loc: attr.loc });
            return;
          }
        }
      }
      if (tag === "Link") {
        let hasOnClick = false, hasHref = false;
        for (const attr of node.attributes) {
          if (attr.type === "JSXAttribute" &&
              attr.name.type === "JSXIdentifier") {
            if (attr.name.name === "onClick") hasOnClick = true;
            if (attr.name.name === "href") hasHref = true;
          }
        }
        if (hasOnClick && !hasHref) {
          context.report({ node, message: "[96] No raw input/select/textarea/label; use the shared form primitives (exempt the primitive package via biome overrides).", loc: node.loc });
        }
      }
      for (const attr of node.attributes) {
        if (attr.type === "JSXAttribute" &&
            attr.name.type === "JSXIdentifier" &&
            attr.name.name === "className" &&
            attr.value && typeof attr.value.value === "string") {
          const cls = attr.value.value;
          if (/(?:^|[\s:\"'’])(?:max-w|min-w|max-h|min-h|w|h)-\[[0-9.]+(?:px|rem)\]/.test(cls)) {
            context.report({ node: attr, message: "[96] No raw input/select/textarea/label; use the shared form primitives (exempt the primitive package via biome overrides).", loc: attr.loc });
            return;
          }
          if (/(?:^|[\s:\"'’])-?(?:gap|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|space-x|space-y)-[0-9]+(?:\.[0-9]+)?/.test(cls)) {
            context.report({ node: attr, message: "[96] No raw input/select/textarea/label; use the shared form primitives (exempt the primitive package via biome overrides).", loc: attr.loc });
            return;
          }
        }
      }
    }
      },
      JSXSelfClosingElement(node) {
    if (node.name.type === "JSXIdentifier") {
      const tag = node.name.name;
      if (/^(input|select|textarea|label)$/.test(tag)) {
        context.report({ node: node.name, message: "[96] No raw input/select/textarea/label; use the shared form primitives (exempt the primitive package via biome overrides).", loc: node.name.loc });
        return;
      }
      if (/^(table|thead|tbody|tfoot|tr|td|th)$/.test(tag)) {
        context.report({ node: node.name, message: "[96] No raw input/select/textarea/label; use the shared form primitives (exempt the primitive package via biome overrides).", loc: node.name.loc });
        return;
      }
    }
      },
      };
    }),
  },
};
