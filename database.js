/* database.js — Интерактивный архив личных дел Delta Corp / White Group.
   Рендер: только DOM API (createElement/textContent), без innerHTML для данных. */
(function () {
  "use strict";

  // ============================================================================
  // ЗАКРЫТЫЙ РЕЕСТР ДЕЛ // DELTA CORP & WHITE GROUP (ИСХОДНАЯ / АЛЬТ. РЕАЛЬНОСТЬ)
  // ============================================================================

  const PERSONNEL_DB = [
    // === ПАПКА 1: ДИРЕКТОРИАТ И КОНСТРУКТИВ ===
    {
      id: "DC-0001-K",
      folder: "ДИРЕКТОРИАТ [BLACKBOX]",
      name: "Дмитрий Кард (Оригинал)",
      role: "Директор Отдела Передовых Разработок",
      department: "Delta Corp / Передовые разработки",
      clearance: "УРОВЕНЬ Ω (АБСОЛЮТНЫЙ)",
      status: "НЕПОДТВЕРЖДЁН",
      species: "Биоконструктив (Мясо / «Разумное мясо»)",
      age: "Неизвестен",
      bio:
        "Синтетически созданный организм СССП на основе засекреченных образцов «разумного мяса», найденного на далёкой планете. Профессор Ортен вырастил и обучил его в полевом научном комплексе как собственного сына. Изучив системы комплекса, Кард взломал гермозатвор камеры, украл ключ-карту Ортена, пустил плазму в вентиляцию и подорвал её (убив Ортена и весь персонал), открыл камеры с мясными тварями, которые сожрали прилегающую колонию, и сбежал на шаттле. Позже устроился на высокий пост в секретной структуре СССП, затем предал их, устроив бойню на крупном шаттле Генштаба и уведя большую часть сотрудников в Delta Corp, для которой также открыл пространственный разлом. Был улучшен множеством имплантов — до 90% тела составляли импланты. После контакта с Внепространственной Сущностью был выброшен через редспейс в мир ТСФ, утратил способность клонирования.",
      notes: [
        "[WHITE GROUP MED-EVAC]: После возвращения в исходную реальность обнаружен в критическом состоянии. Старая оболочка не подлежала восстановлению.",
        "[БИО-РЕКОНСТР.]: Для Карда создано новое тело на основе кожи и мяса некроморфа (подтверждено внутренним протоколом Вайт Групп).",
        "[ЧЕРНАЯ МЕТКА]: По приказу Директориата в кресле Директора ОПР для СМИ и конкурентов сидит управляемый клон-двойник.",
        "[ПСИХОПРОФИЛЬ]: Крайне лицемерен, злопамятен. Способен хладнокровно устранить человека ради выгоды, безопасности или задетого самолюбия. Предельно осторожен с Lua Technologies."
      ]
    },
    {
      id: "DC-0001-CL",
      folder: "ДИРЕКТОРИАТ [BLACKBOX]",
      name: "Дмитрий Кард (Двойник К-4)",
      role: "И.о. Директора Отдела Передовых Разработок (публичный)",
      department: "Delta Corp / Публичный фронт",
      clearance: "УРОВЕНЬ 4 (ФИКТИВНЫЙ)",
      status: "АКТИВЕН",
      species: "Клон-конструктив (по данным реестра)",
      age: "Внешне ~30",
      bio:
        "Официальное лицо, назначенное руководством Delta Corp вскоре после исчезновения оригинала. Ведёт себя в рамках публичного образа Директора ОПР, не обладая реальной автономией и не зная полной истории оригинала.",
      notes: [
        "Не обладает способностями оригинала к клонированию и автономным научным решениям.",
        "Назначен исключительно для сохранения контроля Директориата над активами Delta Corp."
      ]
    },

    // === ПАПКА 2: ИСХОДНИКИ ПРОИСХОЖДЕНИЯ ===
    {
      id: "SSSP-084",
      folder: "ИСХОДНИКИ ПРОИСХОЖДЕНИЯ",
      name: "Профессор Ортен",
      role: "Ведущий научный сотрудник (проект «Совершенный гражданин»)",
      department: "СССП / Полевой комплекс К-12",
      clearance: "УРОВЕНЬ 5 (СЕКРЕТ СССП)",
      status: "ЛИКВИДИРОВАН",
      species: "Человек",
      age: "64 (на момент гибели)",
      bio:
        "Пожилой учёный-одиночка на службе Советов. Фанатик науки, боявшийся смерти и отсутствия наследника. Вырастил Карда из образцов «разумного мяса» в полевом научном комплексе и искренне относился к нему как к сыну. Погиб при взрыве плазмы в вентиляции, устроенном Кардом во время побега.",
      notes: [
        "Инициатор проекта «Совершенный гражданин». Отчёты по проекту частично утрачены в результате саботажа.",
        "Смерть Ортена стала точкой невозврата: Кард уничтожил комплекс и сбежал с образцами."
      ]
    },
    {
      id: "CIV-7712",
      folder: "ИСХОДНИКИ ПРОИСХОЖДЕНИЯ",
      name: "Вия Кард",
      role: "Не установлено (бывшая супруга DC-0001-K)",
      department: "Внешний контур / статус неизвестен",
      clearance: "УРОВЕНЬ 3 (НАБЛЮДЕНИЕ)",
      status: "В РОЗЫСКЕ",
      species: "Человек (предположительно)",
      age: "Неизвестен",
      bio:
        "Бывшая супруга Дмитрия Карда в переходный период (после СССП, до закрепления в Delta Corp). Проявляла маниакальное преследование объекта. Смогла прорваться через первую волну клонов-обманок, но была обманута видоизменённым двойником. Текущее местонахождение неизвестно.",
      notes: [
        "Считалась нейтрализованной после инцидента с клонами-обманками, что оказалось ошибкой.",
        "ПРИМ. WHITE GROUP: При обнаружении в секторе считать потенциально опасным свидетелем и доложить по цепочке DC-0001-CL."
      ]
    },

    // === ПАПКА 3: АНОМАЛЬНЫЕ ОБЪЕКТЫ [CLASSIFIED] ===
    {
      id: "ANOM-000",
      folder: "АНОМАЛЬНЫЕ ОБЪЕКТЫ [CLASSIFIED]",
      name: "Объект «Сталкер» (Наблюдатель)",
      role: "Внепространственная сущность",
      department: "Вне юрисдикции",
      clearance: "УРОВЕНЬ Ω (ИЗОЛЯЦИЯ)",
      status: "НЕУСТАНОВЛЕН",
      species: "Внепространственная сущность (форма неизвестна)",
      age: "Неизвестен",
      bio:
        "Неустановленная сущность в строгом костюме, преследовавшая Дмитрия Карда. Самонадеянная попытка Карда вступить в прямой контакт привела к катастрофе: научный комплекс Дельты был разрушен, множество аномальных объектов сбежали, а сам Кард был выброшен в альтернативную реальность (мир ТСФ) с мощной ЭМИ-волной.",
      notes: [
        "Контакт подтверждённо блокирует способности Карда к клонированию и искажает локальную реальность.",
        "Любая попытка прямого контакта считается угрозой уровня «Стерилизация сектора»."
      ]
    },

    // === ПАПКА 4: РАЗВЕДСВОДКИ И РЕАЛЬНОСТИ ===
    {
      id: "INTEL-REALITY-A",
      folder: "РАЗВЕДСВОДКИ [РЕАЛЬНОСТИ]",
      name: "Исходная реальность (Сектор Фронтир)",
      role: "Текущий театр операций",
      department: "Аналитический отдел Delta Corp",
      clearance: "УРОВЕНЬ 4",
      status: "АКТИВНО",
      species: "Базовый континуум",
      age: "Актуально",
      bio:
        "Базовая реальность операций Delta Corp. Корпорация присутствует ограниченно — на окраинах Фронтира и далее в Мёртвой Зоне; основное влияние принимает Дмитрий Кард (официально — его двойник).",
      notes: [
        "LUA TECHNOLOGIES: Главная внешняя угроза. Способны уничтожить Дельту в секторе. Зафиксирован эпизод паранойи Карда из-за риска раскрытия под прикрытием.",
        "NANOTRASEN vs ФЕДЕРАЦИЯ СИНДИКАТА: Конкурирующие силы. Обе регулярно атакуют линии поставок Delta Corp.",
        "ПИРАТЫ: Полностью разгромлены объединёнными силами сектора (в т.ч. Lua Technologies). Delta Corp участия не принимала."
      ]
    },
    {
      id: "INTEL-REALITY-B",
      folder: "РАЗВЕДСВОДКИ [РЕАЛЬНОСТИ]",
      name: "Альтернативная реальность (Мир выброса / Сектор ТСФ)",
      role: "Среда временного инцидента",
      department: "Отдел межпространственных инцидентов",
      clearance: "УРОВЕНЬ Ω",
      status: "НЕАКТИВНО",
      species: "Альтернативный континуум",
      age: "Эпизод выброса",
      bio:
        "Реальность, в которую Дмитрий Кард был выброшен после редспейс-разлома и ЭМИ-волны. В этом мире полностью отсутствуют Delta Corp и какая-либо власть Карда. Именно здесь его подобрали силы ТСФ.",
      notes: [
        "ТСФ (Транс-Солнечная Федерация): Главная военная и миротворческая сила после развала NanoTrasen. Оперативники ТСФ подобрали и допросили Карда после выброса.",
        "СИНДИКАТ и СЕМЬЯ ФЕЙТОН: Синдикат разгромлен совместными усилиями ТСФ и внутреннего предательства семьи Фейтон.",
        "СССП: Присутствует, аналогична исходной реальности."
      ]
    },

    // === ПАПКА 5: ЖУРНАЛЫ СОБЫТИЙ ===
    {
      id: "LOG-KARD-99",
      folder: "ЖУРНАЛЫ СОБЫТИЙ",
      name: "Аудио-запись: После выброса",
      role: "Личный лог объекта DC-0001-K",
      department: "Внутренний архив / Восстановлено White Group",
      clearance: "УРОВЕНЬ Ω",
      status: "ЗАШИФРОВАНО (РАСШИФРОВАНО)",
      species: "Цифровой артефакт",
      age: "Эпизод выброса",
      bio:
        "«Я очнулся во тьме, в голове шум, из головы течёт что-то тёплое. Добрался до огней города и упал без сил. Очнулся уже на койке: врачи, бинты, бронескафандры с нашивкой TSF. На допросе у офицера ТСФ строил из себя контуженного идиота без ID-карты и памяти — чтобы не раскрыть существование сущностей, способных стирать целые комплексы.»",
      notes: [
        "ПРИМЕЧАНИЕ ВГ: Объект обнаружен силами ТСФ в критическом состоянии после ЭМИ-события. Оригинальная карта доступа и часть имплантов утрачены.",
        "ВЫВОД: Кард намеренно скрыл происхождение и природу разлома, чтобы не создать угрозу уровню «Стерилизация сектора»."
      ]
    }
  ];

  function initPersonnelDatabase() {
    const container = document.getElementById("db-mount-point");
    if (!container) return;

    // Очистка mount-point безопасным способом
    while (container.firstChild) container.removeChild(container.firstChild);

    const wrapper = document.createElement("div");
    wrapper.className = "db-terminal-wrapper";

    const topBar = document.createElement("div");
    topBar.className = "db-topbar";

    const pathLabel = document.createElement("div");
    pathLabel.className = "db-path";
    pathLabel.textContent = "ROOT://DELTA_CORP/FRONTIER_ARCHIVE/";

    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.className = "db-search";
    searchInput.placeholder = "Поиск по имени, ID или метке...";
    searchInput.setAttribute("aria-label", "Поиск по архиву");

    topBar.appendChild(pathLabel);
    topBar.appendChild(searchInput);

    const workspace = document.createElement("div");
    workspace.className = "db-workspace";

    const fileListPane = document.createElement("div");
    fileListPane.className = "db-sidebar";

    const viewerPane = document.createElement("div");
    viewerPane.className = "db-viewer";

    const emptyMsg = document.createElement("div");
    emptyMsg.className = "db-empty-state";
    emptyMsg.textContent = "[ ВЫБЕРИТЕ ЗАПИСЬ ИЗ ЛЕВОГО СПИСКА ДЛЯ ДЕШИФРОВКИ ]";
    viewerPane.appendChild(emptyMsg);

    workspace.appendChild(fileListPane);
    workspace.appendChild(viewerPane);
    wrapper.appendChild(topBar);
    wrapper.appendChild(workspace);
    container.appendChild(wrapper);

    function isDangerStatus(status) {
      return (
        status === "В РОЗЫСКЕ" ||
        status === "ЛИКВИДИРОВАН" ||
        status === "НЕУСТАНОВЛЕН" ||
        status === "НЕПОДТВЕРЖДЁН"
      );
    }

    function renderFileList(filterText) {
      while (fileListPane.firstChild) fileListPane.removeChild(fileListPane.firstChild);

      const query = (filterText || "").trim().toLowerCase();
      const folders = Object.create(null);

      PERSONNEL_DB.forEach((item) => {
        const haystack = [
          item.name,
          item.id,
          item.role,
          item.folder,
          item.bio,
          item.department,
          item.status
        ]
          .join(" ")
          .toLowerCase();

        if (!query || haystack.indexOf(query) !== -1) {
          if (!folders[item.folder]) folders[item.folder] = [];
          folders[item.folder].push(item);
        }
      });

      const folderNames = Object.keys(folders);
      if (folderNames.length === 0) {
        const noRes = document.createElement("div");
        noRes.className = "db-no-results";
        noRes.textContent = "> СОВПАДЕНИЙ В РЕЕСТРЕ НЕ НАЙДЕНО";
        fileListPane.appendChild(noRes);
        return;
      }

      folderNames.forEach((folderName) => {
        const folderHeader = document.createElement("div");
        folderHeader.className = "db-folder-title";
        folderHeader.textContent = "[DIR] " + folderName;
        fileListPane.appendChild(folderHeader);

        folders[folderName].forEach((item) => {
          const fileItem = document.createElement("button");
          fileItem.type = "button";
          fileItem.className = "db-file-item";
          if (isDangerStatus(item.status)) {
            fileItem.classList.add("db-file-wanted");
          }

          const idSpan = document.createElement("span");
          idSpan.className = "db-file-id";
          idSpan.textContent = "[" + item.id + "]";

          const nameSpan = document.createElement("span");
          nameSpan.className = "db-file-name";
          nameSpan.textContent = " " + item.name;

          fileItem.appendChild(idSpan);
          fileItem.appendChild(nameSpan);

          fileItem.addEventListener("click", () => {
            const all = fileListPane.querySelectorAll(".db-file-item");
            for (let i = 0; i < all.length; i++) all[i].classList.remove("active");
            fileItem.classList.add("active");
            pathLabel.textContent = "ROOT://DELTA_CORP/ARCHIVE/" + item.id + ".DAT";
            renderDossier(item);
          });

          fileListPane.appendChild(fileItem);
        });
      });
    }

    function renderDossier(item) {
      while (viewerPane.firstChild) viewerPane.removeChild(viewerPane.firstChild);

      const card = document.createElement("div");
      card.className = "dossier-card unlocked-reveal";

      const header = document.createElement("div");
      header.className = "dossier-header";

      const title = document.createElement("h3");
      title.textContent = "ЛИЧНОЕ ДЕЛО // " + item.id;

      const badge = document.createElement("span");
      badge.className = "dossier-status";
      badge.textContent = item.status;
      if (isDangerStatus(item.status)) {
        badge.classList.add("status-danger");
      }

      header.appendChild(title);
      header.appendChild(badge);
      card.appendChild(header);

      const grid = document.createElement("div");
      grid.className = "dossier-grid";

      const fields = [
        ["ИМЯ / ОБОЗНАЧЕНИЕ:", item.name],
        ["ДОЛЖНОСТЬ / РОЛЬ:", item.role],
        ["ПОДРАЗДЕЛЕНИЕ / СРЕДА:", item.department],
        ["ВИД / ПРОИСХОЖДЕНИЕ:", item.species],
        ["ВОЗРАСТ / СТАТУС ВО ВРЕМЕНИ:", item.age],
        ["ДОПУСК:", item.clearance]
      ];

      for (let i = 0; i < fields.length; i++) {
        const row = document.createElement("div");
        row.className = "dossier-row";

        const lblEl = document.createElement("span");
        lblEl.className = "dossier-label";
        lblEl.textContent = fields[i][0];

        const valEl = document.createElement("span");
        valEl.className = "dossier-value";
        valEl.textContent = String(fields[i][1]);

        row.appendChild(lblEl);
        row.appendChild(valEl);
        grid.appendChild(row);
      }

      card.appendChild(grid);

      const bioTitle = document.createElement("div");
      bioTitle.className = "dossier-section-title";
      bioTitle.textContent = "// СВОДКА БИОГРАФИИ И ХРОНОЛОГИИ:";
      card.appendChild(bioTitle);

      const bioText = document.createElement("p");
      bioText.className = "dossier-bio";
      bioText.textContent = item.bio;
      card.appendChild(bioText);

      if (item.notes && item.notes.length > 0) {
        const notesTitle = document.createElement("div");
        notesTitle.className = "dossier-section-title";
        notesTitle.textContent = "// ПРИМЕЧАНИЯ И МЕТКИ WHITE GROUP / ЦК:";
        card.appendChild(notesTitle);

        const ul = document.createElement("ul");
        ul.className = "dossier-notes";
        for (let j = 0; j < item.notes.length; j++) {
          const li = document.createElement("li");
          li.textContent = item.notes[j];
          ul.appendChild(li);
        }
        card.appendChild(ul);
      }

      viewerPane.appendChild(card);
    }

    searchInput.addEventListener("input", function (e) {
      renderFileList(e.target.value);
    });

    renderFileList("");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPersonnelDatabase);
  } else {
    initPersonnelDatabase();
  }
})();
