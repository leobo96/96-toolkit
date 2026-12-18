import { rule as italianCopyJson } from "./italian-copy-json.mjs";
import native from "./native-ports.mjs";
import p2 from "./plugin2.mjs";
import p3 from "./plugin3.mjs";
import hallmark from "./hallmark.mjs";

export default {
  meta: { name: "plannix" },
  rules: {
    ...p2.rules,
    ...p3.rules,
    ...native.rules,
    ...hallmark.rules,
    "italian-copy-json": italianCopyJson,
  },
};
