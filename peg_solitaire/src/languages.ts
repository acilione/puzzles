const english = {
  title: 'Peg Solitaire', language: 'Language', darkMode: 'Dark mode', help: 'How to play',
  objective: 'Jump over pegs until only one remains.', board: 'Cross-shaped peg board',
  pick: 'Select a peg to see where it can jump.', choose: 'Choose a marked hole to jump.',
  blocked: 'This peg has no jumps. Select another.', stuck: 'No jumps left.',
  retry: 'Undo a jump or start again.', won: 'One peg left. You won!',
  remaining: 'Pegs left', undo: 'Undo', restart: 'Restart', close: 'Close',
  rules: 'Jump horizontally or vertically over one adjacent peg into the empty hole just beyond it. The peg you jumped over is removed.',
  keys: 'Use the arrow keys to reach a peg. Press Enter or Space to select it, then do the same on a marked hole.',
  restartTitle: 'Start again?', restartPrompt: 'All 32 pegs will return to their starting positions.',
  keepPlaying: 'Keep playing', peg: 'Peg', empty: 'Empty hole', target: 'Jump destination',
  cell: (kind: string, row: number, col: number) => `${kind}, row ${row}, column ${col}`
};

type Messages = typeof english;
export type TextKey = Exclude<keyof Messages, 'cell'>;

export const catalogs = {
  en: english,
  it: {
    title: 'Solitario', language: 'Lingua', darkMode: 'Modalità scura', help: 'Come si gioca',
    objective: 'Salta le pedine fino a lasciarne una sola.', board: 'Tavoliere a croce',
    pick: 'Seleziona una pedina per vedere dove può saltare.', choose: 'Scegli un foro evidenziato per saltare.',
    blocked: 'Questa pedina non può saltare. Scegline un’altra.', stuck: 'Nessun salto disponibile.',
    retry: 'Annulla un salto o ricomincia.', won: 'È rimasta una sola pedina. Hai vinto!',
    remaining: 'Pedine rimaste', undo: 'Annulla', restart: 'Ricomincia', close: 'Chiudi',
    rules: 'Salta in orizzontale o in verticale sopra una pedina adiacente e atterra nel foro vuoto subito dopo. La pedina saltata viene rimossa.',
    keys: 'Raggiungi una pedina con le frecce. Premi Invio o Spazio per selezionarla, poi fai lo stesso su un foro evidenziato.',
    restartTitle: 'Ricominciare la partita?', restartPrompt: 'Le 32 pedine torneranno nelle posizioni iniziali.',
    keepPlaying: 'Continua a giocare', peg: 'Pedina', empty: 'Foro vuoto', target: 'Destinazione del salto',
    cell: (kind, row, col) => `${kind}, riga ${row}, colonna ${col}`
  },
  fr: {
    title: 'Solitaire', language: 'Langue', darkMode: 'Mode sombre', help: 'Règles du jeu',
    objective: 'Sautez par-dessus les pions pour n’en laisser qu’un.', board: 'Plateau en croix',
    pick: 'Sélectionnez un pion pour voir où il peut sauter.', choose: 'Choisissez un trou en surbrillance pour sauter.',
    blocked: 'Ce pion ne peut pas sauter. Choisissez-en un autre.', stuck: 'Aucun saut possible.',
    retry: 'Annulez un saut ou recommencez.', won: 'Il ne reste qu’un pion. Vous avez gagné !',
    remaining: 'Pions restants', undo: 'Annuler', restart: 'Recommencer', close: 'Fermer',
    rules: 'Sautez horizontalement ou verticalement par-dessus un pion voisin pour atteindre le trou vide juste après. Le pion sauté est retiré.',
    keys: 'Utilisez les flèches pour atteindre un pion. Appuyez sur Entrée ou Espace pour le sélectionner, puis faites de même sur un trou en surbrillance.',
    restartTitle: 'Recommencer la partie ?', restartPrompt: 'Les 32 pions retrouveront leur position de départ.',
    keepPlaying: 'Continuer', peg: 'Pion', empty: 'Trou vide', target: 'Destination du saut',
    cell: (kind, row, col) => `${kind}, ligne ${row}, colonne ${col}`
  },
  es: {
    title: 'Solitario', language: 'Idioma', darkMode: 'Modo oscuro', help: 'Cómo jugar',
    objective: 'Salta sobre las fichas hasta dejar solo una.', board: 'Tablero en forma de cruz',
    pick: 'Selecciona una ficha para ver adónde puede saltar.', choose: 'Elige un hueco marcado para saltar.',
    blocked: 'Esta ficha no puede saltar. Elige otra.', stuck: 'No quedan saltos.',
    retry: 'Deshaz un salto o vuelve a empezar.', won: '¡Queda una sola ficha! Has ganado.',
    remaining: 'Fichas restantes', undo: 'Deshacer', restart: 'Reiniciar', close: 'Cerrar',
    rules: 'Salta en horizontal o vertical sobre una ficha vecina hasta el hueco vacío que hay justo después. La ficha que has saltado se retira.',
    keys: 'Usa las flechas para llegar a una ficha. Pulsa Intro o Espacio para seleccionarla y haz lo mismo en un hueco marcado.',
    restartTitle: '¿Volver a empezar?', restartPrompt: 'Las 32 fichas volverán a sus posiciones iniciales.',
    keepPlaying: 'Seguir jugando', peg: 'Ficha', empty: 'Hueco vacío', target: 'Destino del salto',
    cell: (kind, row, col) => `${kind}, fila ${row}, columna ${col}`
  },
  de: {
    title: 'Solitär', language: 'Sprache', darkMode: 'Dunkelmodus', help: 'Spielregeln',
    objective: 'Überspringe Steine, bis nur einer übrig ist.', board: 'Kreuzförmiges Spielbrett',
    pick: 'Wähle einen Stein, um seine Sprungziele zu sehen.', choose: 'Wähle ein markiertes Loch als Sprungziel.',
    blocked: 'Dieser Stein kann nicht springen. Wähle einen anderen.', stuck: 'Kein Sprung mehr möglich.',
    retry: 'Nimm einen Sprung zurück oder beginne von vorn.', won: 'Nur noch ein Stein. Du hast gewonnen!',
    remaining: 'Steine übrig', undo: 'Zurücknehmen', restart: 'Neu starten', close: 'Schließen',
    rules: 'Springe waagerecht oder senkrecht über einen benachbarten Stein in das freie Loch direkt dahinter. Der übersprungene Stein wird entfernt.',
    keys: 'Gehe mit den Pfeiltasten zu einem Stein. Drücke die Eingabe- oder Leertaste, um ihn auszuwählen. Wähle dann ebenso ein markiertes Loch.',
    restartTitle: 'Neu beginnen?', restartPrompt: 'Alle 32 Steine kehren an ihre Ausgangspositionen zurück.',
    keepPlaying: 'Weiterspielen', peg: 'Stein', empty: 'Leeres Loch', target: 'Sprungziel',
    cell: (kind, row, col) => `${kind}, Zeile ${row}, Spalte ${col}`
  }
} satisfies Record<string, Messages>;

export type Language = keyof typeof catalogs;
export function isLanguage(value: string | null): value is Language {
  return value !== null && Object.hasOwn(catalogs, value);
}
