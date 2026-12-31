// ============================================================================
// МОДУЛЬ БАЗЫ ДАННЫХ ПЕРСОНАЛА // DELTA CORP (SS14: ЛУНА ФРОНТИР 18+)
// ============================================================================

const PERSONNEL_DB = [
    {
        id: "DC-0419",
        folder: "КОМАНДОВАНИЕ",
        name: "Маркус Вэнс",
        role: "Капитан станции",
        department: "Командование",
        clearance: "УРОВЕНЬ 5 (МАКСИМАЛЬНЫЙ)",
        status: "АКТИВЕН", // АКТИВЕН | В РОЗЫСКЕ | ПРОПАЛ | ЗАСЕКРЕЧЕНО
        species: "Человек",
        age: "42",
        bio: "Ветеран корпоративного флота Delta Corp. Назначен на сектор «Луна Фронтир» для контроля над соблюдением директив ЦК и стабильностью блюспейс-контура.",
        notes: [
            "Имеет полный доступ к оружейной и кодам самоуничтожения.",
            "Рекомендован к награждению за подавление бунта в 4-м секторе."
        ]
    },
    {
        id: "DC-1104",
        folder: "СЛУЖБА БЕЗОПАСНОСТИ",
        name: "Виктория Кроу",
        role: "Глава Службы Безопасности",
        department: "СБ / Охрана",
        clearance: "УРОВЕНЬ 4",
        status: "АКТИВЕН",
        species: "Человек (Кибер-протез левой руки)",
        age: "34",
        bio: "Бывший оперативник группы зачистки. Отличается жёстким следованием Космическому Закону и нулевой терпимостью к агентам Синдиката.",
        notes: [
            "Наблюдается повышенная подозрительность к научному отделу.",
            "Разрешено ношение летального вооружения при коде Синий и выше."
        ]
    },
    {
        id: "DC-8892",
        folder: "ОСОБЫЙ ОТДЕЛ [CLASSIFIED]",
        name: "[ДАННЫЕ УДАЛЕНЫ]",
        role: "Агент / Неизвестно",
        department: "Не установлено",
        clearance: "УРОВЕНЬ Ω (СЕКРЕТНО)",
        status: "В РОЗЫСКЕ",
        species: "Неизвестно",
        age: "??",
        bio: "Субъект зафиксирован камерами в технических тоннелях. Подозревается в несанкционированном подключении к частоте 145.9 МГц и краже дискеты ядерной аутентификации.",
        notes: [
            "ПРИ ОБНАРУЖЕНИИ: Не вступать в прямой контакт, немедленно доложить ЦК.",
            "Возможна маскировка под штатного сотрудника инженерного отдела."
        ]
    }
];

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
    pathLabel.textContent = "ROOT://DELTA_CORP/ARCHIVE/PERSONNEL/";

    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.className = "db-search";
    searchInput.placeholder = "ПОИСК ПО ИМЕНИ, ID ИЛИ ОТДЕЛУ...";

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
    emptyMsg.textContent = "[ ВЫБЕРИТЕ ЛИЧНОЕ ДЕЛО ИЗ СПИСКА СЛЕВА ДЛЯ ПРОСМОТРА ]";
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
        PERSONNEL_DB.forEach(person => {
            const match =
                person.name.toLowerCase().includes(query) ||
                person.id.toLowerCase().includes(query) ||
                person.role.toLowerCase().includes(query) ||
                person.folder.toLowerCase().includes(query);

            if (match) {
                if (!folders[person.folder]) folders[person.folder] = [];
                folders[person.folder].push(person);
            }
        });

        const folderNames = Object.keys(folders);
        if (folderNames.length === 0) {
            const noRes = document.createElement("div");
            noRes.className = "db-no-results";
            noRes.textContent = "> СОВПАДЕНИЙ НЕ НАЙДЕНО";
            fileListPane.appendChild(noRes);
            return;
        }

        folderNames.forEach(folderName => {
            const folderHeader = document.createElement("div");
            folderHeader.className = "db-folder-title";
            folderHeader.textContent = `📁 ${folderName}`;
            fileListPane.appendChild(folderHeader);

            folders[folderName].forEach(person => {
                const fileItem = document.createElement("button");
                fileItem.type = "button";
                fileItem.className = "db-file-item";
                if (person.status === "В РОЗЫСКЕ") {
                    fileItem.classList.add("db-file-wanted");
                }

                const idSpan = document.createElement("span");
                idSpan.className = "db-file-id";
                idSpan.textContent = `[${person.id}]`;

                const nameSpan = document.createElement("span");
                nameSpan.className = "db-file-name";
                nameSpan.textContent = ` ${person.name}`;

                fileItem.appendChild(idSpan);
                fileItem.appendChild(nameSpan);

                fileItem.addEventListener("click", () => {
                    document.querySelectorAll(".db-file-item").forEach(el => el.classList.remove("active"));
                    fileItem.classList.add("active");
                    pathLabel.textContent = `ROOT://DELTA_CORP/PERSONNEL/${person.id}.DAT`;
                    renderDossier(person);
                });

                fileListPane.appendChild(fileItem);
            });
        });
    }

    function renderDossier(person) {
        viewerPane.innerHTML = "";

        const card = document.createElement("div");
        card.className = "dossier-card unlocked-reveal";

        const header = document.createElement("div");
        header.className = "dossier-header";

        const title = document.createElement("h3");
        title.textContent = `ЛИЧНОЕ ДЕЛО № ${person.id}`;

        const badge = document.createElement("span");
        badge.className = "dossier-status";
        badge.textContent = person.status;
        if (person.status === "В РОЗЫСКЕ") badge.classList.add("status-danger");

        header.appendChild(title);
        header.appendChild(badge);
        card.appendChild(header);

        const grid = document.createElement("div");
        grid.className = "dossier-grid";

        const fields = [
            ["ПОЛНОЕ ИМЯ:", person.name],
            ["ДОЛЖНОСТЬ:", person.role],
            ["ПОДРАЗДЕЛЕНИЕ:", person.department],
            ["РАСА / ОСОБЕННОСТИ:", person.species],
            ["ВОЗРАСТ:", person.age],
            ["УРОВЕНЬ ДОПУСКА:", person.clearance]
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
        bioTitle.textContent = "// ХАРАКТЕРИСТИКА И СВОДКА ЦК:";
        card.appendChild(bioTitle);

        const bioText = document.createElement("p");
        bioText.className = "dossier-bio";
        bioText.textContent = person.bio;
        card.appendChild(bioText);

        if (person.notes && person.notes.length > 0) {
            const notesTitle = document.createElement("div");
            notesTitle.className = "dossier-section-title";
            notesTitle.textContent = "// СЛУЖЕБНЫЕ ОТМЕТКИ:";
            card.appendChild(notesTitle);

            const ul = document.createElement("ul");
            ul.className = "dossier-notes";
            person.notes.forEach(note => {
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

// Запуск сразу после монтирования скрипта
initPersonnelDatabase();
