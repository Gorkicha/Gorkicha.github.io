// ============================================================================
// ЗАКРЫТЫЙ АРХИВ ЦК // DELTA CORP & WHITE GROUP (СЕКТОР ФРОНТИР / МЁРТВАЯ ЗОНА)
// ============================================================================

const PERSONNEL_DB = [
    // === ПАПКА 1: ДИРЕКТОРИАТ И РУКОВОДСТВО ===
    {
        id: "DC-0001-Ω",
        folder: "ДИРЕКТОРИАТ [BLACKBOX]",
        name: "Дмитрий Кард (Оригинал)",
        role: "Директор Отдела Передовых Разработок",
        department: "Delta Corp / Передовые разработки",
        clearance: "УРОВЕНЬ Ω (АБСОЛЮТНЫЙ)",
        status: "РЕКОНСТРУКЦИЯ",
        species: "Биосинтетик (Реплика / Биомасса некроморфа)",
        age: "Неприменимо",
        bio: "Фактический руководитель операций Delta Corp на окраинах Фронтира и в Мёртвой Зоне. Первоначально создан профессором Ортеном (СССП) из разумного мяса. После устроенной им катастрофы в полевом комплексе и резни на шаттле Генштаба СССП увёл ключевой персонал в Дельту и открыл пространственный разлом. Тело на 90% состояло из имплантов. После прямого контакта с Внепространственной Сущностью был выброшен через редспейс в мир ТСФ, потеряв способность к клонированию.",
        notes: [
            "[WHITE GROUP MED-EVAC]: После возвращения в исходную реальность обнаружен в критическом состоянии. Эвакуирован и реанимирован силами ЧВК «Вайт Групп».",
            "[БИО-СИНТЕЗ]: Из-за полного разрушения прежней оболочки для субъекта синтезировано новое тело на основе кожи и плоти некроморфа.",
            "[ПРИКРЫТИЕ СМИ]: На время реабилитации оригинала Директориат посадил в кресло Директора управляемого клона-двойника.",
            "[ПСИХОПРОФИЛЬ]: Крайне лицемерен, безжалостен. Испытывает параноидальную настороженность по отношению к корпорации Lua Technologies."
        ]
    },
    {
        id: "DC-0001-CL",
        folder: "ДИРЕКТОРИАТ [BLACKBOX]",
        name: "Дмитрий Кард (Двойник №4)",
        role: "И.О. Директора Передовых Разработок (Прикрытие)",
        department: "Delta Corp / Публичный сектор",
        clearance: "УРОВЕНЬ 4 (ОГРАНИЧЕННЫЙ)",
        status: "АКТИВЕН",
        species: "Клон-репликант (Без памяти о Разломе)",
        age: "Внешне ~30",
        bio: "Официальное лицо, представляющее интересы Delta Corp перед внешними наблюдателями и СМИ Фронтира. Введён в эксплуатацию решением Директориата сразу после исчезновения оригинала в ходе инцидента в комплексе.",
        notes: [
            "Не обладает способностями оригинала к саморепликации и переносу сознания.",
            "Находится под круглосуточным негласным конвоем оперативников ЧВК «Вайт Групп»."
        ]
    },

    // === ПАПКА 2: ФИГУРАНТЫ ИНЦИДЕНТОВ ===
    {
        id: "SSSP-084",
        folder: "ФИГУРАНТЫ ИНЦИДЕНТОВ",
        name: "Профессор Ортен",
        role: "Ведущий научный сотрудник (Проект «Совершенный гражданин»)",
        department: "СССП / Полевой комплекс №12",
        clearance: "УРОВЕНЬ 5 (АРХИВ СССП)",
        status: "ЛИКВИДИРОВАН",
        species: "Человек",
        age: "64 (на момент гибели)",
        bio: "Ветеран научной службы Советов. Одержимый страхом смерти и отсутствием наследника, обнаружил в закрытых архивах данные о разумной биомассе. Основал полевой комплекс, где вырастил и обучил Дмитрия Карда, относясь к нему как к родному сыну.",
        notes: [
            "Погиб при взрыве плазмы в системе вентиляции, инициированном Кардом с помощью украденной ключ-карты.",
            "Колония персонала вокруг комплекса полностью уничтожена выпущенными образцами разумного мяса."
        ]
    },
    {
        id: "CIV-7712",
        folder: "ФИГУРАНТЫ ИНЦИДЕНТОВ",
        name: "Вия Кард",
        role: "Не установлена (Бывшая супруга субъекта DC-0001-Ω)",
        department: "Внешний контур / Статус не определён",
        clearance: "УРОВЕНЬ 3 (НАБЛЮДЕНИЕ)",
        status: "В РОЗЫСКЕ",
        species: "Человек (Предположительно)",
        age: "Неизвестно",
        bio: "Связана с Дмитрием Кардом в его переходный период (после побега из лаборатории СССП). Демонстрировала патологическую, маниакальную одержимость субъектом. Сумела выследить Карда даже сквозь первую сеть клонов-обманок.",
        notes: [
            "Была дезинформирована при помощи видоизменённой биологической обманки, что позволило Карду скрыться.",
            "ПРИКАЗ WHITE GROUP: При обнаружении в секторе Фронтира немедленно изолировать. Не подпускать к объекту DC-0001-Ω."
        ]
    },

    // === ПАПКА 3: АНОМАЛЬНЫЕ УГРОЗЫ [CLASSIFIED] ===
    {
        id: "ANOM-000",
        folder: "АНОМАЛЬНЫЕ УГРОЗЫ [CLASSIFIED]",
        name: "Субъект «Сталкер» (Наблюдатель)",
        role: "Внепространственная сущность",
        department: "За гранью континуума",
        clearance: "УРОВЕНЬ Ω (СЕКРЕТНО)",
        status: "ЗАСЕКРЕЧЕНО",
        species: "Внепространственная сущность (Гуманоидная проекция)",
        age: "Неизвестно",
        bio: "Неустановленная сущность в строгом деловом костюме, систематически преследующая Дмитрия Карда. Прямой контакт Карда с данным объектом привёл к мгновенному разрушению научного комплекса Дельты, массовому прорыву аномалий и выбросу Карда в альтернативную реальность (сектор ТСФ).",
        notes: [
            "Обладает способностью подавлять межпространственные и репликационные функции имплантов Карда.",
            "Любые попытки прямого диалога или захвата категорически запрещены протоколом Директориата."
        ]
    },

    // === ПАПКА 4: РАЗВЕДСВОДКИ И МУЛЬТИВЕРС ===
    {
        id: "INTEL-REALITY-A",
        folder: "РАЗВЕДСВОДКИ [МУЛЬТИВЕРС]",
        name: "Сводка: Исходная Реальность (Фронтир)",
        role: "Геополитический реестр сектора",
        department: "Аналитический отдел Delta Corp",
        clearance: "УРОВЕНЬ 4",
        status: "АКТИВЕН",
        species: "Базовый континуум",
        age: "Актуально",
        bio: "Текущая расстановка сил в домашнем секторе. Delta Corp удерживает позиции исключительно на окраинах Фронтира и в Мёртвой Зоне; основную силовую поддержку обеспечивает ЧВК «Вайт Групп».",
        notes: [
            "LUA TECHNOLOGIES: Главная скрытая угроза. Способны полностью уничтожить присутствие Дельты в секторе. Зафиксированы случаи паранойи Карда из-за украденных у Луа данных.",
            "NANOTRASEN vs ФЕДЕРАЦИЯ СИНДИКАТА: Ведут затяжную войну. Конвои НТ регулярно атакуют линии снабжения Дельты.",
            "ПИРАТЫ: Полностью разгромлены коалицией (включая силы Lua Technologies). Дельта сохраняла нейтралитет."
        ]
    },
    {
        id: "INTEL-REALITY-B",
        folder: "РАЗВЕДСВОДКИ [МУЛЬТИВЕРС]",
        name: "Сводка: Мир Выброса (Сектор ТСФ)",
        role: "Отчёт об альтернативном континууме",
        department: "Отдел межпространственных аномалий",
        clearance: "УРОВЕНЬ Ω",
        status: "ЗАСЕКРЕЧЕНО",
        species: "Альтернативный континуум",
        age: "Архив инцидента",
        bio: "Реальность, в которую Дмитрий Кард был выброшен после ЭМИ-вспышки и редспейс-разлома. В данном мире полностью отсутствуют структуры Delta Corp и влияние Директориата.",
        notes: [
            "ТСФ (Транс-Солнечная Федерация): Заняла место развалившейся NanoTrasen. Оперативники ТСФ задерживали и допрашивали Карда после выброса.",
            "СИНДИКАТ И СЕМЬЯ ФЕЙТОН: Синдикат разгромлен силами ТСФ в результате предательства клана Фейтон, отказавшего в помощи союзникам.",
            "СССП: Сохраняет присутствие, аналогичное исходному миру."
        ]
    },

    // === ПАПКА 5: ПЕРЕХВАЧЕННЫЕ ЛОГИ ===
    {
        id: "LOG-KARD-99",
        folder: "ПЕРЕХВАЧЕННЫЕ ЛОГИ",
        name: "Аудио-текстовый дамп: «После выброса»",
        role: "Личная запись субъекта DC-0001-Ω",
        department: "Чёрный ящик / Восстановлено White Group",
        clearance: "УРОВЕНЬ Ω",
        status: "ЗАСЕКРЕЧЕНО",
        species: "Расшифровка нейроинтерфейса",
        age: "После инцидента",
        bio: "«Боль… Боль окутала моё тело, в голове ещё раздавался его голос, мне казалось что всё позади… Боже… Как же я был глуп и чересчур уверен в себе, раз решил говорить с ним лично. Я думал, что я выше всего, выше самих звёзд и мира. Это было… Глупо. Что-то тёплое стекает по голове… Это… Кровь? Как давно я не испытывал страх перед самим собой?»",
        notes: [
            "ПРОДОЛЖЕНИЕ ЗАПИСИ: «Я вышел к какому-то городу… Меня грузили в шаттл люди в бронескафандрах с нашивками TSF. Передо мной сидел военный… Его интересовало, почему я без ID-карты и что повлекло выброс редспейса и ЭМИ-волну.»",
            "ВЫВОД СУБЪЕКТА: «Было легче строить из себя идиота, чем дать им знать, что в мире есть такие сущности, которые могут к чертям разнести всё что угодно.»"
        ]
    }
];

// ============================================================================
// ИНИЦИАЛИЗАЦИЯ И РЕНДЕР ФАЙЛОВОЙ СИСТЕМЫ
// ============================================================================

function initPersonnelDatabase() {
    const container = document.getElementById("db-mount-point");
    if (!container) return;

    container.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = "db-terminal-wrapper";

    // Верхняя панель
    const topBar = document.createElement("div");
    topBar.className = "db-topbar";

    const pathLabel = document.createElement("div");
    pathLabel.className = "db-path";
    pathLabel.textContent = "ROOT://DELTA_CORP/FRONTIER_ARCHIVE/";

    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.className = "db-search";
    searchInput.placeholder = "ПОИСК ПО ИМЕНИ, ID ИЛИ ФРАКЦИИ...";

    topBar.appendChild(pathLabel);
    topBar.appendChild(searchInput);

    // Рабочая область
    const workspace = document.createElement("div");
    workspace.className = "db-workspace";

    const fileListPane = document.createElement("div");
    fileListPane.className = "db-sidebar";
const viewerPane = document.createElement("div");
viewerPane.className = "db-viewer";
const emptyMsg = document.createElement("div");
emptyMsg.className = "db-empty-state";
emptyMsg.textContent = "[ ВЫБЕРИТЕ ЗАПИСЬ ИЗ АРХИВА СЛЕВА ДЛЯ ДЕШИФРОВКИ ]";
viewerPane.appendChild(emptyMsg);
workspace.appendChild(fileListPane);
workspace.appendChild(viewerPane);
wrapper.appendChild(topBar);
wrapper.appendChild(workspace);
container.appendChild(wrapper);
function renderFileList(filterText = "") {
fileListPane.innerHTML = "";
const query = filterText.trim().toLowerCase();
const folders = {};
PERSONNEL_DB.forEach(item => {
const match =
item.name.toLowerCase().includes(query) ||
item.id.toLowerCase().includes(query) ||
item.role.toLowerCase().includes(query) ||
item.folder.toLowerCase().includes(query) ||
item.bio.toLowerCase().includes(query);
if (match) {
if (!folders[item.folder]) {
folders[item.folder] = [];
}
    folders[item.folder].push(item);
}
});
const folderNames = Object.keys(folders);
if (folderNames.length === 0) {
const noRes = document.createElement("div");
noRes.className = "db-no-results";
noRes.textContent = "> СОВПАДЕНИЙ В АРХИВЕ НЕ НАЙДЕНО";
fileListPane.appendChild(noRes);
return;
}
folderNames.forEach(folderName => {
const folderHeader = document.createElement("div");
folderHeader.className = "db-folder-title";
folderHeader.textContent = 📁 ${folderName};
fileListPane.appendChild(folderHeader);
folders[folderName].forEach(item => {
const fileItem = document.createElement("button");
fileItem.type = "button";
fileItem.className = "db-file-item";
if (item.status === "В РОЗЫСКЕ" || item.status === "ЗАСЕКРЕЧЕНО" || item.status === "РЕКОНСТРУКЦИЯ") {
fileItem.classList.add("db-file-wanted");
}
    const idSpan = document.createElement("span");
idSpan.className = "db-file-id";
idSpan.textContent = [${item.id}];
const nameSpan = document.createElement("span");
nameSpan.className = "db-file-name";
nameSpan.textContent =  ${item.name};
fileItem.appendChild(idSpan);
fileItem.appendChild(nameSpan);
fileItem.addEventListener("click", () => {
document.querySelectorAll(".db-file-item").forEach(el => el.classList.remove("active"));
fileItem.classList.add("active");
pathLabel.textContent = ROOT://DELTA_CORP/ARCHIVE/${item.id}.DAT;
renderDossier(item);
});
fileListPane.appendChild(fileItem);
});
});
}
function renderDossier(item) {
viewerPane.innerHTML = "";
const card = document.createElement("div");
card.className = "dossier-card unlocked-reveal";
const header = document.createElement("div");
header.className = "dossier-header";
const title = document.createElement("h3");
title.textContent = АРХИВНАЯ ЗАПИСЬ № ${item.id};
    const badge = document.createElement("span");
badge.className = "dossier-status";
badge.textContent = item.status;
if (item.status === "В РОЗЫСКЕ" || item.status === "ЛИКВИДИРОВАН" || item.status === "ЗАСЕКРЕЧЕНО") {
badge.classList.add("status-danger");
}
header.appendChild(title);
header.appendChild(badge);
card.appendChild(header);
const grid = document.createElement("div");
grid.className = "dossier-grid";
const fields = [
["ОБЪЕКТ / НАИМЕНОВАНИЕ:", item.name],
["КЛАССИФИКАЦИЯ / ДОЛЖНОСТЬ:", item.role],
["ПРИНАДЛЕЖНОСТЬ / СЕКТОР:", item.department],
["БИОТИП / СТРУКТУРА:", item.species],
["ВОЗРАСТ / ДАТИРОВКА:", item.age],
["ГРИФ СЕКРЕТНОСТИ:", item.clearance]
];
fields.forEach(([label, val]) => {
const row = document.createElement("div");
row.className = "dossier-row";
const lblEl = document.createElement("span");
lblEl.className = "dossier-label";
lblEl.textContent = label;
const valEl = document.createElement("span");
valEl.className = "dossier-value";
valEl.textContent = val;
    row.appendChild(lblEl);
row.appendChild(valEl);
grid.appendChild(row);
});
card.appendChild(grid);
const bioTitle = document.createElement("div");
bioTitle.className = "dossier-section-title";
bioTitle.textContent = "// ОСНОВНАЯ СВОДКА И ПРОТОКОЛ:";
card.appendChild(bioTitle);
const bioText = document.createElement("p");
bioText.className = "dossier-bio";
bioText.textContent = item.bio;
card.appendChild(bioText);
if (item.notes && item.notes.length > 0) {
const notesTitle = document.createElement("div");
notesTitle.className = "dossier-section-title";
notesTitle.textContent = "// ПРИЛОЖЕНИЯ И ОТМЕТКИ WHITE GROUP / ЦК:";
card.appendChild(notesTitle);
const ul = document.createElement("ul");
ul.className = "dossier-notes";
item.notes.forEach(note => {
const li = document.createElement("li");
li.textContent = note;
ul.appendChild(li);
});
card.appendChild(ul);
}
viewerPane.appendChild(card);
}
    searchInput.addEventListener("input", (e) => {
renderFileList(e.target.value);
});
renderFileList();
}
// Инициализация сразу при монтировании скрипта
initPersonnelDatabase();
