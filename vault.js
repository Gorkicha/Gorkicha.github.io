// === УТИЛИТА ДЛЯ ГЕНЕРАЦИИ vault.js (запускать локально в консоли браузера) ===
(async function generateVault() {
    const PASSWORD = "184645954";
    
    // Сюда вписываешь актуальную разметку и список файлов, которые нужно скрыть от посторонних
    const secretData = {
        scripts: ["puzzles.js", "main.js"], // Можешь добавлять сюда любые новые файлы!
        html: `
            <div class="online-badge">
                ТЕРМИНАЛОВ В СЕТИ: <strong id="online-count">1</strong>
            </div>
            <div id="boot-screen"></div>
            <div id="main-screen" style="display: none;">
                <div class="terminal-header">
                    SS14 // ЛУНА ФРОНТИР 18+ // ДИРЕКТИВА ИВЕНТ-ОТДЕЛА
                </div>
                <div id="countdown-section">
                    <div class="countdown-label">[ ДО СНЯТИЯ БЛОКИРОВКИ СЕКТОРА ОСТАЛОСЬ ]</div>
                    <div id="timer">
                        <span id="hours">00</span> ЧАСОВ : 
                        <span id="minutes">00</span> МИНУТ : 
                        <span id="seconds">00</span> СЕКУНД
                    </div>
                    <div class="divider">==================================================</div>
                    <div class="access-denied">[ ACCESS DENIED // AES-256 ENCRYPTED ]</div>
                    <p>Содержимое директивы Ивент-отдела заблокировано протоколом безопасности.</p>
                    <p>Система дешифровки активируется ровно в <strong>00:00</strong> по вашему местному времени.</p>
                </div>
                <div id="content-section" style="display: none;"></div>
                <div class="terminal-footer">Delta Corp</div>
            </div>
            <div id="radio-chat" class="collapsed">
                <div id="chat-header">
                    <span>📡 КАНАЛ 145.9 // ЧАТ ЭКИПАЖА</span>
                    <span id="chat-toggle">▲</span>
                </div>
                <div id="chat-body">
                    <div id="chat-messages">
                        <div class="sys-msg">Подключение к частоте 145.9 МГц...</div>
                    </div>
                    <div id="chat-controls">
                        <input type="text" id="chat-nick" placeholder="ПОЗЫВНОЙ:" maxlength="20">
                        <div class="chat-input-row">
                            <input type="text" id="chat-input" placeholder="Сообщение..." maxlength="200">
                            <button id="chat-send">></button>
                        </div>
                    </div>
                </div>
            </div>
        `
    };

    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
        "raw", enc.encode(PASSWORD), { name: "PBKDF2" }, false, ["deriveKey"]
    );
    const key = await crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: enc.encode("DELTA_CORP_LUNA_SALT_2027"),
            iterations: 100000,
            hash: "SHA-256"
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt"]
    );

    const iv = Uint8Array.from(atob("9xK2mP7vL4qR1wZ8"), c => c.charCodeAt(0));
    const encrypted = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv: iv },
        key,
        enc.encode(JSON.stringify(secretData))
    );

    const b64 = btoa(String.fromCharCode(...new Uint8Array(encrypted)));
    console.log('Скопируй эту строку целиком в файл vault.js:\n\nwindow.__DC_VAULT__ = "' + b64 + '";');
})();
