import { defineConfig } from '@lingui/cli';
import { formatter } from '@lingui/format-po';

export default defineConfig({
  locales: ["en", "pseudo"],
  sourceLocale: "en",
  pseudoLocale: "pseudo",
  catalogs: [{
    path: "src/locale/{locale}",
    include: ["src"]
  }],
  format: formatter(),
  macro: {
    jsxPlaceholderAttribute: '_t',
    jsxPlaceholderDefaults: {
      a: 'a',
      b: 'b',
      br: 'br',
      code: 'code',
      div: 'div',
      em: 'em',
      hr: 'hr',
      i: 'i',
      li: 'li',
      p: 'p',
      small: 'small',
      span: 'span',
      strong: 'strong',
      sub: 'sub',
      sup: 'sup',
    },
  }
});
