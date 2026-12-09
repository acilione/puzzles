import { isSolved, neighbours, newGame, restore, size, slide } from './game.js';
import type { Game } from './game.js';
import { catalogs, initialLanguage, isLanguage, saveLanguage } from './languages.js';
import type { Language, TextKey } from './languages.js';

function $<T extends HTMLElement = HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error('Elemento mancante: ' + id);
  return element as T;
}

const storageKey = 'fifteen-puzzle-game-v1';
const board = $('board');
const objective = $('objective');
const languagePicker = $<HTMLSelectElement>('language');
const startingLanguage = initialLanguage();
let copy = catalogs[startingLanguage];
const help = $<HTMLDialogElement>('help-dialog');
const confirmation = $<HTMLDialogElement>('new-dialog');
const undo = $<HTMLButtonElement>('undo');
const tiles = new Map<number, HTMLButtonElement>();

function loadGame(): Game {
  try {
    const saved = restore(JSON.parse(localStorage.getItem(storageKey) ?? 'null'));
    if (saved) return saved;
  } catch { /* Storage is optional. */ }
  return newGame();
}

let game = loadGame();
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ start: game.start, moves: game.moves }));
  } catch { /* Play can continue without storage. */ }
}

function position(button: HTMLButtonElement, x: number, y: number) {
  button.style.setProperty('--x', String(x));
  button.style.setProperty('--y', String(y));
}

function render() {
  const won = isSolved(game.board);
  const available = neighbours(game.board.indexOf(0));
  game.board.forEach((value, index) => {
    if (!value) return;
    const button = tiles.get(value)!;
    const x = index % size, y = Math.floor(index / size);
    position(button, x, y);
    const movable = !won && available.includes(index);
    button.setAttribute('aria-disabled', String(!movable));
    button.setAttribute('aria-label', copy.tileLabel(value, y + 1, x + 1));
    button.tabIndex = movable ? 0 : -1;
  });
  const count = game.moves.length;
  $('count').textContent = String(count);
  objective.textContent = won ? copy.victory(count) : copy.objective;
  undo.disabled = !count;
}

function move(value: number) {
  if (isSolved(game.board)) return;
  const next = slide(game.board, value);
  if (!next) return;
  game.board = next;
  game.moves.push(value);
  render();
  persist();
}

interface Drag {
  pointer: number;
  button: HTMLButtonElement;
  from: number;
  dx: number;
  dy: number;
  startX: number;
  startY: number;
  cell: number;
  moved: boolean;
}
let drag: Drag | null = null;

function startDrag(e: PointerEvent, value: number, button: HTMLButtonElement) {
  if (drag || !e.isPrimary || e.button !== 0 || button.getAttribute('aria-disabled') === 'true') return;
  const from = game.board.indexOf(value), empty = game.board.indexOf(0);
  drag = {
    pointer: e.pointerId, button, from,
    dx: empty % size - from % size, dy: Math.floor(empty / size) - Math.floor(from / size),
    startX: e.clientX, startY: e.clientY, cell: board.getBoundingClientRect().width / size,
    moved: false
  };
  button.focus({ preventScroll: true });
  button.setPointerCapture(e.pointerId);
}

function trackDrag(e: PointerEvent): number {
  if (!drag || drag.pointer !== e.pointerId) return 0;
  const dx = (e.clientX - drag.startX) / drag.cell;
  const dy = (e.clientY - drag.startY) / drag.cell;
  if (Math.hypot(dx, dy) >= 0.07) drag.moved = true;
  if (!drag.moved) return 0;
  const progress = Math.max(0, Math.min(1, dx * drag.dx + dy * drag.dy));
  drag.button.classList.add('dragging');
  position(drag.button, drag.from % size + progress * drag.dx, Math.floor(drag.from / size) + progress * drag.dy);
  return progress;
}

function cancelDrag() {
  if (!drag) return;
  const { button, pointer, from } = drag;
  drag = null;
  button.classList.remove('dragging');
  position(button, from % size, Math.floor(from / size));
  if (button.hasPointerCapture(pointer)) button.releasePointerCapture(pointer);
}

function interrupted(e: PointerEvent) {
  if (drag?.pointer === e.pointerId) cancelDrag();
}

for (let value = 1; value < size * size; value++) {
  const button = document.createElement('button');
  const goal = value - 1;
  button.className = 'tile';
  button.classList.toggle('cherry', (goal % size + Math.floor(goal / size)) % 2 === 1);
  button.type = 'button';
  button.textContent = String(value);
  button.style.setProperty('--grain', (value * 37 % 97) + 'px');
  button.addEventListener('pointerdown', e => startDrag(e, value, button));
  button.addEventListener('pointermove', trackDrag);
  button.addEventListener('pointerup', e => {
    if (!drag || drag.pointer !== e.pointerId) return;
    const progress = trackDrag(e);
    const shouldMove = !drag.moved || progress >= 0.27;
    cancelDrag();
    if (shouldMove) move(value);
  });
  button.addEventListener('pointercancel', interrupted);
  button.addEventListener('lostpointercapture', interrupted);
  // Mouse and touch are handled on release. Native keyboard activation also raises a click.
  button.addEventListener('click', e => { if (e.detail === 0 && !drag) move(value); });
  tiles.set(value, button);
  board.append(button);
}

const arrowOffsets: Partial<Record<string, number>> = {
  ArrowLeft: 1, ArrowRight: -1, ArrowUp: size, ArrowDown: -size
};
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && drag) { cancelDrag(); return; }
  if (help.open || confirmation.open || drag || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target !== document.body && !(e.target instanceof Element && board.contains(e.target))) return;
  const offset = arrowOffsets[e.key];
  if (offset === undefined) return;
  e.preventDefault();
  const empty = game.board.indexOf(0), from = empty + offset;
  if (neighbours(empty).includes(from)) {
    const value = game.board[from];
    move(value);
    tiles.get(value)!.focus({ preventScroll: true });
  }
});
window.addEventListener('resize', cancelDrag);
window.addEventListener('blur', cancelDrag);

undo.addEventListener('click', () => {
  cancelDrag();
  const value = game.moves.pop();
  if (value === undefined) return;
  game.board = slide(game.board, value)!;
  render();
  persist();
});

function deal() {
  cancelDrag();
  game = newGame();
  render();
  persist();
}

$('new-game').addEventListener('click', () => {
  cancelDrag();
  if (!game.moves.length || isSolved(game.board)) deal();
  else {
    confirmation.returnValue = '';
    confirmation.showModal();
  }
});
confirmation.addEventListener('close', () => { if (confirmation.returnValue === 'new') deal(); });
$('help').addEventListener('click', () => { cancelDrag(); help.showModal(); });

function applyLanguage(language: Language) {
  cancelDrag();
  copy = catalogs[language];
  document.documentElement.lang = language;
  document.title = copy.title;
  document.querySelector<HTMLMetaElement>('meta[name="description"]')!.content = copy.objective;
  languagePicker.value = language;
  for (const element of document.querySelectorAll<HTMLElement>('[data-copy]')) {
    element.textContent = copy[element.dataset.copy as TextKey];
  }
  for (const element of document.querySelectorAll<HTMLElement>('[data-label]')) {
    const label = copy[element.dataset.label as TextKey];
    element.setAttribute('aria-label', label);
    if (element.hasAttribute('title')) element.title = label;
  }
  render();
}

languagePicker.addEventListener('change', () => {
  const language = languagePicker.value;
  if (!isLanguage(language)) return;
  saveLanguage(language);
  applyLanguage(language);
});

applyLanguage(startingLanguage);
persist();
