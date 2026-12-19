const labels = {
    en: { history: 'Move history', undo: 'Undo', previous: 'Previous move', next: 'Next move', back: 'Back to game',
        initial: 'Starting position', move: 'Move', of: 'of' },
    it: { history: 'Storico mosse', undo: 'Annulla', previous: 'Mossa precedente', next: 'Mossa successiva', back: 'Torna alla partita',
        initial: 'Posizione iniziale', move: 'Mossa', of: 'di' },
    fr: { history: 'Historique des coups', undo: 'Annuler', previous: 'Coup précédent', next: 'Coup suivant', back: 'Revenir à la partie',
        initial: 'Position de départ', move: 'Coup', of: 'sur' },
    es: { history: 'Historial de movimientos', undo: 'Deshacer', previous: 'Movimiento anterior', next: 'Movimiento siguiente', back: 'Volver a la partida',
        initial: 'Posición inicial', move: 'Movimiento', of: 'de' },
    de: { history: 'Zugverlauf', undo: 'Zurücknehmen', previous: 'Vorheriger Zug', next: 'Nächster Zug', back: 'Zurück zur Partie',
        initial: 'Startposition', move: 'Zug', of: 'von' }
};
function label(element, text) {
    element.title = text;
    element.setAttribute('aria-label', text);
}
// Previewing a position never changes the live move stack.
export function createReview(render) {
    const controls = document.getElementById('review-controls');
    const open = document.querySelector('#open-history');
    const undo = document.querySelector('#undo');
    const previous = document.querySelector('#previous-move');
    const next = document.querySelector('#next-move');
    const slider = document.querySelector('#review-step');
    const back = document.getElementById('return-game');
    const output = document.getElementById('review-label');
    let step = null;
    let total = 0;
    let copy = labels.en;
    function show(position) {
        if (!total || position < 0 || position > total)
            return;
        const entering = step === null;
        step = position;
        render();
        if (entering || document.activeElement === document.body)
            slider.focus({ preventScroll: true });
    }
    function leave() {
        step = null;
        render();
        (open.offsetWidth ? open : undo).focus({ preventScroll: true });
    }
    previous.addEventListener('click', () => show(Number(slider.value) - 1));
    next.addEventListener('click', () => show(Number(slider.value) + 1));
    slider.addEventListener('input', () => show(Number(slider.value)));
    back.addEventListener('click', leave);
    controls.addEventListener('keydown', event => {
        if (event.key === 'Escape')
            leave();
    });
    return {
        get step() { return step; },
        show,
        translate(language) {
            copy = labels[language];
            label(open, copy.history);
            label(undo, copy.undo);
            undo.querySelector('span').textContent = copy.undo;
            label(previous, copy.previous);
            label(next, copy.next);
            slider.setAttribute('aria-label', copy.history);
            back.textContent = copy.back;
        },
        update(count) {
            total = count;
            if (!count)
                step = null;
            controls.hidden = step === null;
            undo.disabled = !count || step !== null;
            open.disabled = !count;
            if (step === null)
                return;
            const description = step ? `${copy.move} ${step} ${copy.of} ${count}` : copy.initial;
            output.textContent = description;
            slider.max = String(count);
            slider.value = String(step);
            slider.setAttribute('aria-valuetext', description);
            previous.disabled = step === 0;
            next.disabled = step === count;
        }
    };
}
