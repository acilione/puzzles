# Fifteen Puzzle

Slide the tiles into numerical order on a 4×4 board, leaving the bottom-right square empty. [Play the Fifteen Puzzle](https://acilione.github.io/puzzles/fifteen_puzzle/)

To play locally, open this folder in a terminal and run `npm start` with Node.js 24 or later. Open [the local game](http://127.0.0.1:8081/). The `dist/` directory contains the complete standalone site.

The rules and controls are implemented in `src/`. Run `npm ci` to install the compiler and `npm test` to rebuild the TypeScript and run the game tests. Edit the game-specific HTML, CSS, and graphical assets in `dist/`.

Both games share their palette, buttons, navigation bar, and theme preference. Edit these in `shared/` at the repository root and run `node shared/sync.mjs` there to update the standalone sites.
