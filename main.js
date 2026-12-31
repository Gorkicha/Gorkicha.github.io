const DB_URL = "https://site-luna-default-rtdb.europe-west1.firebasedatabase.app";

function initOnlineCounter() {
    const countEl = document.getElementById('online-count');
    // Уникальный ID текущей вкладки игрока
    const sessionId = "user_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now();
    const userEndpoint = DB_URL + "/online/" + sessionId + ".json";
    const allEndpoint = DB_URL + "/online.json";

    async function syncPresence() {
        try {
            const now = Date.now();
            // 1. Отмечаем, что текущий игрок онлайн прямо сейчас
            await fetch(userEndpoint, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(now)
            });

            // 2. Получаем всех активных игроков из Firebase
            const res = await fetch(allEndpoint);
            const data = await res.json();

            if (!data) {
                countEl.textContent = "1";
                return;
            }

            let activeCount = 0;
            for (const [id, lastSeen] of Object.entries(data)) {
                if (now - lastSeen < 25000) {
                    activeCount++;
                } else {
                    // Подчищаем старые зависшие сессии
                    fetch(DB_URL + "/online/" + id + ".json", { method: "DELETE" }).catch(() => {});
                }
            }

            countEl.textContent = Math.max(1, activeCount);
        } catch (err) {
            console.warn("Ошибка синхронизации телеметрии:", err);
        }
    }

    // Удаляем игрока сразу при закрытии страницы
    window.addEventListener("beforeunload", () => {
        fetch(userEndpoint, { method: "DELETE", keepalive: true }).catch(() => {});
    });

    syncPresence();
    setInterval(syncPresence, 10000);
}

function startCountdown() {
    // 00:00 1 января 2027 по местному времени каждого игрока
    const targetLocalMidnight = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
    const timerWrapper = document.getElementById("countdown-wrapper");
    let launched = false;

    function updateTimer() {
        const diff = targetLocalMidnight - Date.now();
        if (diff <= 0) {
            if (!launched) {
                launched = true;
                timerWrapper.innerHTML =
                    '<div class="timer-finished">[ 00:00 // АКТИВИРОВАН ПРОТОКОЛ ДЕШИФРОВКИ ]</div>';
                launchRandomMinigame(targetLocalMidnight);
            }
            return;
        }
        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        document.getElementById("hours").textContent = String(h).padStart(2, "0");
        document.getElementById("minutes").textContent = String(m).padStart(2, "0");
        document.getElementById("seconds").textContent = String(s).padStart(2, "0");
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
    initOnlineCounter();
    startCountdown();
});
