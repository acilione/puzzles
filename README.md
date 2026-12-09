# Puzzles

Play [Klotski](https://acilione.github.io/puzzles/klotski/), the [Fifteen Puzzle](https://acilione.github.io/puzzles/fifteen_puzzle/), and [Peg Solitaire](https://acilione.github.io/puzzles/peg_solitaire/) in your browser. The [collection](https://acilione.github.io/puzzles/) works with a mouse, touch, or keyboard.

Each puzzle opens in English on a first visit and remembers your progress and language choice. The light or dark theme is shared across the collection.

## Run locally

With Node.js 24 or later, start a game from the repository root.

| Game | Command | Address |
| --- | --- | --- |
| Klotski | `npm start --prefix klotski` | [localhost:8080](http://127.0.0.1:8080/) |
| Fifteen Puzzle | `npm start --prefix fifteen_puzzle` | [localhost:8081](http://127.0.0.1:8081/) |
| Peg Solitaire | `npm start --prefix peg_solitaire` | [localhost:8082](http://127.0.0.1:8082/) |

For development, run `npm ci` and `npm test` in the game's directory to compile its TypeScript and run its tests. After editing shared styles, navigation, or theme code, run `node shared/sync.mjs` from the repository root. Every push to `main` builds and tests the games before publishing them to GitHub Pages.
