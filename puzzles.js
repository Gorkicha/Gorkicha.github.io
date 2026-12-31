function showDecryptedGreeting(targetTimestamp) {
    const yearKey = new Date(targetTimestamp).getFullYear();
    const encodedData = [
        1041, 1084, 1087, 1072, 1079, 1076, 1085, 1080, 1082, 1086, 1084, 44, 32, 1101, 1082, 1080, 1087, 1072, 1078, 33, 124,
        1042, 1077, 1089, 1100, 32, 1048, 1074, 1077, 1085, 1090, 45, 1086, 1090, 1076, 1077, 1083, 32, 1087, 1088, 1086, 1077,
        1082, 1090, 1072, 32, 171, 1051, 1091, 1085, 1072, 32, 1060, 1088, 1086, 1085, 1090, 1080, 1088, 32, 49, 56, 43, 187,
        32, 1087, 1086, 1079, 1076, 1088, 1072, 1074, 1083, 1103, 1077, 1090, 32, 1074, 1072, 1089, 32, 1089, 32, 1053, 1086,
        1074, 1099, 1084, 32, 1075, 1086, 1076, 1086, 1084, 33, 32, 1057, 1087, 1072, 1089, 1080, 1073, 1086, 32, 1079, 1072,
        32, 1082, 1072, 1078, 1076, 1091, 1102, 32, 1086, 1090, 1099, 1075, 1088, 1072, 1085, 1085, 1091, 1102, 32, 1089, 1084,
        1077, 1085, 1091, 44, 32, 1082, 1088, 1091, 1090, 1099, 1077, 32, 1080, 1089, 1090, 1086, 1088, 1080, 1080, 44, 32,
        1074, 1099, 1078, 1080, 1074, 1072, 1085, 1080, 1077, 32, 1074, 32, 1089, 1072, 1084, 1099, 1093, 32, 1073, 1077, 1079,
        1091, 1084, 1085, 1099, 1093, 32, 1080, 1074, 1077, 1085, 1090, 1072, 1093, 32, 1080, 32, 1078, 1080, 1074, 1091, 1102,
        32, 1072, 1090, 1084, 1086, 1089, 1092, 1077, 1088, 1091, 32, 1085, 1072, 32, 1089, 1090, 1072, 1085, 1094, 1080, 1080,
        46, 32, 1055, 1091, 1089, 1090, 1100, 32, 1074, 32, 1085, 1086, 1074, 1086, 1084, 32, 1075, 1086, 1076, 1091, 32,
        1075, 1077, 1085, 1077, 1088, 1072, 1090, 1086, 1088, 32, 1085, 1077, 32, 1089, 1088, 1099, 1074, 1072, 1077, 1090, 1089,
        1103, 32, 1073, 1077, 1079, 32, 1087, 1088, 1080, 1095, 1080, 1085, 1099, 44, 32, 1074, 32, 1084, 1077, 1076, 1073,
        1077, 1077, 32, 1074, 1089, 1077, 1075, 1076, 1072, 32, 1093, 1074, 1072, 1090, 1072, 1077, 1090, 32, 1082, 1088, 1080,
        1086, 45, 1088, 1072, 1089, 1090, 1074, 1086, 1088, 1072, 44, 32, 1072, 32, 1074, 1087, 1077, 1088, 1077, 1076, 1080,
        32, 1078, 1076, 1105, 1090, 32, 1077, 1097, 1105, 32, 1073, 1086, 1083, 1100, 1096, 1077, 32, 1083, 1077, 1075, 1077,
        1085, 1076, 1072, 1088, 1085, 1099, 1093, 32, 1087, 1088, 1080, 1082, 1083, 1102, 1095, 1077, 1085, 1080, 1081, 33, 124,
        8212, 32, 1057, 32, 1083, 1102, 1073, 1086, 1074, 1100, 1102, 32, 1080, 32, 1091, 1074, 1072, 1078, 1077, 1085, 1080,
        1077, 1084, 44, 32, 1074, 1077, 1089, 1100, 32, 1048, 1074, 1077, 1085, 1090, 45, 1086, 1090, 1076, 1077, 1083
    ].map(code => code ^ (yearKey - 2027));

    const parts = String.fromCharCode(...encodedData).split("|");
    document.getElementById("countdown-wrapper").innerHTML =
        '<div class="timer-finished">[ ДОСТУП РАЗРЕШЕН // С НОВЫМ 2027 ГОДОМ! ]</div>';

    document.getElementById("payload-container").innerHTML =
        '<div class="unlocked-reveal">' +
        '<h1>' + parts[0] + '</h1>' +
        '<p class="greeting-text">' + parts[1] + '</p>' +
        '<div class="signature">' + parts[2] + '</div>' +
        '</div>';
}

function triggerErrorFlash(statusEl, text) {
    const win = document.querySelector('.terminal-window');
    win.classList.add('alert-flash');
    statusEl.className = 'game-status error';
    statusEl.textContent = text;
    setTimeout(() => win.classList.remove('alert-flash'), 600);
}

function launchRandomMinigame(targetTimestamp) {
    const container = document.getElementById("payload-container");
    const gameId = Math.floor(Math.random() * 3);
    if (gameId === 0) startProtocolGame(container, targetTimestamp);
    else if (gameId === 1) startAnomalyGame(container, targetTimestamp);
    else startUplinkGame(container, targetTimestamp);
}

function startProtocolGame(container, targetTimestamp) {
    function renderStep1() {
        const wires = [
            { name: "ПРОВОД-01 [СИНИЙ]", color: "#3b82f6", ok: false },
            { name: "ПРОВОД-02 [КРАСНЫЙ]", color: "#ef4444", ok: false },
            { name: "ПРОВОД-03 [ЗЕЛЕНЫЙ]", color: "#22c55e", ok: true },
            { name: "ПРОВОД-04 [ЖЕЛТЫЙ]", color: "#eab308", ok: false }
        ];
        container.innerHTML =
            '<div class="game-box">' +
            '<div class="game-title">[ ПРОТОКОЛ ВЗЛОМА // ЭТАП 1 ИЗ 3: ШЛЮЗ СВЯЗИ ]</div>' +
            '<div class="game-hint"><b>ДИРЕКТИВА:</b> Код сектора содержит литеру <b>F</b>. Перережьте провод строго между <b>КРАСНЫМ</b> и <b>ЖЕЛТЫМ</b>.</div>' +
            '<div id="wires-list"></div><div id="game-status" class="game-status">Ожидание инструмента...</div></div>';

        const list = document.getElementById('wires-list');
        const status = document.getElementById('game-status');
        wires.forEach(w => {
            const row = document.createElement('div');
            row.className = 'wire-row';
            row.innerHTML = '<span>' + w.name + '</span><div class="wire-line" style="background:' + w.color + '"></div><span>[РЕЗАТЬ]</span>';
            row.onclick = () => {
                if (w.ok) {
                    status.className = 'game-status';
                    status.textContent = "ШЛЮЗ ОТКРЫТ. ПЕРЕХОД К ЭТАПУ 2...";
                    setTimeout(renderStep2, 700);
                } else {
                    triggerErrorFlash(status, "ОШИБКА! УДАР ТОКОМ ОТ ШЛЮЗА.");
                }
            };
            list.appendChild(row);
        });
    }

    function renderStep2() {
        let f = 1, l = 1, a = 1;
        container.innerHTML =
            '<div class="game-box">' +
            '<div class="game-title">[ ПРОТОКОЛ ВЗЛОМА // ЭТАП 2 ИЗ 3: СИНГУЛЯРНОСТЬ ]</div>' +
            '<div class="game-hint">Выставьте <b>ПОЛЕ: 3</b>, <b>КОНТУР: 2</b>, <b>УСКОРИТЕЛЬ: 0 (СБРОС)</b>.</div>' +
            '<div class="btn-grid">' +
            '<button class="term-btn" id="b-f">ПОЛЕ: 1</button>' +
            '<button class="term-btn" id="b-l">КОНТУР: 1</button>' +
            '<button class="term-btn" id="b-a">УСКОРИТЕЛЬ: 1</button></div>' +
            '<div class="btn-grid"><button class="term-btn" id="b-ok">[ ЗАПУСТИТЬ СТАБИЛИЗАЦИЮ ]</button></div>' +
            '<div id="game-status" class="game-status">Ожидание конфигурации...</div></div>';

        const status = document.getElementById('game-status');
        document.getElementById('b-f').onclick = (e) => { f = (f + 1) % 4; e.target.textContent = "ПОЛЕ: " + f; };
        document.getElementById('b-l').onclick = (e) => { l = (l + 1) % 4; e.target.textContent = "КОНТУР: " + l; };
        document.getElementById('b-a').onclick = (e) => { a = (a + 1) % 4; e.target.textContent = "УСКОРИТЕЛЬ: " + a; };
        document.getElementById('b-ok').onclick = () => {
            if (f === 3 && l === 2 && a === 0) {
                status.className = 'game-status';
                status.textContent = "КОНТУР СТАБИЛЕН. ПЕРЕХОД К ЭТАПУ 3...";
                setTimeout(renderStep3, 700);
            } else {
                triggerErrorFlash(status, "ПЕРЕГРУЗКА! ПРОВЕРЬТЕ ЗНАЧЕНИЯ (3 / 2 / 0).");
            }
        };
    }

    function renderStep3() {
        container.innerHTML =
            '<div class="game-box">' +
            '<div class="game-title">[ ПРОТОКОЛ ВЗЛОМА // ЭТАП 3 ИЗ 3: КАНАЛ ЦК ]</div>' +
            '<div class="game-hint">Наведите приемопередатчик на общую частоту станции SS14 — <b>145.9 МГц</b>.</div>' +
            '<div style="text-align:center;font-size:1.3rem;color:#b8ffca;">ЧАСТОТА: <span id="f-val">140.0</span> МГц</div>' +
            '<input type="range" id="f-sld" class="freq-slider" min="1400" max="1500" value="1400">' +
            '<div class="btn-grid"><button class="term-btn" id="b-sync">[ ПОДКЛЮЧИТЬСЯ ]</button></div>' +
            '<div id="game-status" class="game-status">Ожидание несущей...</div></div>';

        const sld = document.getElementById('f-sld');
        const val = document.getElementById('f-val');
        const status = document.getElementById('game-status');
        sld.oninput = () => { val.textContent = (sld.value / 10).toFixed(1); };
        document.getElementById('b-sync').onclick = () => {
            if (Number(sld.value) === 1459) {
                status.className = 'game-status';
                status.textContent = "СИГНАЛ ЗАХВАЧЕН! РАСШИФРОВКА...";
                setTimeout(() => showDecryptedGreeting(targetTimestamp), 700);
            } else {
                triggerErrorFlash(status, "ПОМЕХИ! ВЫСТАВИТЕ РОВНО 145.9 МГц.");
            }
        };
    }
    renderStep1();
}

function startAnomalyGame(container, targetTimestamp) {
    const targetSeq = ["ГАММА", "ДЕЛЬТА", "ОМЕГА"];
    let userSeq = [];

    container.innerHTML =
        '<div class="game-box">' +
        '<div class="game-title">[ СКАНЕР АНОМАЛИИ // ДЕШИФРОВКА ЧАСТИЦ ]</div>' +
        '<div class="game-hint"><b>АНОМАЛИЯ:</b> Тип: <b>Блюспейс</b> | Импульс: <b>Пульсирующий</b> | Спектр: <b>Изумрудный</b>. Введите 3 частицы по таблице:</div>' +
        '<table class="anom-table"><tr><th>ПАРАМЕТР</th><th>ЧАСТИЦА</th></tr>' +
        '<tr><td>Тип: Блюспейс</td><td><b>ГАММА</b></td></tr>' +
        '<tr><td>Импульс: Пульсирующий</td><td><b>ДЕЛЬТА</b></td></tr>' +
        '<tr><td>Спектр: Изумрудный</td><td><b>ОМЕГА</b></td></tr></table>' +
        '<div class="selected-seq" id="seq-disp">ВЫБРАНО: [ — / — / — ]</div>' +
        '<div class="btn-grid" id="p-btns">' +
        '<button class="term-btn" data-p="АЛЬФА">АЛЬФА</button>' +
        '<button class="term-btn" data-p="БЕТА">БЕТА</button>' +
        '<button class="term-btn" data-p="ГАММА">ГАММА</button>' +
        '<button class="term-btn" data-p="ДЕЛЬТА">ДЕЛЬТА</button>' +
        '<button class="term-btn" data-p="ОМЕГА">ОМЕГА</button></div>' +
        '<div id="game-status" class="game-status">Ожидание ввода...</div></div>';

    const disp = document.getElementById('seq-disp');
    const status = document.getElementById('game-status');

document.querySelectorAll('#p-btns .term-btn').forEach(btn => {
btn.onclick = () => {
userSeq.push(btn.dataset.p);
disp.textContent = 'ВЫБРАНО: [ ' + (userSeq[0] || '—') + ' / ' + (userSeq[1] || '—') + ' / ' + (userSeq[2] || '—') + ' ]';
if (userSeq.length === 3) {
if (userSeq.join(',') === targetSeq.join(',')) {
status.className = 'game-status';
status.textContent = "АНОМАЛИЯ СТАБИЛИЗИРОВАНА! ОТКРЫТИЕ...";
setTimeout(() => showDecryptedGreeting(targetTimestamp), 700);
} else {
triggerErrorFlash(status, "ОШИБКА СТАБИЛИЗАЦИИ! СБРОС...");
userSeq = [];
setTimeout(() => { disp.textContent = 'ВЫБРАНО: [ — / — / — ]'; }, 600);
}
}
};
});
}
function startUplinkGame(container, targetTimestamp) {
const questions = [
{ q: "1/3: Главный инструмент любого уважающего себя ассистента на станции?", opts: ["Тулбокс", "Шприцемёт", "Книга законов"], ans: 0 },
{ q: "2/3: Какой препарат в медбее чаще всего спасает от удушья и повреждений?", opts: ["Космическая кола", "Дексалин Плюс", "Спирт"], ans: 1 },
{ q: "3/3: Кто следит за порядком на станции и вечно гоняется за клоуном?", opts: ["Карго", "Служба Безопасности", "Ботаники"], ans: 1 }
];
let idx = 0;
  function startUplinkGame(container, targetTimestamp) {
    const questions = [
        { q: "1/3: Главный инструмент любого уважающего себя ассистента на станции?", opts: ["Тулбокс", "Шприцемёт", "Книга законов"], ans: 0 },
        { q: "2/3: Какой препарат в медбее чаще всего спасает от удушья и повреждений?", opts: ["Космическая кола", "Дексалин Плюс", "Спирт"], ans: 1 },
        { q: "3/3: Кто следит за порядком на станции и вечно гоняется за клоуном?", opts: ["Карго", "Служба Безопасности", "Ботаники"], ans: 1 }
    ];
    let idx = 0;

    function renderQ() {
        const item = questions[idx];
        container.innerHTML = '';

        const box = document.createElement('div');
        box.className = 'game-box';

        const title = document.createElement('div');
        title.className = 'game-title';
        title.textContent = '[ ПЕРЕХВАТ АПЛИНКА // ПРОВЕРКА ЭКИПАЖА ]';

        const hint = document.createElement('div');
        hint.className = 'game-hint';
        hint.textContent = item.q;

        const optsEl = document.createElement('div');
        optsEl.className = 'btn-grid';

        const status = document.createElement('div');
        status.className = 'game-status';
        status.textContent = 'Выберите правильный вариант...';

        item.opts.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'term-btn';
            btn.textContent = opt;
            btn.onclick = () => {
                if (i === item.ans) {
                    idx++;
                    if (idx < questions.length) {
                        status.className = 'game-status';
                        status.textContent = 'ВЕРНО. СЛЕДУЮЩИЙ ВОПРОС...';
                        setTimeout(renderQ, 500);
                    } else {
                        status.className = 'game-status';
                        status.textContent = 'ДОПУСК ПОДТВЕРЖДЕН! РАСШИФРОВКА...';
                        setTimeout(() => showDecryptedGreeting(targetTimestamp), 700);
                    }
                } else {
                    triggerErrorFlash(status, 'ДОСТУП ОТКЛОНЕН! НЕВЕРНЫЙ ОТВЕТ.');
                }
            };
            optsEl.appendChild(btn);
        });

        box.appendChild(title);
        box.appendChild(hint);
        box.appendChild(optsEl);
        box.appendChild(status);
        container.appendChild(box);
    }

    renderQ();
}
