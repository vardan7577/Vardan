# Unknown Kumar - Portfolio (GitHub Pages)

## Deploy
1. Create a GitHub repository and upload every file from this folder to its root (keep `.github` and `.nojekyll`).
2. Settings > Pages > Source: **GitHub Actions** (recommended). "Deploy from a branch" (main / root) also works.
3. After about a minute the site is live at `https://USERNAME.github.io/REPO/`.

## Add or change images - no code, no paths
Upload a file with one of these names anywhere in the repo (the root is fine). Format (jpg, jpeg, png, webp, avif) and upper/lower case don't matter.

| Name | Where it shows |
|---|---|
| `avatar` | Hero character (replaces the included `avatar.jpg`) |
| `project-1` ... `project-4` | Selected Works thumbnails |
| `favicon` | Browser tab icon |

- With the **GitHub Actions** source, the newest upload with that name wins automatically.
- With **Deploy from a branch**, use lowercase names in the root or an `assets/` folder. To change the avatar, replace `avatar.jpg` using the same file name.

## Links and email
Edit `config.js` only: project links, titles, and your email (the email row and START A PROJECT switch to it automatically).

All paths in the site are relative, so it works from `username.github.io/repo/` and from a custom domain.
