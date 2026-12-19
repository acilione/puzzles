# Puzzles

Play [Klotski](https://acilione.github.io/puzzles/klotski/), the [Fifteen Puzzle](https://acilione.github.io/puzzles/fifteen_puzzle/), and [Peg Solitaire](https://acilione.github.io/puzzles/peg_solitaire/) in your browser. The [collection](https://acilione.github.io/puzzles/) works with a mouse, touch, or keyboard.

Each puzzle opens in English on a first visit and remembers your progress and language choice. The light or dark theme is shared across the collection.

## Undo and move history

**Undo** takes back one counted move, even after reloading. In Klotski each straight part of a drag counts as one move.

Use the clock button to review earlier positions. On wider screens Klotski shows the move list beside the board. Select a row to start reviewing. The list shows 20 positions at a time, with arrows for older and newer pages.

In all three games, drag the slider to jump through the game or use the arrows to step one move at a time. With the slider focused, Home and End go to the starting and latest positions. **Back to game** returns to the live board with every move intact.

## Run locally

With Node.js 24 or later, start a game from the repository root.

| Game | Command | Address |
| --- | --- | --- |
| Klotski | `npm start --prefix klotski` | [localhost:8080](http://127.0.0.1:8080/) |
| Fifteen Puzzle | `npm start --prefix fifteen_puzzle` | [localhost:8081](http://127.0.0.1:8081/) |
| Peg Solitaire | `npm start --prefix peg_solitaire` | [localhost:8082](http://127.0.0.1:8082/) |

For development, run `npm ci` and `npm test` in the game's directory to compile its TypeScript and run its tests. Each build syncs the shared controls, styles, theme and TypeScript into that game. Edit shared code in `shared/src/`. The copies in each game's `src/shared/` are generated. After editing shared files, run `npm test` for each game to refresh the standalone sites. Every push to `main` builds and tests the games before publishing them to GitHub Pages.
