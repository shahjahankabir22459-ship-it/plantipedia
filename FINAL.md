# Final Deployment Sign-Off

Plantipedia is ready to deploy to GitHub Pages via `.github/workflows/deploy.yml`.

- **Live URL:** https://shahjahankabir22459-ship-it.github.io/plantipedia/
- **Action required in GitHub:** Confirm **Settings → Pages → Source** is set to **GitHub Actions**.
- **Commit reminder:** This container has no `.git` directory, so confirm `package-lock.json` is committed to `main` when you push. No `.npmrc` is present or needed for `npm ci`.

## Workflow summary (`.github/workflows/deploy.yml`)

- **Triggers:** `push` to `main` and manual `workflow_dispatch`.
- **Permissions:** `contents: read`, `pages: write`, `id-token: write`.
- **Concurrency:** single group `pages` with `cancel-in-progress: false` (updated from `true`).
- **Jobs:**
  - **`build` (`ubuntu-latest`):**
    1. `actions/checkout@v4`
    2. `actions/setup-node@v4` (Node `22`, `cache: npm`)
    3. `npm ci`
    4. `npm run lint`
    5. `npm run build`
    6. **Verify build output** (fails the job with exit code `1` if `dist/index.html` is missing, any built asset path does not start with `/plantipedia/`, `dist/404.html` is missing, or `dist/sitemap.xml` is missing)
    7. `actions/configure-pages@v5`
    8. `actions/upload-pages-artifact@v3` (`path: dist`)
  - **`deploy` (`ubuntu-latest`, `needs: build`):**
    - Uses environment `github-pages` with URL `${{ steps.deployment.outputs.page_url }}`.
    - `actions/deploy-pages@v4` (`id: deployment`).
- **Action version pinning:** Every action is pinned to a major version (`checkout@v4`, `setup-node@v4`, `configure-pages@v5`, `upload-pages-artifact@v3`, `deploy-pages@v4`). Each action is used once.

## Checks & real outputs

| Check | Result |
| --- | --- |
| `npm run lint` (`tsc --noEmit`) | PASS (exit code `0`, no errors) |
| `npm run build` (`node scripts/validate-data.mjs && vite build`) | PASS (exit code `0`, zero warnings) |
| `npm ci --dry-run` (without `.npmrc`) | PASS (exit code `0`) |
| `dist/index.html` exists & asset paths start with `/plantipedia/` | PASS (all 4 built asset URLs verified) |
| `dist/404.html` exists | PASS |
| `dist/sitemap.xml` exists | PASS |
| `compile_applet` | PASS |
| `lint_applet` | PASS |
| `package-lock.json` present & synced with `package.json` | PASS (`lock root deps` and `lock root devDeps` match `package.json`) |
| `.npmrc` present | None (not required by `npm ci`) |
| YAML parser validation | Not installed (`PyYAML` absent in this container; file structure reviewed line by line) |

### Raw command outputs

#### `npm run lint`

```text
> plantipedia@1.0.0 lint
> tsc --noEmit
```

#### `npm run build`

```text
> plantipedia@1.0.0 build
> node scripts/validate-data.mjs && vite build

[Plantipedia data check OK] Validated 107 plants, 6 categories, and 6 ecosystem wings.
vite v8.4.6 building client environment for production...
transforming...
✓ 1750 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                             2.16 kB │ gzip:   0.87 kB
dist/assets/index-D2FsDZlN.css             65.70 kB │ gzip:  12.29 kB
dist/assets/rolldown-runtime-Dl_DZoUm.js    0.59 kB │ gzip:   0.35 kB
dist/assets/index-gyUhBwCQ.js             120.68 kB │ gzip:  25.54 kB
dist/assets/vendor-Br2r73Q5.js            470.23 kB │ gzip: 145.38 kB
dist/assets/embeddedCatalog-BRPrTs6a.js   649.77 kB │ gzip: 102.23 kB
✓ built in 1.10s
```

#### `npm ci --dry-run`

```text
added 30 packages in 685ms

10 packages are looking for funding
  run `npm fund` for details
```

#### Build output verification (`Verify build output` workflow step)

```text
Asset references in dist/index.html: [
  '/plantipedia/assets/index-gyUhBwCQ.js',
  '/plantipedia/assets/rolldown-runtime-Dl_DZoUm.js',
  '/plantipedia/assets/vendor-Br2r73Q5.js',
  '/plantipedia/assets/index-D2FsDZlN.css'
]
Build output verified: dist/index.html (/plantipedia/ assets), dist/404.html, and dist/sitemap.xml exist.
```

## Notes

- In `npm ci --dry-run`, the optional peer entries (`tsx` and `esbuild`) appear under Vite 8's optional peer graph in `package-lock.json` but are not in `package.json` dependencies or devDependencies. `npm ci --dry-run` succeeds cleanly without `.npmrc`.
- No feature code was changed in this final step.
- After pushing to `main` and confirming **Settings → Pages → Source: GitHub Actions**, open:
  **https://shahjahankabir22459-ship-it.github.io/plantipedia/**
