import type { Direction, Shape } from './game.js';

interface Messages {
  language: string;
  darkMode: string;
  otherPuzzles: string;
  description: string;
  objective: string;
  help: string;
  boardLabel: string;
  exit: string;
  blocked: string;
  blockedDirection: string;
  game: string;
  total: string;
  restart: string;
  history: string;
  empty: string;
  initial: string;
  reviewInitial: string;
  back: string;
  solved: string;
  again: string;
  close: string;
  rulesIntro: string;
  rules: readonly string[];
  source: string;
  play: string;
  victory: string;
  winText: string;
  reviewGame: string;
  restartTitle: string;
  restartText: string;
  cancel: string;
  newGame: string;
  currentGame: string;
  pieces: Record<Shape, string>;
  shapes: Record<Shape, string>;
  directions: Record<Direction, string>;
  moveCount: (n: number) => string;
  moveNumber: (n: number) => string;
  reviewing: (n: number, total: number) => string;
  moveOption: (name: string, dir: string, n: number) => string;
}

export const catalogs = {
  it: {
    language: 'Lingua', darkMode: 'Modalità scura', otherPuzzles: 'Altri puzzle', description: 'Porta il quadrato rosso all’uscita.',
    objective: 'Porta il <strong>quadrato rosso</strong> all’uscita.',
    help: 'Come si gioca', boardLabel: 'Tavoliere Klotski, quattro colonne e cinque righe', exit: 'Uscita',
    blocked: 'Pezzo bloccato. Scegli un altro blocco.', blockedDirection: 'Direzione bloccata.',
    game: 'Partita', total: 'Mosse', restart: 'Ricomincia', history: 'Storico mosse', empty: 'Nessuna mossa',
    initial: 'Posizione iniziale', reviewInitial: 'Rivedi la posizione iniziale', back: 'Torna alla partita', solved: 'Rompicapo risolto', again: 'Gioca ancora', close: 'Chiudi',
    rulesIntro: 'Nel classico schema cinese <em>Heng Dao Li Ma</em>, il quadrato rosso rappresenta Cao Cao. Per liberarlo, portalo sulle due caselle centrali del bordo inferiore.',
    rules: [
      'Fai scorrere un solo blocco alla volta, in orizzontale o in verticale, nello spazio libero. I pezzi mantengono il loro orientamento.',
      'Trascina un blocco e cambia direzione senza lasciarlo. Puoi anche toccarlo e scegliere una freccia, oppure selezionarlo con Tab e usare i tasti freccia.',
      'Quando lasci il blocco, ogni tratto in linea retta conta come una mossa. Tornare sui propri passi annulla quel tratto. Seleziona una voce dello storico per rivedere la posizione.'
    ],
    source: 'Lo schema classico Heng Dao Li Ma', play: 'Gioca', victory: 'Hai liberato Cao Cao!',
    winText: 'Hai risolto il Klotski in <strong>{moves}</strong>.', reviewGame: 'Rivedi la partita', restartTitle: 'Ricomincia',
    restartText: 'I blocchi torneranno alla posizione iniziale. Il contatore e lo storico delle mosse verranno azzerati.',
    cancel: 'Annulla', newGame: 'Nuova partita. Contatore a zero.', currentGame: 'Partita corrente',
    pieces: {goal:'Cao Cao',vertical:'Generale',horizontal:'Guan Yu',square:'Soldato'},
    shapes: {goal:'quadrato rosso',vertical:'rettangolo verticale',horizontal:'rettangolo orizzontale',square:'quadrato piccolo'},
    directions: {up:'in alto',down:'in basso',left:'a sinistra',right:'a destra'},
    moveCount: n => n === 1 ? '1 mossa' : `${n} mosse`, moveNumber: n => `Mossa ${n}`,
    reviewing: (n, total) => `Mossa ${n} di ${total}`, moveOption: (name, dir, n) => `Sposta ${name} ${dir} di ${n} ${n === 1 ? 'casella' : 'caselle'}`
  },
  en: {
    language: 'Language', darkMode: 'Dark mode', otherPuzzles: 'Other puzzles', description: 'Guide the red square to the exit.',
    objective: 'Guide the <strong>red square</strong> to the exit.',
    help: 'How to play', boardLabel: 'Klotski board, four columns and five rows', exit: 'Exit',
    blocked: 'This block is stuck. Choose another block.', blockedDirection: 'That direction is blocked.',
    game: 'Game', total: 'Moves', restart: 'Restart', history: 'Move history', empty: 'No moves yet',
    initial: 'Starting position', reviewInitial: 'Review the starting position', back: 'Back to game', solved: 'Puzzle solved', again: 'Play again', close: 'Close',
    rulesIntro: 'In the classic Chinese layout <em>Heng Dao Li Ma</em>, the red square represents Cao Cao. To free him, slide it onto the two middle squares along the bottom edge.',
    rules: [
      'Slide one block at a time into free space, horizontally or vertically. Blocks keep their orientation.',
      'Drag a block and turn corners without letting go. You can also tap a block and choose an arrow, or select it with Tab and use the arrow keys.',
      'When you release a block, each straight stretch counts as one move. Retracing your path cancels those steps. Select a move in the history to see that position again.'
    ],
    source: 'The classic Heng Dao Li Ma layout', play: 'Play', victory: 'You freed Cao Cao!',
    winText: 'You solved Klotski in <strong>{moves}</strong>.', reviewGame: 'Review game', restartTitle: 'Restart the game?',
    restartText: 'The blocks will return to their starting positions. Your move count and history will be cleared.',
    cancel: 'Cancel', newGame: 'New game. Move count reset.', currentGame: 'Current game',
    pieces: {goal:'Cao Cao',vertical:'General',horizontal:'Guan Yu',square:'Soldier'},
    shapes: {goal:'red square',vertical:'vertical rectangle',horizontal:'horizontal rectangle',square:'small square'},
    directions: {up:'up',down:'down',left:'left',right:'right'},
    moveCount: n => n === 1 ? '1 move' : `${n} moves`, moveNumber: n => `Move ${n}`,
    reviewing: (n, total) => `Move ${n} of ${total}`, moveOption: (name, dir, n) => `Move ${name} ${dir} by ${n} ${n === 1 ? 'square' : 'squares'}`
  },
  fr: {
    language: 'Langue', darkMode: 'Mode sombre', otherPuzzles: 'Autres puzzles', description: 'Amenez le carré rouge à la sortie.',
    objective: 'Amenez le <strong>carré rouge</strong> à la sortie.',
    help: 'Règles du jeu', boardLabel: 'Plateau de Klotski, quatre colonnes et cinq rangées', exit: 'Sortie',
    blocked: 'Ce bloc est coincé. Choisissez-en un autre.', blockedDirection: 'Cette direction est bloquée.',
    game: 'Partie', total: 'Coups', restart: 'Recommencer', history: 'Historique des coups', empty: 'Aucun coup joué',
    initial: 'Position de départ', reviewInitial: 'Revoir la position de départ', back: 'Revenir à la partie', solved: 'Casse-tête résolu', again: 'Rejouer', close: 'Fermer',
    rulesIntro: 'Dans la disposition chinoise classique <em>Heng Dao Li Ma</em>, le carré rouge représente Cao Cao. Pour le libérer, amenez-le sur les deux cases centrales du bord inférieur.',
    rules: [
      'Faites glisser un seul bloc à la fois dans un espace libre, à l’horizontale ou à la verticale. Les blocs gardent leur orientation.',
      'Faites glisser un bloc et changez de direction sans le lâcher. Vous pouvez aussi le toucher puis choisir une flèche, ou le sélectionner avec Tab et utiliser les touches fléchées.',
      'Quand vous lâchez le bloc, chaque trajet en ligne droite compte pour un coup. Revenir sur vos pas annule les déplacements correspondants. Sélectionnez un coup dans l’historique pour revoir la position.'
    ],
    source: 'La disposition classique Heng Dao Li Ma', play: 'Jouer', victory: 'Vous avez libéré Cao Cao !',
    winText: 'Vous avez résolu le Klotski en <strong>{moves}</strong>.', reviewGame: 'Revoir la partie', restartTitle: 'Recommencer la partie ?',
    restartText: 'Les blocs retrouveront leur position de départ. Le compteur et l’historique des coups seront remis à zéro.',
    cancel: 'Annuler', newGame: 'Nouvelle partie. Compteur remis à zéro.', currentGame: 'Partie en cours',
    pieces: {goal:'Cao Cao',vertical:'Général',horizontal:'Guan Yu',square:'Soldat'},
    shapes: {goal:'carré rouge',vertical:'rectangle vertical',horizontal:'rectangle horizontal',square:'petit carré'},
    directions: {up:'vers le haut',down:'vers le bas',left:'vers la gauche',right:'vers la droite'},
    moveCount: n => n === 1 ? '1 coup' : `${n} coups`, moveNumber: n => `Coup ${n}`,
    reviewing: (n, total) => `Coup ${n} sur ${total}`, moveOption: (name, dir, n) => `Déplacer ${name} ${dir} de ${n} ${n === 1 ? 'case' : 'cases'}`
  },
  es: {
    language: 'Idioma', darkMode: 'Modo oscuro', otherPuzzles: 'Otros puzles', description: 'Lleva el cuadrado rojo a la salida.',
    objective: 'Lleva el <strong>cuadrado rojo</strong> a la salida.',
    help: 'Cómo jugar', boardLabel: 'Tablero de Klotski, cuatro columnas y cinco filas', exit: 'Salida',
    blocked: 'Este bloque está atascado. Elige otro.', blockedDirection: 'Esa dirección está bloqueada.',
    game: 'Partida', total: 'Movimientos', restart: 'Reiniciar', history: 'Historial de movimientos', empty: 'Aún no hay movimientos',
    initial: 'Posición inicial', reviewInitial: 'Ver la posición inicial', back: 'Volver a la partida', solved: 'Puzle resuelto', again: 'Volver a jugar', close: 'Cerrar',
    rulesIntro: 'En la disposición clásica china <em>Heng Dao Li Ma</em>, el cuadrado rojo representa a Cao Cao. Para liberarlo, llévalo hasta las dos casillas centrales del borde inferior.',
    rules: [
      'Desliza un solo bloque cada vez hacia un espacio libre, en horizontal o en vertical. Los bloques conservan su orientación.',
      'Arrastra un bloque y cambia de dirección sin soltarlo. También puedes tocarlo y elegir una flecha, o seleccionarlo con Tab y usar las teclas de flecha.',
      'Al soltar el bloque, cada tramo en línea recta cuenta como un movimiento. Si vuelves sobre tus pasos, se deshace ese tramo. Selecciona un movimiento del historial para ver esa posición.'
    ],
    source: 'La disposición clásica Heng Dao Li Ma', play: 'Jugar', victory: '¡Has liberado a Cao Cao!',
    winText: 'Has resuelto el Klotski en <strong>{moves}</strong>.', reviewGame: 'Revisar la partida', restartTitle: '¿Reiniciar la partida?',
    restartText: 'Los bloques volverán a su posición inicial. Se borrarán el contador y el historial de movimientos.',
    cancel: 'Cancelar', newGame: 'Nueva partida. Contador a cero.', currentGame: 'Partida actual',
    pieces: {goal:'Cao Cao',vertical:'General',horizontal:'Guan Yu',square:'Soldado'},
    shapes: {goal:'cuadrado rojo',vertical:'rectángulo vertical',horizontal:'rectángulo horizontal',square:'cuadrado pequeño'},
    directions: {up:'hacia arriba',down:'hacia abajo',left:'a la izquierda',right:'a la derecha'},
    moveCount: n => n === 1 ? '1 movimiento' : `${n} movimientos`, moveNumber: n => `Movimiento ${n}`,
    reviewing: (n, total) => `Movimiento ${n} de ${total}`, moveOption: (name, dir, n) => `Mover ${name} ${dir}: ${n} ${n === 1 ? 'casilla' : 'casillas'}`
  },
  de: {
    language: 'Sprache', darkMode: 'Dunkelmodus', otherPuzzles: 'Weitere Rätsel', description: 'Bringe das rote Quadrat zum Ausgang.',
    objective: 'Bringe das <strong>rote Quadrat</strong> zum Ausgang.',
    help: 'Spielregeln', boardLabel: 'Klotski-Spielbrett mit vier Spalten und fünf Reihen', exit: 'Ausgang',
    blocked: 'Dieser Block sitzt fest. Wähle einen anderen.', blockedDirection: 'Diese Richtung ist blockiert.',
    game: 'Partie', total: 'Züge', restart: 'Neu starten', history: 'Zugverlauf', empty: 'Noch keine Züge',
    initial: 'Startposition', reviewInitial: 'Startposition ansehen', back: 'Zurück zur Partie', solved: 'Rätsel gelöst', again: 'Erneut spielen', close: 'Schließen',
    rulesIntro: 'In der klassischen chinesischen Anordnung <em>Heng Dao Li Ma</em> stellt das rote Quadrat Cao Cao dar. Befreie ihn, indem du es auf die beiden mittleren Felder am unteren Rand schiebst.',
    rules: [
      'Schiebe jeweils einen Block waagerecht oder senkrecht auf freie Felder. Die Blöcke behalten ihre Ausrichtung.',
      'Ziehe einen Block und wechsle die Richtung, ohne ihn loszulassen. Du kannst ihn auch antippen und einen Pfeil wählen oder ihn mit Tab auswählen und die Pfeiltasten nutzen.',
      'Beim Loslassen zählt jede gerade Strecke als ein Zug. Ziehst du den Block zurück, werden die entsprechenden Schritte aufgehoben. Wähle im Verlauf einen Zug, um die damalige Stellung zu sehen.'
    ],
    source: 'Die klassische Anordnung Heng Dao Li Ma', play: 'Spielen', victory: 'Du hast Cao Cao befreit!',
    winText: 'Du hast für Klotski <strong>{moves}</strong> gebraucht.', reviewGame: 'Partie ansehen', restartTitle: 'Neu anfangen?',
    restartText: 'Alle Blöcke kehren in die Startposition zurück. Der Zugzähler und der Zugverlauf werden zurückgesetzt.',
    cancel: 'Abbrechen', newGame: 'Neue Partie. Zugzähler auf null.', currentGame: 'Aktuelle Partie',
    pieces: {goal:'Cao Cao',vertical:'General',horizontal:'Guan Yu',square:'Soldat'},
    shapes: {goal:'rotes Quadrat',vertical:'senkrechtes Rechteck',horizontal:'waagerechtes Rechteck',square:'kleines Quadrat'},
    directions: {up:'nach oben',down:'nach unten',left:'nach links',right:'nach rechts'},
    moveCount: n => n === 1 ? '1 Zug' : `${n} Züge`, moveNumber: n => `Zug ${n}`,
    reviewing: (n, total) => `Zug ${n} von ${total}`, moveOption: (name, dir, n) => `${name} um ${n} ${n === 1 ? 'Feld' : 'Felder'} ${dir} verschieben`
  }
} satisfies Record<string, Messages>;

export type Language = keyof typeof catalogs;
export type TextKey = { [K in keyof Messages]: Messages[K] extends string ? K : never }[keyof Messages];
const languageKey = 'tavola-klotski-language';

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
