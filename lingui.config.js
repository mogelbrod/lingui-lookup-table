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
  format: formatter()
});
