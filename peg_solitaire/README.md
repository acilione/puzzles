# Peg Solitaire

On the 33-hole English board, the center hole starts empty. Jump over an adjacent peg into the empty hole beyond it to remove the jumped peg. You win when the last peg is in the center hole. [Play Peg Solitaire](https://acilione.github.io/puzzles/peg_solitaire/)

Select a peg and then a marked hole with a mouse or touch. With a keyboard, Tab to the board, use the arrows to navigate, and press Enter or Space to select. Undo takes back the last jump, including after a reload.

Run `npm start` in this directory with Node.js 24 or later. [Open the local game](http://127.0.0.1:8082/)

The standalone site is in `dist/`. Run `npm ci` and `npm test` to compile the TypeScript in `src/` and check the rules. After editing the collection controls in [shared](../shared/), run `npm test` in each game to rebuild the standalone sites.
