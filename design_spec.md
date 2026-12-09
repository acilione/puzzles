# Puzzle interface design rules

## 1. Fit the puzzle on one screen

On opening the page, the player must be able to see the entire puzzle and reach its primary controls without scrolling or zooming out. Size the play area to the available viewport height as well as its width. Secondary content such as help or move history can open on demand.

**Acceptance check.** Open the puzzle on a desktop and on a phone in portrait and landscape. Play several moves. The board and primary controls must stay visible and usable in each layout, without clipping or page scrolling.

## 2. Use functional text only

Keep the puzzle name and the text players need to understand the objective, choose an action, or interpret feedback. Remove decorative branding, genre subtitles, and headings that repeat what is already visible. In Klotski, “Board” and “Sliding puzzle” were redundant. “Exit” identifies where the goal piece must go.

**Acceptance check.** Read each visible label in each supported language. If removing it costs the player no information they need to play or navigate, remove it. Keep accessible names for icon-only controls.

## 3. Implement light and dark modes

Provide a working control for switching between light and dark (night) themes. Use the Fifteen Puzzle palette throughout the collection, including page backgrounds, buttons, dialogs, and feedback. The light theme uses cream paper and a terracotta accent. The dark theme uses deep brown and a light clay accent. Text, playable elements, and selection indicators must be easy to distinguish in both modes.

Follow the device setting until the player chooses a theme. Remember that choice across games on the same hostname, including the local games running on separate ports.

**Acceptance check.** Switch themes during play, open a dialog, then open another game. Change the theme there and return to the first game. Both games must reflect the latest choice and preserve their game state.

## 4. Support the same five languages across puzzles

Offer a language selector during play. Use the native names Italiano (`it`), English (`en`), Français (`fr`), Español (`es`), and Deutsch (`de`). English is the default for every puzzle. On a first visit, show English regardless of the browser language. Use English in the initial HTML, page metadata, and language selector. On return, use the player’s saved choice if supported, otherwise use English.

Switch languages immediately and preserve the board, move history, and theme. Translate the page title, controls, instructions, dialogs, game feedback, tooltips, and accessible names. Set the document language so screen readers use the correct pronunciation.

**Acceptance check.** Open a fresh session with a non-English browser language and verify that the puzzle opens in English. Make a move and switch through all five languages. Check the help, the tile or piece labels, and the victory message. Verify the mobile layout in each language, then reload and confirm that the selected language and game progress persist.

## 5. Keep controls consistent across games

Use Klotski’s navigation order from left to right and in keyboard focus order. Place the theme toggle first, the language selector second, and help third. Use the same round icon button, pill-shaped selector and help button, and rounded primary and secondary actions in every game. On compact screens the help button keeps its icon and accessible name.

**Acceptance check.** Open two games at the same viewport size. Tab through their headers and compare the controls in both themes. Button dimensions, colors, focus indicators, and navigation order should match.
