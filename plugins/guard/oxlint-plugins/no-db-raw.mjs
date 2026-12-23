// Flags db.raw in repository files (*Repo.ts, *.repo.ts, *Repository.ts), tests excluded.
export default {
  rules: {
    "no-db-raw": {
      meta: { type: "problem" },
      create(context) {
        if (!/repo(sitory)?\.ts$/i.test(context.filename)) return {};
        const unwrap = (node) =>
          node?.type === "TSNonNullExpression" || node?.type === "TSAsExpression" ? unwrap(node.expression) : node;
        const isDb = (node) => {
          const target = unwrap(node);
          return /^db$|_db$|Db$/.test(target?.name ?? target?.property?.name ?? "");
        };
        const report = (node) => context.report({ node, message: "[96] No db.raw in a repo: add a typed helper or client method to the db abstraction and call that." });
        return {
          MemberExpression(node) {
            const key = node.computed ? node.property.value : node.property.name;
            if (key === "raw" && isDb(node.object)) report(node);
          },
          VariableDeclarator(node) {
            const takesRaw = node.id.type === "ObjectPattern" && node.id.properties.some((p) => p.key?.name === "raw");
            if (takesRaw && node.init && isDb(node.init)) report(node);
          },
        };
      },
    },
  },
};
