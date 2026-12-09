import { pieces, directions, directionKeys, initial, won, coordinate, freeSteps, slide, isMove } from './game.js';
import { catalogs, initialLanguage, isLanguage, saveLanguage } from './languages.js';
import { DragPath } from './drag.js';
function $(id) {
    const element = document.getElementById(id);
    if (!element)
        throw new Error('Elemento mancante: ' + id);
    return element;
}
const board = $('board'), dialog = $('dialog');
const historyDialog = $('history-dialog');
const key = 'tavola-klotski-classico-v1';
const languagePicker = $('language');
const startingLanguage = initialLanguage();
let copy = catalogs[startingLanguage];
const pieceName = (id) => copy.pieces[pieces[id].type];
const arrows = { ArrowDown: 'down', ArrowUp: 'up', ArrowLeft: 'left', ArrowRight: 'right' };
const stamp = '<svg class="emblem" aria-hidden="true" viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="m26 2 24 24-24 24L2 26z"/><path d="m26 8 18 18-18 18L8 26z"/><path d="m26 15 9 11-9 11-9-11z"/><path d="m26 21 4 5-4 5-4-5z" fill="currentColor" stroke="none"/></svg>';
let moves = [];
let states = [initial()];
let reviewing = null;
let selected = null;
let drag = null;
const buttons = [];
function latestState() { return states[states.length - 1]; }
function restore() {
    try {
        const saved = JSON.parse(localStorage.getItem(key) || '[]');
        if (!Array.isArray(saved))
            return;
        for (const move of saved) {
            if (!isMove(move))
                break;
            const next = slide(latestState(), move);
            if (!next)
                break;
            moves.push(move);
            states.push(next);
        }
    }
    catch { /* The game also works when storage is unavailable. */ }
}
function persist() {
    try {
        localStorage.setItem(key, JSON.stringify(moves));
    }
    catch { }
}
function activeState() { return states[reviewing ?? moves.length]; }
function announce(message) { $('announcement').textContent = message; }
function formatCount(n) { return String(n).padStart(3, '0'); }
function commit(path) {
    if (reviewing !== null || drag || !path.length)
        return;
    let state = latestState();
    const nextStates = [];
    for (const move of path) {
        const next = slide(state, move);
        if (!next)
            return;
        nextStates.push(next);
        state = next;
    }
    const { id, dir } = path[path.length - 1];
    moves.push(...path);
    states.push(...nextStates);
    selected = id;
    persist();
    render();
    $('history').scrollTop = 0;
    announce(copy.moveNumber(moves.length) + '. ' + pieceName(id) + ', ' + copy.directions[dir] + ', ' + coordinate(state[id]) + '.');
    if (won(state))
        showDialog('win');
}
function clearOptions() { board.querySelectorAll('.move-option').forEach(el => el.remove()); }
function makeOptions() {
    clearOptions();
    if (selected === null || reviewing !== null || won(activeState()) || drag?.moved)
        return;
    const state = activeState(), { x, y } = state[selected], { w, h } = pieces[selected];
    const pieceId = selected;
    for (const dir of directionKeys) {
        const { dx, dy, angle } = directions[dir];
        const distance = freeSteps(state, selected, dir);
        for (let steps = 1; steps <= distance; steps++) {
            const opt = document.createElement('button');
            opt.className = 'move-option';
            opt.type = 'button';
            opt.setAttribute('aria-label', copy.moveOption(pieceName(pieceId), copy.directions[dir], steps));
            // Mark the leading strip that the piece enters at this distance.
            const col = x + (dx > 0 ? w - 1 + steps : dx * steps);
            const row = y + (dy > 0 ? h - 1 + steps : dy * steps);
            opt.style.left = 'calc(' + col * 25 + '% + 3px)';
            opt.style.top = 'calc(' + row * 20 + '% + 3px)';
            opt.style.width = 'calc(' + (dx ? 1 : w) * 25 + '% - 6px)';
            opt.style.height = 'calc(' + (dy ? 1 : h) * 20 + '% - 6px)';
            opt.style.setProperty('--angle', angle + 'deg');
            opt.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-down"/></svg>';
            opt.addEventListener('click', () => { commit([{ id: pieceId, dir, steps }]); buttons[pieceId].focus({ preventScroll: true }); });
            board.append(opt);
        }
    }
}
function selectPiece(id, feedback = false) {
    selected = id;
    buttons.forEach((b, i) => { b.classList.toggle('selected', i === id); b.setAttribute('aria-pressed', String(i === id)); });
    makeOptions();
    const blocked = id !== null && !directionKeys.some(d => freeSteps(activeState(), id, d) > 0);
    $('board-foot').classList.toggle('blocked', Boolean(feedback && blocked));
    if (feedback && blocked)
        announce(copy.blocked);
}
function renderBoard() {
    const state = activeState();
    const locked = reviewing !== null || won(state);
    buttons.forEach((btn, i) => {
        const { x, y } = state[i];
        btn.style.setProperty('--x', String(x));
        btn.style.setProperty('--y', String(y));
        btn.disabled = locked;
        btn.setAttribute('aria-label', pieceName(i) + ', ' + copy.shapes[pieces[i].type] + ', ' + coordinate(state[i]));
    });
    selectPiece(locked ? null : selected);
    const reviewMode = reviewing !== null, finished = won(state);
    $('board-foot').hidden = reviewMode || finished;
    $('review-foot').hidden = !reviewMode && !finished;
    $('review-label').textContent = reviewing !== null ? (reviewing === 0 ? copy.initial : copy.reviewing(reviewing, moves.length)) : copy.solved;
    $('return-game').textContent = reviewMode ? copy.back : copy.again;
}
function review(step) {
    cancelDrag();
    reviewing = step;
    selected = null;
    render();
    if (historyDialog.open) {
        historyDialog.close();
        $('return-game').focus({ preventScroll: true });
    }
    announce((step === 0 ? copy.initial : copy.reviewing(step, moves.length)) + '.');
}
function renderHistory() {
    const list = $('history');
    const fragment = document.createDocumentFragment();
    for (let i = moves.length; i >= 0 && moves.length; i--) {
        const li = document.createElement('li'), btn = document.createElement('button');
        const num = document.createElement('span');
        num.className = 'num';
        num.textContent = formatCount(i);
        btn.append(num);
        btn.type = 'button';
        if (i === 0) {
            btn.append(copy.initial);
            btn.setAttribute('aria-label', copy.reviewInitial);
        }
        else {
            const { id, dir } = moves[i - 1];
            const shape = document.createElement('i');
            shape.className = 'shape ' + pieces[id].type;
            shape.setAttribute('aria-hidden', 'true');
            const loc = document.createElement('span');
            loc.className = 'loc';
            loc.textContent = coordinate(states[i - 1][id]) + ' → ' + coordinate(states[i][id]);
            btn.append(shape, document.createTextNode(pieceName(id)), loc);
            btn.setAttribute('aria-label', copy.moveNumber(i) + ', ' + pieceName(id) + ', ' + copy.directions[dir] + ', ' + loc.textContent);
        }
        if (reviewing === i)
            btn.setAttribute('aria-current', 'step');
        btn.addEventListener('click', () => review(i));
        li.append(btn);
        fragment.append(li);
    }
    list.replaceChildren(fragment);
    list.hidden = !moves.length;
    $('history-empty').hidden = Boolean(moves.length);
}
function render() {
    $('count').textContent = formatCount(moves.length);
    renderBoard();
    renderHistory();
}
function reset() {
    cancelDrag();
    moves = [];
    states = [initial()];
    reviewing = null;
    selected = null;
    persist();
    render();
    dialog.close();
    announce(copy.newGame);
}
function cancelDrag() {
    if (!drag)
        return;
    const { id, pointer } = drag;
    drag = null;
    const btn = buttons[id];
    btn.classList.remove('dragging');
    const { x, y } = activeState()[id];
    btn.style.setProperty('--x', String(x));
    btn.style.setProperty('--y', String(y));
    if (btn.hasPointerCapture(pointer))
        btn.releasePointerCapture(pointer);
}
function startDrag(e, id) {
    if (!e.isPrimary || e.button !== 0 || drag || buttons[id].disabled)
        return;
    const btn = buttons[id];
    btn.focus({ preventScroll: true });
    const rect = board.getBoundingClientRect();
    drag = {
        id, pointer: e.pointerId, startX: e.clientX, startY: e.clientY,
        cellWidth: rect.width / 4, cellHeight: rect.height / 5,
        path: new DragPath(activeState(), id), moved: false
    };
    selectPiece(id, true);
    btn.setPointerCapture(e.pointerId);
}
function trackDrag(e) {
    if (!drag || drag.pointer !== e.pointerId)
        return;
    const { id, startX, startY, cellWidth, cellHeight, path } = drag;
    const start = activeState()[id];
    let position = start;
    for (const point of [...(e.getCoalescedEvents?.() ?? []), e]) {
        position = path.track(start.x + (point.clientX - startX) / cellWidth, start.y + (point.clientY - startY) / cellHeight);
    }
    if (!drag.moved && (position.x !== start.x || position.y !== start.y || path.hasTravelled)) {
        drag.moved = true;
        clearOptions();
        buttons[id].classList.add('dragging');
    }
    buttons[id].style.setProperty('--x', String(position.x));
    buttons[id].style.setProperty('--y', String(position.y));
}
function interruptedDrag(e) {
    if (drag?.pointer !== e.pointerId)
        return;
    cancelDrag();
    makeOptions();
}
function createBoard() {
    for (const [id, p] of pieces.entries()) {
        const btn = document.createElement('button');
        btn.className = 'piece ' + p.type;
        btn.type = 'button';
        btn.style.setProperty('--w', String(p.w));
        btn.style.setProperty('--h', String(p.h));
        btn.style.setProperty('--grain', ((id * 31) % 89) + 'px');
        if (p.type === 'goal')
            btn.innerHTML = stamp;
        btn.addEventListener('pointerdown', e => startDrag(e, id));
        btn.addEventListener('pointermove', trackDrag);
        btn.addEventListener('pointerup', e => {
            if (!drag || drag.pointer !== e.pointerId)
                return;
            trackDrag(e);
            const path = drag.path.finish();
            if (drag.moved)
                btn.getBoundingClientRect(); // Start the snap at the final pointer position.
            cancelDrag();
            if (path.length)
                commit(path);
            else
                selectPiece(id, true);
        });
        btn.addEventListener('pointercancel', interruptedDrag);
        btn.addEventListener('lostpointercapture', interruptedDrag);
        btn.addEventListener('click', e => { if (e.detail === 0)
            selectPiece(id, true); });
        btn.addEventListener('keydown', e => {
            const dir = arrows[e.key];
            if (dir) {
                e.preventDefault();
                cancelDrag();
                selectPiece(id);
                if (freeSteps(activeState(), id, dir))
                    commit([{ id, dir, steps: 1 }]);
                else {
                    selectPiece(id, true);
                    announce(copy.blockedDirection);
                }
            }
            if (e.key === 'Escape') {
                cancelDrag();
                selectPiece(null);
            }
        });
        board.append(btn);
        buttons.push(btn);
    }
}
function showDialog(kind) {
    cancelDrag();
    makeOptions();
    const body = $('dialog-content');
    if (kind === 'rules') {
        body.innerHTML = `<h2 id="dialog-title">${copy.help}</h2>
      <p>${copy.rulesIntro}</p><ol>${copy.rules.map(rule => `<li>${rule}</li>`).join('')}</ol>
      <p class="source"><a href="https://chinesejoinery.com/klotski/" target="_blank" rel="noopener noreferrer">${copy.source}</a></p>
      <div class="dialog-actions"><button class="primary-button" data-action="close">${copy.play}</button></div>`;
    }
    else if (kind === 'win') {
        const summary = copy.winText.replace('{moves}', copy.moveCount(moves.length));
        body.innerHTML = `<h2 id="dialog-title">${copy.victory}</h2>
      <p>${summary}</p><div class="dialog-actions"><button class="primary-button" data-action="reset">${copy.again}</button>
      <button class="secondary-button" data-action="close">${copy.reviewGame}</button></div>`;
    }
    else {
        body.innerHTML = `<h2 id="dialog-title">${copy.restartTitle}</h2><p>${copy.restartText}</p>
      <div class="dialog-actions"><button class="primary-button" data-action="reset">${copy.restart}</button>
      <button class="secondary-button" data-action="close">${copy.cancel}</button></div>`;
    }
    dialog.showModal();
}
$('open-history').addEventListener('click', () => {
    cancelDrag();
    makeOptions();
    historyDialog.append($('history-card'));
    historyDialog.showModal();
});
$('close-history').addEventListener('click', () => historyDialog.close());
historyDialog.addEventListener('click', e => { if (e.target === historyDialog)
    historyDialog.close(); });
historyDialog.addEventListener('close', () => document.querySelector('.side').append($('history-card')));
$('help').addEventListener('click', () => showDialog('rules'));
$('restart').addEventListener('click', () => showDialog('reset'));
$('close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
    if (!(e.target instanceof Element))
        return;
    if (e.target.closest('[data-action="reset"]'))
        reset();
    else if (e.target === dialog || e.target.closest('[data-action="close"]'))
        dialog.close();
});
$('return-game').addEventListener('click', () => {
    if (reviewing === null) {
        showDialog('reset');
        return;
    }
    reviewing = null;
    selected = null;
    render();
    announce(copy.currentGame + ', ' + copy.moveCount(moves.length) + '.');
});
function applyLanguage(next) {
    cancelDrag();
    const showBlocked = $('board-foot').classList.contains('blocked');
    copy = catalogs[next];
    document.documentElement.lang = next;
    languagePicker.value = next;
    document.querySelector('meta[name="description"]').content = copy.description;
    for (const element of document.querySelectorAll('[data-copy]')) {
        element.textContent = copy[element.dataset.copy];
    }
    for (const element of document.querySelectorAll('[data-label]')) {
        const label = copy[element.dataset.label];
        element.setAttribute('aria-label', label);
        if (element.hasAttribute('title'))
            element.title = label;
    }
    $('objective').innerHTML = copy.objective;
    $('open-history').title = copy.history;
    announce('');
    render();
    if (showBlocked && selected !== null)
        selectPiece(selected, true);
}
languagePicker.addEventListener('change', () => {
    const next = languagePicker.value;
    if (!isLanguage(next))
        return;
    saveLanguage(next);
    applyLanguage(next);
});
window.addEventListener('resize', () => { if (drag) {
    cancelDrag();
    makeOptions();
} });
restore();
createBoard();
applyLanguage(startingLanguage);
