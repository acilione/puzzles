# Klotski

Guide the red square to the exit. The browser remembers your moves and language and shares the theme with other puzzles on the same hostname. [Play Klotski](https://acilione.github.io/puzzles/klotski/)

## Run on your PC

1. Open the repository’s `klotski` folder in a terminal.
2. Install Node.js 24 or later with npm if needed. You can check your version with `node --version`.
3. Run `npm start` and open [the local game](http://127.0.0.1:8080/) in your browser. This serves the included build using Node.js alone. Opening the HTML file directly can prevent JavaScript modules from loading.

Press Ctrl+C to stop the server. If port 8080 is busy, run `npm start -- 8081` and open the address shown in the terminal.

## Edit the game

Run `npm ci` once from the project folder to install the TypeScript compiler. While the server is running, open a second terminal in the same folder and run `npm run watch`. Save your changes and refresh the browser. Restart the server after adding new files so it can include them.

| File | What to edit |
| --- | --- |
| `src/app.ts` | Board controls, saved games, move history, and dialogs |
| `src/game.ts` | Starting layout, movement rules, and win condition |
| `src/drag.ts` | Continuous drag paths and snapping |
| `src/languages.ts` | Italian, English, French, Spanish, and German text |
| `dist/index.html` | Page structure and available languages in the menu |
| `dist/style.css` | Klotski board styling and viewport sizing |
| `dist/assets/` | Textures, icons, fonts, and font licenses |

The compiler writes the JavaScript files in `dist/`. Make logic changes in `src/` so rebuilding keeps them. Keep the HTML, CSS, and assets in `dist/` because they are maintained directly there.

The collection’s controls, move history, saved games, and theme are maintained in [shared](../shared/). Each build copies the shared TypeScript into `src/shared/`. After editing shared code, run `npm test` in each game to rebuild all three standalone sites.

## Deploy to a static host

The included `dist/` folder is ready to deploy. After editing TypeScript, check and rebuild the game from the project folder.

```sh
npm run typecheck
npm run build
```

For manual deployment, upload the **contents of `dist/`** to the host's public directory. Keep `index.html` at its root and preserve the `assets/` subfolders. The game uses relative paths and can also be hosted in a subdirectory.

The [collection workflow](../.github/workflows/pages.yml) publishes this game and the Fifteen Puzzle together on GitHub Pages after their tests pass.
