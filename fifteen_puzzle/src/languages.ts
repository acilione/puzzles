const italian = {
  title: 'Gioco del 15', language: 'Lingua', darkMode: 'Modalità scura', help: 'Come si gioca', otherPuzzles: 'Altri puzzle',
  board: 'Tessere, quattro righe per quattro colonne', game: 'Partita',
  objective: 'Ordina le tessere da 1 a 15, lasciando il vuoto in basso a destra.',
  moves: 'Mosse', undo: 'Annulla', newGame: 'Nuova partita', close: 'Chiudi',
  helpGoal: 'Ordina i numeri da sinistra a destra e dall’alto in basso. L’ultima casella deve restare vuota.',
  helpTouch: 'Tocca una tessera accanto allo spazio libero o trascinala al suo interno. Se la riporti al punto di partenza prima di lasciarla, la mossa si annulla.',
  helpKeys: 'Con le frecce scegli in quale direzione far scorrere una tessera. Puoi anche selezionarla con Tab e spostarla con Invio.',
  newTitle: 'Iniziare una nuova partita?', newPrompt: 'Le tessere verranno mescolate e il contatore ripartirà da zero.',
  keepPlaying: 'Continua a giocare',
  tileLabel: (value: number, row: number, col: number) => `Tessera ${value}, riga ${row}, colonna ${col}`,
  victory: (count: number) => `Risolto in ${count} ${count === 1 ? 'mossa' : 'mosse'}!`
};
type Messages = typeof italian;
export type TextKey = { [K in keyof Messages]: Messages[K] extends string ? K : never }[keyof Messages];

export const catalogs = {
  it: italian,
  en: {
    title: '15 Puzzle', language: 'Language', darkMode: 'Dark mode', help: 'How to play', otherPuzzles: 'Other puzzles',
    board: 'Tiles, four rows and four columns', game: 'Game',
    objective: 'Arrange the tiles from 1 to 15, leaving the bottom-right corner empty.',
    moves: 'Moves', undo: 'Undo', newGame: 'New game', close: 'Close',
    helpGoal: 'Arrange the numbers from left to right, then top to bottom. Leave the last square empty.',
    helpTouch: 'Tap a tile next to the empty square or drag it into the gap. To cancel a drag, slide the tile back to where it started before letting go.',
    helpKeys: 'Press an arrow key to slide a tile in that direction. You can also select a tile with Tab and move it with Enter.',
    newTitle: 'Start a new game?', newPrompt: 'The tiles will be shuffled and the move count will return to zero.',
    keepPlaying: 'Keep playing',
    tileLabel: (value, row, col) => `Tile ${value}, row ${row}, column ${col}`,
    victory: count => `Solved in ${count} ${count === 1 ? 'move' : 'moves'}!`
  },
  fr: {
    title: 'Taquin', language: 'Langue', darkMode: 'Mode sombre', help: 'Règles du jeu', otherPuzzles: 'Autres puzzles',
    board: 'Grille de quatre lignes et quatre colonnes', game: 'Partie',
    objective: 'Rangez les tuiles de 1 à 15 en laissant la case en bas à droite vide.',
    moves: 'Coups', undo: 'Annuler', newGame: 'Nouvelle partie', close: 'Fermer',
    helpGoal: 'Rangez les nombres de gauche à droite et de haut en bas. La dernière case doit rester vide.',
    helpTouch: 'Touchez une tuile voisine de la case vide ou faites-la glisser dans cette case. Pour annuler le déplacement, ramenez la tuile à son point de départ avant de la lâcher.',
    helpKeys: 'Appuyez sur une flèche pour faire glisser une tuile dans cette direction. Vous pouvez aussi sélectionner une tuile avec Tab et la déplacer avec Entrée.',
    newTitle: 'Commencer une nouvelle partie ?', newPrompt: 'Les tuiles seront mélangées et le compteur de coups sera remis à zéro.',
    keepPlaying: 'Continuer à jouer',
    tileLabel: (value, row, col) => `Tuile ${value}, ligne ${row}, colonne ${col}`,
    victory: count => `Résolu en ${count} ${count === 1 ? 'coup' : 'coups'} !`
  },
  es: {
    title: 'Juego del 15', language: 'Idioma', darkMode: 'Modo oscuro', help: 'Cómo jugar', otherPuzzles: 'Otros puzles',
    board: 'Tablero de cuatro filas y cuatro columnas', game: 'Partida',
    objective: 'Ordena las fichas del 1 al 15 y deja libre la esquina inferior derecha.',
    moves: 'Movimientos', undo: 'Deshacer', newGame: 'Nueva partida', close: 'Cerrar',
    helpGoal: 'Ordena los números de izquierda a derecha y de arriba abajo. La última casilla debe quedar libre.',
    helpTouch: 'Toca una ficha que esté junto al hueco o arrástrala hasta él. Para cancelar el movimiento, devuélvela a su posición inicial antes de soltarla.',
    helpKeys: 'Pulsa una flecha para deslizar una ficha en esa dirección. También puedes seleccionar una ficha con Tab y moverla con Intro.',
    newTitle: '¿Empezar una nueva partida?', newPrompt: 'Se mezclarán las fichas y el contador de movimientos volverá a cero.',
    keepPlaying: 'Seguir jugando',
    tileLabel: (value, row, col) => `Ficha ${value}, fila ${row}, columna ${col}`,
    victory: count => `¡Resuelto en ${count} ${count === 1 ? 'movimiento' : 'movimientos'}!`
  },
  de: {
    title: '15-Puzzle', language: 'Sprache', darkMode: 'Dunkelmodus', help: 'Spielregeln', otherPuzzles: 'Weitere Rätsel',
    board: 'Spielfeld mit vier Zeilen und vier Spalten', game: 'Partie',
    objective: 'Ordne die Steine von 1 bis 15. Das Feld unten rechts bleibt frei.',
    moves: 'Züge', undo: 'Zurücknehmen', newGame: 'Neues Spiel', close: 'Schließen',
    helpGoal: 'Ordne die Zahlen von links nach rechts und von oben nach unten. Lass das letzte Feld frei.',
    helpTouch: 'Tippe auf einen Stein neben dem freien Feld oder ziehe ihn hinein. Ziehe ihn vor dem Loslassen zurück an seinen Ausgangspunkt, um den Zug abzubrechen.',
    helpKeys: 'Drücke eine Pfeiltaste, um einen Stein in Pfeilrichtung zu schieben. Du kannst einen Stein auch mit Tab auswählen und mit der Eingabetaste verschieben.',
    newTitle: 'Ein neues Spiel beginnen?', newPrompt: 'Die Steine werden gemischt und der Zugzähler wird auf null gesetzt.',
    keepPlaying: 'Weiterspielen',
    tileLabel: (value, row, col) => `Stein ${value}, Zeile ${row}, Spalte ${col}`,
    victory: count => `In ${count} ${count === 1 ? 'Zug' : 'Zügen'} gelöst!`
  }
} satisfies Record<string, Messages>;

export type Language = keyof typeof catalogs;
const languageKey = 'fifteen-puzzle-language';

export function isLanguage(value: string): value is Language {
  return Object.hasOwn(catalogs, value);
}

export function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(languageKey);
    if (saved && isLanguage(saved)) return saved;
  } catch { /* Browser storage is optional. */ }
  return 'en';
}

export function saveLanguage(language: Language) {
  try { localStorage.setItem(languageKey, language); } catch { /* Keep the choice for this session. */ }
}
