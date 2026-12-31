const DB_URL = "https://firebasedatabase.app";

function initOnlineCounter() {
    const countEl = document.getElementById('online-count');
    const sessionId = "user_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now();
    const userEndpoint = DB_URL + "/online/" + sessionId + ".json";
    const allEndpoint = DB_URL + "/online.json";

    async function syncPresence() {
        try {
            const now = Date.now();
            await fetch(userEndpoint, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(now)
            });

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
                    fetch(DB_URL + "/online/" + id + ".json", { method: "DELETE" }).catch(() => {});
                }
            }

            countEl.textContent = Math.max(1, activeCount);
        } catch (err) {
            console.warn("Ошибка синхронизации телеметрии:", err);
        }
    }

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
    let timerInterval = null;

    function triggerUnlock() {
        if (launched) return;
        launched = true;
        if (timerInterval) clearInterval(timerInterval);
        timerWrapper.innerHTML =
            '<div class="timer-finished">[ 00:00 // АКТИВИРОВАН ПРОТОКОЛ ДЕШИФРОВКИ ]</div>';
        launchRandomMinigame(targetLocalMidnight);
    }

    // Скрытый код пропуска таймера без интерфейса: 19365
    let secretBuffer = "";
    document.addEventListener("keydown", (e) => {
        if (launched) return;
        secretBuffer = (secretBuffer + e.key).slice(-5);
        if (secretBuffer === "19365") {
            triggerUnlock();
        }
    });

    function updateTimer() {
        const diff = targetLocalMidnight - Date.now();
        if (diff <= 0) {
            triggerUnlock();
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
    timerInterval = setInterval(updateTimer, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
    initOnlineCounter();
    startCountdown();
});
