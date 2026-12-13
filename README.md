# Portfolio website: Muhammad Sufyan Raza

A plain static site (HTML, CSS, JavaScript). There's no build step and nothing to install.

## Files

| File | What it is |
|---|---|
| `index.html` | Page structure |
| `css/style.css` | All styling |
| `js/content.js` | **All the text, in English and German. Edit this file to change content.** |
| `js/main.js` | Builds the page from `content.js`, the language switch and the logic-analyzer animation |
| `assets/sufyan.jpg` | Portrait |

## Preview locally

Double-click `index.html`. To check the German version, use the DE button or open `index.html?lang=de`.

## Deploy on GitHub Pages

1. Create a new public repository on GitHub. If you name it `<your-username>.github.io`, the site lives at `https://<your-username>.github.io`. Any other name gives `https://<your-username>.github.io/<repo-name>/`.
2. Upload **only the contents of this `website` folder** (not the `Data` folder) to the repository root.
3. In the repository go to **Settings → Pages**, set **Source** to "Deploy from a branch", choose branch `main` and folder `/ (root)`, then click **Save**.
4. After a minute or two the site is live at the address shown on that page.

To update the site later, edit the files and push again.

## Sharing a direct German link

Add `?lang=de` to the address, e.g. `https://<your-username>.github.io/?lang=de`. The site also remembers the visitor's last language choice.
