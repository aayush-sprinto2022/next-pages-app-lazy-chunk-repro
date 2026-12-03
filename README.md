# Pages Router: a lazy `import()` owned by `_app` fails with `turbopackLazyDynamicImports`

Minimal reproduction for `next dev` (Turbopack) with `experimental.turbopackLazyDynamicImports: true`.

## Steps

```sh
npm install
npm run dev          # generates components/heavy, then starts next dev on :3000
```

1. Open http://localhost:3000/ and click **Load lazy component from _app**.
   The component is `React.lazy(() => import('../components/AppLazy'))`, rendered from `pages/_app.js`.
2. Open http://localhost:3000/other and click **Load lazy component from this page**.
   Same pattern, but the lazy import is owned by a page.
3. Control: stop the server and run `LAZY=0 npm run dev` (the setting off), then repeat.

## Expected

Both lazy components render, as they do with the setting off.

## Actual

- The `_app`-owned component never renders. Its `lazy-compilation` chunk returns 404, and the dev server logs
  `PageNotFoundError: Cannot find module for page: route not found /_app`.
- The page-owned component renders.
- With `LAZY=0`, both render.

`components/heavy` (300 small generated modules) makes the lazily imported code take a moment to compile, as it does
in a real app. With a single tiny module the problem did not reproduce in our runs.

Seen on 16.4.5, 16.5.0 and 16.6.0-canary.1.
