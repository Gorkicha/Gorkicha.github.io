const DB_URL = "https://site-luna-default-rtdb.europe-west1.firebasedatabase.app";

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

    let secretBuffer = "";
    document.addEventListener("keydown", (e) => {
        if (launched) return;
        if (document.activeElement && document.activeElement.tagName === "INPUT") return;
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

function initRadioChat() {
    const chatEndpoint = DB_URL + "/chat.json";
    const toggleBtn = document.getElementById("chat-toggle");
    const chatBody = document.getElementById("chat-body");
    const chatArrow = document.getElementById("chat-arrow");
    const nickInput = document.getElementById("chat-nick");
    const messagesBox = document.getElementById("chat-messages");
    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");

    const savedNick = localStorage.getItem("luna_chat_nick") || ("Экипаж-" + Math.floor(100 + Math.random() * 899));
    nickInput.value = savedNick;
    nickInput.addEventListener("change", () => {
        const clean = nickInput.value.trim().slice(0, 16) || savedNick;
        nickInput.value = clean;
        localStorage.setItem("luna_chat_nick", clean);
    });

    toggleBtn.addEventListener("click", () => {
        chatBody.classList.toggle("collapsed");
        chatArrow.textContent = chatBody.classList.contains("collapsed") ? "▼" : "▲";
    });

    let lastRenderedKey = "";
    let lastSendTime = 0;

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, m => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[m]));
    }

    async function loadMessages() {
        try {
            const res = await fetch(chatEndpoint + '?orderBy="$key"&limitToLast=35');
            const data = await res.json();

            if (!data) {
                messagesBox.innerHTML = '<div class="chat-sys">Эфир чист. Напишите первым!</div>';
                return;
            }

            const entries = Object.entries(data);
            const newestKey = entries[entries.length - 1][0];
            if (newestKey === lastRenderedKey) return;
            lastRenderedKey = newestKey;

            const isAtBottom = messagesBox.scrollHeight - messagesBox.scrollTop <= messagesBox.clientHeight + 40;

            messagesBox.innerHTML = entries.map(([, msg]) => {
                const date = new Date(msg.ts || Date.now());
                const timeStr = String(date.getHours()).padStart(2, '0') + ":" + String(date.getMinutes()).padStart(2, '0');
                const author = escapeHtml(String(msg.user || "Аноним").slice(0, 16));
                const text = escapeHtml(String(msg.text || "").slice(0, 140));
                return '<div class="chat-msg"><span class="msg-time">[' + timeStr + ']</span><span class="msg-author">' + author + ':</span><span>' + text + '</span></div>';
            }).join("");

            if (isAtBottom) {
                messagesBox.scrollTop = messagesBox.scrollHeight;
            }
        } catch (err) {
            console.warn("Ошибка загрузки эфира:", err);
        }
    }

    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text) return;

        if (Date.now() - lastSendTime < 2000) return;
        lastSendTime = Date.now();

        const user = nickInput.value.trim().slice(0, 16) || savedNick;
        chatInput.value = "";

        try {
            await fetch(chatEndpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user, text, ts: Date.now() })
            });
            loadMessages();
        } catch (err) {
            console.warn("Ошибка отправки:", err);
        }
    });

    loadMessages();
    setInterval(loadMessages, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    initOnlineCounter();
    startCountdown();
    initRadioChat();
});
