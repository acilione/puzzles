# Puzzle ideas

These twelve single-screen puzzles suit phones, light and dark themes, and short instructions. The suggested board sizes are for a first playable version. The effort estimates assume hand-authored levels or simple shuffles. [Design specification](./design_spec.md)

## Low effort

- **Lights Out.** Switch off every light on a 5×5 grid. Tapping a cell toggles it and its horizontal and vertical neighbors. To generate a solvable board, start with the lights off and apply a sequence of taps. [Jaap Scherphuis’s illustrated rules](https://www.jaapsch.net/puzzles/lights.htm)

- **Fifteen Puzzle.** Arrange the tiles from 1 to 15 on a 4×4 grid, leaving the bottom-right square empty. Tap or drag a tile next to the gap to slide it in. The implemented game uses legal moves to shuffle the board. [Play the game](https://acilione.github.io/puzzles/fifteen_puzzle/) · [Purdue University’s Fifteen Puzzle Explorer](https://www.math.purdue.edu/~cjanjigi/modules/fifteen/fifteen_puzzle.html)

- **Tower of Hanoi.** Transfer a stack of disks to the target peg using the third peg for temporary storage. Move the top disk onto an empty peg or a larger disk. A prototype can start with three pegs, four disks, and two taps per move. [Wolfram MathWorld rules](https://mathworld.wolfram.com/TowerofHanoi.html)

- **Peg solitaire.** Leave a single peg on a cross-shaped board. Jump horizontally or vertically over an adjacent peg into the empty hole beyond it, then remove the jumped peg. Selecting a peg can highlight its legal destinations. [Pegs in Simon Tatham’s collection](https://www.chiark.greenend.org.uk/~sgtatham/puzzles/js/pegs.html)

## Medium effort

- **Shikaku.** Cover the grid with rectangles without gaps or overlaps. Each rectangle contains exactly one number, which specifies its area. On a 5×5 board, drag between opposite corners, preview the area, and release to confirm. [Nikoli rules and example](https://www.nikoli.co.jp/en/puzzles/shikaku/)

- **Net.** Rotate the cable tiles to form one connected network with no loops. Each tap rotates a tile by 90 degrees. Start with a connected 5×5 network, scramble the orientations, and highlight the cables connected to the center. [Simon Tatham’s rules](https://www.chiark.greenend.org.uk/~sgtatham/puzzles/java/net.html)

- **Nonogram.** Reveal a picture by filling cells. Each row or column clue gives the ordered lengths of its filled runs, with at least one empty cell between them. Start with monochrome 5×5 pictures and reserve space for clues above and to the left of the grid. [Conceptis illustrated rules](https://www.conceptispuzzles.com/index.aspx?uri=puzzle/pic-a-pix/rules)

- **Sokoban.** Guide the warehouse keeper to push every crate onto a target. The keeper must reach the square behind each crate and can push only one at a time. Two crates are enough for a prototype. Undo lets players recover from pushing a crate into a corner. [Thinking Rabbit’s illustrated rules](https://www.sokoban.thinkingrabbit.jp/rule.html)

- **Planarity.** Drag nodes until line segments meet only at shared endpoints. Six nodes are enough to play without a grid. Highlight both segments of each crossing while a node is being dragged. [Original game instructions](https://planarity.net/howtoplay.html)

- **Akari.** Place lamps to illuminate every open square. Light travels along rows and columns up to a wall. Lamps may not illuminate one another. Each numbered wall requires exactly that many lamps in orthogonally adjacent cells. On a 6×6 board, tap to add or remove a lamp and update its illumination. [Nikoli rules](https://www.nikoli.co.jp/en/puzzles/akari/)

## Medium to high effort

- **Hashiwokakero (Bridges).** Connect every island in a single network. The number on an island specifies how many bridges must reach it. Bridges run horizontally or vertically, with at most two between a pair. They cannot cross other bridges or intervening islands. Two taps select the endpoints. The final check must also confirm that every island is reachable. [Nikoli rules and example](https://www.nikoli.co.jp/en/puzzles/hashiwokakero/)

- **Slitherlink.** Draw one closed loop along cell edges, with no branches or crossings. Each number specifies how many edges of its cell belong to the loop. Start with a 5×5 grid. On a phone, preview the selected edge before release so players can correct their aim near a vertex. [Nikoli rules and example](https://www.nikoli.co.jp/en/puzzles/slitherlink/)
