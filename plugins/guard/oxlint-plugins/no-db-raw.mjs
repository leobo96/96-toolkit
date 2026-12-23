// Flags db.raw in repository files (*repo*.ts).
export default {
  rules: {
    "no-db-raw": {
      meta: { type: "problem" },
      create(context) {
        if (!/repo[^/]*\.ts$/i.test(context.filename)) return {};
        return {
          MemberExpression(node) {
            const target = node.object;
            const name = target.name ?? target.property?.name;
            if (node.property.name === "raw" && name === "db") context.report({ node, message: "[96] No db.raw in a repo: add a typed helper or client method to the db abstraction and call that." });
          },
        };
      },
    },
  },
};
