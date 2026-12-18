// Ported from biome-plugins/no-vendor-sdk-in-modules.grit (GritQL)
// Original message: [96] A module or engine never imports a vendor SDK or its types: define a port in the module with domain types and map in `integrations/<vendor>/` (INTEGRATIONS_GUIDE.md).
const mk = (create) => ({
  meta: { type: "warn" },
  create,
});

export default {
  rules: {
    "no-vendor-sdk-in-modules": mk((context) => {
      return {
      Literal(node) {
    if (typeof node.value === "string"){
      if (/^(?:stripe|resend|airtable|mixpanel|@anthropic-ai\/sdk|svix)$/.test(node.value)) {
        context.report({ node, message: "[96] A module or engine never imports a vendor SDK or its types: define a port in the module with domain types and map in `integrations/<vendor>/` (INTEGRATIONS_GUIDE.md).", loc: node.loc });
        return;
      }
      }
      },
      };
    }),
  },
};
