// Cronômetro — HTML, CSS e JavaScript.
// Conta o tempo com precisão de décimos de segundo (MM:SS.d),
// com voltas e atalhos de teclado. O tempo é medido com
// performance.now(), para não acumular erro a cada intervalo.

const display = document.querySelector('#display');
const statusEl = document.querySelector('#status');
const btnStart = document.querySelector('#btnStart');
const btnPause = document.querySelector('#btnPause');
const btnLap = document.querySelector('#btnLap');
const btnClean = document.querySelector('#btnClean');
const btnClearLaps = document.querySelector('#btnClearLaps');
const lapsList = document.querySelector('#lapsList');
const lapsEmpty = document.querySelector('#lapsEmpty');
const btnStartLabel = btnStart.querySelector('span');

let elapsed = 0; // milissegundos acumulados
let startTimestamp = null;
let interval = null;
let running = false;
let lastLapTotal = 0;
let laps = [];

// Formata milissegundos como MM:SS.d (décimos de segundo).
function format(ms) {
    const totalTenths = Math.floor(ms / 100);
    const tenths = totalTenths % 10;
    const totalSeconds = Math.floor(totalTenths / 10);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);
    return (
        String(minutes).padStart(2, '0') +
        ':' +
        String(seconds).padStart(2, '0') +
        '.' +
        tenths
    );
}

function render() {
    display.textContent = format(elapsed);
}

function setStatus(text, modifier) {
    statusEl.textContent = text;
    statusEl.classList.remove('status--correndo', 'status--pausado');
    if (modifier) statusEl.classList.add(modifier);
}

// Habilita/desabilita os botões conforme o estado do cronômetro.
function updateButtons() {
    btnStart.disabled = running;
    btnPause.disabled = !running;
    btnLap.disabled = !running;
    btnClean.disabled = elapsed === 0 && laps.length === 0;
    btnClearLaps.disabled = laps.length === 0;
}

function tick() {
    elapsed = performance.now() - startTimestamp;
    render();
}

function start() {
    if (running) return;
    startTimestamp = performance.now() - elapsed;
    interval = setInterval(tick, 100);
    running = true;
    setStatus('Correndo', 'status--correndo');
    updateButtons();
}

function pause() {
    if (!running) return;
    clearInterval(interval);
    elapsed = performance.now() - startTimestamp;
    running = false;
    render();
    btnStartLabel.textContent = 'Continuar';
    setStatus('Pausado', 'status--pausado');
    updateButtons();
}

function lap() {
    if (!running) return;
    const total = elapsed;
    const lapTime = total - lastLapTotal;
    lastLapTotal = total;
    laps.push({ number: laps.length + 1, lapTime, total });
    renderLaps();
    updateButtons();
}

function renderLaps() {
    lapsList.innerHTML = '';
    // Volta mais recente no topo.
    [...laps].reverse().forEach((lap) => {
        const li = document.createElement('li');

        const numero = document.createElement('span');
        numero.className = 'volta__numero';
        numero.textContent = 'Volta ' + lap.number;

        const tempos = document.createElement('span');
        tempos.className = 'volta__tempos';

        const tempoVolta = document.createElement('span');
        const tempoVoltaRotulo = document.createElement('small');
        tempoVoltaRotulo.textContent = 'Tempo da volta';
        tempoVolta.appendChild(tempoVoltaRotulo);
        tempoVolta.appendChild(document.createTextNode(format(lap.lapTime)));

        const tempoTotal = document.createElement('span');
        const tempoTotalRotulo = document.createElement('small');
        tempoTotalRotulo.textContent = 'Tempo total';
        tempoTotal.appendChild(tempoTotalRotulo);
        tempoTotal.appendChild(document.createTextNode(format(lap.total)));

        tempos.appendChild(tempoVolta);
        tempos.appendChild(tempoTotal);

        li.appendChild(numero);
        li.appendChild(tempos);
        lapsList.appendChild(li);
    });
    lapsEmpty.style.display = laps.length === 0 ? '' : 'none';
}

function reset() {
    clearInterval(interval);
    elapsed = 0;
    startTimestamp = null;
    running = false;
    lastLapTotal = 0;
    laps = [];
    render();
    renderLaps();
    btnStartLabel.textContent = 'Iniciar';
    setStatus('Parado', null);
    updateButtons();
}

function clearLaps() {
    laps = [];
    lastLapTotal = elapsed;
    renderLaps();
    updateButtons();
}

// Botões. O blur evita que a tecla Espaço dispare o botão
// que ficou com o foco depois do clique.
btnStart.addEventListener('click', (event) => {
    start();
    event.currentTarget.blur();
});
btnPause.addEventListener('click', (event) => {
    pause();
    event.currentTarget.blur();
});
btnLap.addEventListener('click', (event) => {
    lap();
    event.currentTarget.blur();
});
btnClean.addEventListener('click', (event) => {
    reset();
    event.currentTarget.blur();
});
btnClearLaps.addEventListener('click', (event) => {
    clearLaps();
    event.currentTarget.blur();
});

// Atalhos de teclado: Espaço = iniciar/pausar, L = volta, R = zerar.
document.addEventListener('keydown', (event) => {
    const target = event.target;
    if (target && typeof target.matches === 'function' && target.matches('input, textarea, select')) return;
    if (event.code === 'Space') {
        event.preventDefault();
        if (running) pause();
        else start();
    } else if (event.key === 'l' || event.key === 'L') {
        lap();
    } else if (event.key === 'r' || event.key === 'R') {
        reset();
    }
});

render();
renderLaps();
updateButtons();
