(async function buildVault() {
    const PASSWORD = "184645954";
    
    const secretData = {
        scripts: ["database.js"],
        html: `
            <div id="main-screen" style="display: block;">
                <div class="terminal-header">
                    SS14 // ЛУНА ФРОНТИР 18+ // АРХИВ ЛИЧНЫХ ДЕЛ ЦК
                </div>
                <div id="db-mount-point"></div>
                <div class="terminal-footer">Delta Corp // Уровень допуска подтверждён</div>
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
    console.log('window.__DC_VAULT__ = "' + b64 + '";');
})();
