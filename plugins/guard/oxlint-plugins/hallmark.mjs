// Ported from Hallmark's sloplint.mjs as Oxlint JS rules.
// ESLint-compatible create(context) visitors, loaded through jsPlugins in .oxlintrc.json.
const mk = (create) => ({ meta: { type: "problem" }, create });

const TRANSITION_ALL = /(?:^|[ \t])transition:all\b/;
const ANIMATE_LAYOUT = /(?:^|[ \t])(transition|animation):(?:[^,]+,)*(?![^,]*\b(transform|opacity)\b)[^;]*(?:width|height|top|left|margin|padding)\b/;
const INTERACTIVE_SELECTOR = /(?:button|input|a|select|textarea|\[role="?button"?\]|\[tabindex])/i;

function readText(context) {
  return context.sourceCode.getText ? context.sourceCode.getText() : context.getSourceCode().getText();
}

function filename(context) {
  return context.filename || context.getFilename ? context.getFilename() : "<unknown>";
}

export default {
  rules: {
    // Hallmark floor: never `transition: all`
    "no-transition-all": mk((context) => ({
      Program(node) {
        const text = readText(context);
        const lines = text.split("\n");
        for (let i = 0; i < lines.length; i++) {
          if (TRANSITION_ALL.test(lines[i])) {
            context.report({
              node,
              message: "Never `transition: all` — name the properties (transition-colors, transition-opacity, transition-transform)",
              loc: { line: i + 1, column: lines[i].indexOf("transition") + 1 },
            });
          }
        }
      },
    })),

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

    // Hallmark floor: every interactive element has `:focus-visible`
    "focus-visible-required": mk((context) => ({
      Program(node) {
        const text = readText(context);
        const lines = text.split("\n");
        let interactiveLine = null;
        let focusLine = null;
        for (let i = 0; i < lines.length; i++) {
          if (INTERACTIVE_SELECTOR.test(lines[i]) && !/focus-visible|:focus/.test(lines[i])) {
            interactiveLine = i + 1;
          }
          if (/:focus-visible/.test(lines[i])) {
            focusLine = i + 1;
          }
        }
        if (interactiveLine && !focusLine) {
          context.report({
            node,
            message: "Every interactive element must have a `:focus-visible` state appearing instantly",
            loc: { line: interactiveLine, column: 1 },
          });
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

