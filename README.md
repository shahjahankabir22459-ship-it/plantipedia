# Plantipedia

Living botanical encyclopedia built as a static website.

## How to publish on GitHub Pages

You can upload the whole folder via Git / GitHub Desktop, OR even upload just these **14 essential files** through GitHub's web uploader (no 100-file limit issue!):

- `.nojekyll`
- `index.html`
- `assets/` (all files inside)
- `src/assets/images/` (all 9 images inside)

The `data/` folder is also included for fast individual JSON loading. If `data/` is omitted or partially uploaded, the built-in catalog fallback in `assets/` loads all 107 plant articles automatically with zero errors.

After uploading, open **Settings -> Pages**, pick **Deploy from a branch** (`main` / `/ (root)`), and click **Save**.
