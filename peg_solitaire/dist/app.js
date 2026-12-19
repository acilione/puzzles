import { center, destinations, holes, jump, neighbour, newGame, outcome, restore, size, undo } from './game.js';
import { catalogs, isLanguage } from './languages.js';
import { MoveStore } from './shared/move-store.js';
import { createReview } from './shared/review.js';
const board = document.querySelector('#board');
const undoButton = document.querySelector('#undo');
const restart = document.querySelector('#restart');
const confirmation = document.querySelector('#restart-dialog');
const help = document.querySelector('#help-dialog');
const languagePicker = document.querySelector('#language');
const cells = new Map();
const store = new MoveStore('peg-solitaire-jumps-v1');
const review = createReview(render);
const languageKey = 'peg-solitaire-language';
function read(key) {
    try {
        return localStorage.getItem(key);
    }
    catch {
        return null;
    }
}
function save(key, value) {
    try {
        localStorage.setItem(key, value);
    }
    catch { /* Continue playing in memory. */ }
}
let game = restore(store.read()) ?? newGame();
let copy = catalogs.en;
let selected = null;
let activeCell = game.history.at(-1)?.to ?? center - size * 2;
function setActive(cell) {
    cells.get(activeCell).tabIndex = -1;
    activeCell = cell;
    cells.get(cell).tabIndex = 0;
}
function render() {
    review.update(game.history.length);
    // A 33-hole board has at most 31 jumps.
    const { pegs } = review.step === null ? game : restore(game.history.slice(0, review.step));
    const state = outcome(pegs);
    const targets = selected === null ? [] : destinations(pegs, selected);
    for (const [cell, button] of cells) {
        const occupied = pegs.has(cell);
        const target = targets.includes(cell);
        button.classList.toggle('peg', occupied);
        button.classList.toggle('target', target);
        button.tabIndex = review.step === null && cell === activeCell ? 0 : -1;
        if (occupied)
            button.setAttribute('aria-pressed', String(cell === selected));
        else
            button.removeAttribute('aria-pressed');
        button.setAttribute('aria-disabled', String(review.step !== null || state !== 'playing' || (!occupied && !target)));
        const kind = occupied ? copy.peg : target ? copy.target : copy.empty;
        button.setAttribute('aria-label', copy.cell(kind, Math.floor(cell / size) + 1, cell % size + 1));
    }
    let objective = state === 'playing' ? copy.objective : copy[state];
    if (state === 'stuck' && pegs.size === 1)
        objective = copy.offCenter;
    const hint = state === 'stuck' ? copy.retry : state === 'won' ? '' :
        selected === null ? copy.pick : targets.length ? copy.choose : copy.blocked;
    document.getElementById('objective').textContent = objective;
    document.getElementById('hint').textContent = review.step === null ? hint : copy.remaining + ' · ' + pegs.size;
    document.getElementById('count').textContent = String(pegs.size);
    restart.disabled = game.history.length === 0;
}
function updateGame(next, cell) {
    game = next;
    selected = null;
    setActive(cell);
    store.save(game.history);
    render();
}
function activate(cell) {
    if (cells.get(cell).getAttribute('aria-disabled') === 'true')
        return;
    setActive(cell);
    if (game.pegs.has(cell)) {
        selected = selected === cell ? null : cell;
        render();
    }
    else if (selected !== null) {
        const next = jump(game, selected, cell);
        if (next)
            updateGame(next, cell);
    }
}
const arrows = {
    ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]
};
for (const cell of holes) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hole';
    button.style.gridRow = String(Math.floor(cell / size) + 1);
    button.style.gridColumn = String(cell % size + 1);
    button.addEventListener('focus', () => { if (review.step === null)
        setActive(cell); });
    button.addEventListener('click', () => activate(cell));
    button.addEventListener('keydown', event => {
        const direction = arrows[event.key];
        if (review.step !== null || !direction || event.altKey || event.ctrlKey || event.metaKey)
            return;
        event.preventDefault();
        const next = neighbour(cell, ...direction);
        if (next !== undefined)
            cells.get(next).focus({ preventScroll: true });
    });
    cells.set(cell, button);
    board.append(button);
}
document.getElementById('open-history').addEventListener('click', () => {
    selected = null;
    review.show(game.history.length - 1);
});
undoButton.addEventListener('click', () => {
    const last = game.history.at(-1);
    if (!last)
        return;
    updateGame(undo(game), last.from);
    if (undoButton.disabled)
        cells.get(activeCell).focus({ preventScroll: true });
});
restart.addEventListener('click', () => {
    confirmation.returnValue = '';
    confirmation.showModal();
});
confirmation.addEventListener('close', () => {
    if (confirmation.returnValue !== 'restart')
        return;
    updateGame(newGame(), center - size * 2);
    cells.get(activeCell).focus({ preventScroll: true });
});
document.getElementById('help').addEventListener('click', () => help.showModal());
function applyLanguage(language) {
    review.translate(language);
    copy = catalogs[language];
    document.documentElement.lang = language;
    document.title = copy.title;
    document.querySelector('meta[name="description"]').content = copy.objective;
    languagePicker.value = language;
    for (const element of document.querySelectorAll('[data-copy]')) {
        element.textContent = copy[element.dataset.copy];
    }
    for (const element of document.querySelectorAll('[data-label]')) {
        const label = copy[element.dataset.label];
        element.setAttribute('aria-label', label);
        if (element.hasAttribute('title'))
            element.title = label;
    }
    render();
}
languagePicker.addEventListener('change', () => {
    if (isLanguage(languagePicker.value)) {
        save(languageKey, languagePicker.value);
        applyLanguage(languagePicker.value);
    }
});
const savedLanguage = read(languageKey);
applyLanguage(isLanguage(savedLanguage) ? savedLanguage : 'en');
