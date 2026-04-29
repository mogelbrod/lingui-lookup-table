# Lingui Lookup Patterns

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server (runs on port 3333):
   ```bash
   npm start
   ```

3. Build and serve the production build (runs on port 3333):
   ```bash
   npm run build-serve
   ```

The app will dynamic-import `./locale/${locale}.po` via `@lingui/vite-plugin`.
