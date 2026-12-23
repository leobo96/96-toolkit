// Ported from Hallmark's sloplint.mjs as Oxlint JS rules.
// ESLint-compatible create(context) visitors, loaded through jsPlugins in .oxlintrc.json.
const mk = (create) => ({ meta: { type: "problem" }, create });

const TRANSITION_ALL = /\btransition(?:-property)?\s*:\s*(?:[^;{}]*,\s*)?all(?![a-zA-Z0-9-])|(?:^|[\s:])!?transition-all(?=[\s!;\]]|$)/;
const TRANSITION_KEY = /^(?:Webkit|Moz|ms)?[Tt]ransition(?:Property)?$/;
const ALL_IN_LIST = /(?:^|,)\s*all(?![a-zA-Z0-9-])/;
const ANIMATE_LAYOUT = /(?:^|[ \t])(transition|animation):(?:[^,]+,)*(?![^,]*\b(transform|opacity)\b)[^;]*(?:width|height|top|left|margin|padding)\b/;

function readText(context) {
  return context.sourceCode.getText ? context.sourceCode.getText() : context.getSourceCode().getText();
}

function filename(context) {
  return context.filename || context.getFilename ? context.getFilename() : "<unknown>";
}

export default {
  rules: {
    // Hallmark floor: never `transition: all`. Strings only, so comments are not flagged.
    "no-transition-all": mk((context) => {
      const check = (node, value) => {
        if (typeof value === "string" && TRANSITION_ALL.test(value)) {
          context.report({
            node,
            message: "Never `transition: all` — name the properties (transition-colors, transition-opacity, transition-transform)",
          });
        }
      };
      return {
        Literal: (node) => check(node, node.value),
        TemplateElement: (node) => check(node, node.value.raw),
        Property(node) {
          const key = node.key.name ?? node.key.value;
          const value = node.value.type === "TemplateLiteral" ? node.value.quasis[0].value.raw : node.value.value;
          if (TRANSITION_KEY.test(key) && typeof value === "string" && ALL_IN_LIST.test(value)) {
            context.report({ node, message: "Never `transition: all` — name the properties" });
          }
        },
      };
    }),

    // Hallmark floor: never animate layout properties (width, height, top, left)
    "no-layout-animation": mk((context) => ({
      Program(node) {
        const text = readText(context);
        const lines = text.split("\n");
        for (let i = 0; i < lines.length; i++) {
          if (ANIMATE_LAYOUT.test(lines[i])) {
            context.report({
              node,
              message: "Never animate width/height/top/left — animate transform/opacity instead",
              loc: { line: i + 1, column: 1 },
            });
          }
        }
      },
    })),

    // Hallmark floor: no invented metrics, testimonials, logo walls or case-study counts
    "no-invented-metrics": mk((context) => ({
      Program(node) {
        const text = readText(context);
        const invented = /\b(?:99%|10x|2x faster|#1|trusted by [\d,]+|over [\d,]+ customers|[\d,]+\+ reviews|rated [\d.]+ \/ 5)/i;
        const lines = text.split("\n");
        for (let i = 0; i < lines.length; i++) {
          if (invented.test(lines[i])) {
            context.report({
              node,
              message: "Never an invented metric, testimonial, logo wall or case-study count",
              loc: { line: i + 1, column: 1 },
            });
          }
        }
      },
    })),

    // Hallmark floor: no eyebrow (middle-dot meta strings / arrows glued to link text)
    "no-eyebrow": mk((context) => ({
      Program(node) {
        const text = readText(context);
        const lines = text.split("\n");
        const eyebrow = /\b\d{1,3}\s*[·•]\s*|→|->|›|»\s*$/;
        for (let i = 0; i < lines.length; i++) {
          if (eyebrow.test(lines[i].trim())) {
            context.report({
              node,
              message: "Never an eyebrow — cut middle-dot meta strings and arrows glued to link text",
              loc: { line: i + 1, column: 1 },
            });
          }
        }
      },
    })),

    // Hallmark floor: hero headline, one sentence and primary action visible without scrolling
    "hero-above-fold": mk((context) => ({
      Program(node) {
        const text = readText(context);
        const hasHero = /<hero|hero|className="?[^"]*hero/.test(text);
        const hasH1 = /<h1\b/.test(text);
        const hasAction = /<button\b|<a\b[^>]*href/.test(text);
        if (hasHero && !(hasH1 && hasAction)) {
          context.report({
            node,
            message: "The hero's headline, one sentence and primary action must all be visible at 1280 x 800 without scrolling",
            loc: { line: 1, column: 1 },
          });
        }
      },
    })),
  },
};

