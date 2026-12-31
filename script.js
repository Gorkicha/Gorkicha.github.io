// --- 1. РЕАЛИСТИЧНЫЙ ASCII-ГЛАЗ, СЛЕДЯЩИЙ ЗА КУРСОРОМ ---
function init3DEye() {
    const container = document.getElementById('eye-canvas-container');
    container.innerHTML = '';
    const canvas = document.createElement('canvas');
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let width, height;
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    const ramp = " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

    let targetX = 0, targetY = 0;
    let lookX = 0, lookY = 0;

    window.addEventListener('mousemove', (e) => {
        targetX = ((e.clientX / width) - 0.5) * 2;
        targetY = ((e.clientY / height) - 0.5) * 2;
    });

    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            targetX = ((e.touches[0].clientX / width) - 0.5) * 2;
            targetY = ((e.touches[0].clientY / height) - 0.5) * 2;
        }
    });

    let time = 0;

    function render() {
        ctx.clearRect(0, 0, width, height);
        time += 0.03;

        const microX = Math.sin(time * 0.7) * 0.04;
        const microY = Math.cos(time * 0.5) * 0.03;
        lookX += ((targetX * 0.42 + microX) - lookX) * 0.08;
        lookY += ((targetY * 0.28 + microY) - lookY) * 0.08;

        const blinkCycle = time % 16;
        let blinkAmount = 0;
        if (blinkCycle > 15.3) {
            blinkAmount = Math.sin(((blinkCycle - 15.3) / 0.7) * Math.PI);
        }

        const cellW = 7.5;
        const cellH = 12.5;
        const cols = 96;
        const rows = 44;

        const totalW = cols * cellW;
        const totalH = rows * cellH;
        const startX = (width - totalW) / 2;
        const startY = (height * 0.29) - (totalH / 2);

        ctx.font = `bold 12px "Share Tech Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let r = 0; r < rows; r++) {
            const ny = (r / (rows - 1)) * 2 - 1;

            for (let c = 0; c < cols; c++) {
                const nx = (c / (cols - 1)) * 2 - 1;
                const skewY = ny - nx * 0.06;
                const absX = Math.abs(nx);

                if (absX > 0.96) continue;

                const openFactor = Math.max(0.02, 1 - blinkAmount * 0.96);
                const lidShiftY = lookY * 0.18;

                const upperLidY = (-Math.pow(1 - Math.pow(absX / 0.94, 1.65), 0.75) * 0.56 * openFactor) + lidShiftY * 0.6;
                const lowerLidY = (Math.pow(1 - Math.pow(absX / 0.94, 1.85), 0.85) * 0.48 * openFactor) + lidShiftY * 0.4;
                const creaseY = upperLidY - 0.16 * (1 - absX * 0.5);

                let brightness = 0;
                let isHighlight = false;

                if (skewY > upperLidY && skewY < lowerLidY) {
                    const sphereDist = Math.sqrt(nx * nx * 0.85 + skewY * skewY * 1.4);
                    let scleraLight = Math.max(0.15, 0.88 - sphereDist * 0.65);

                    const distFromUpperLid = skewY - upperLidY;
                    if (distFromUpperLid < 0.16) {
                        scleraLight *= (0.35 + (distFromUpperLid / 0.16) * 0.65);
                    }

                    const dx = (nx - lookX) * 1.45;
                    const dy = (skewY - lookY) * 1.15;
                    const distIris = Math.sqrt(dx * dx + dy * dy);
                    const angleIris = Math.atan2(dy, dx);

                    const irisRadius = 0.44;
                    const pupilRadius = 0.18;

                    if (distIris < irisRadius) {
                        if (distIris < pupilRadius) {
                            brightness = 0.06;
                        } else {
                            const rays = Math.sin(angleIris * 28) * 0.14 + Math.cos(angleIris * 13 + distIris * 10) * 0.10;
                            const limbus = Math.pow(distIris / irisRadius, 3) * 0.35;
                            brightness = Math.max(0.18, (0.58 + rays - limbus) * scleraLight * 1.25);
                        }

                        const glint1 = Math.hypot(dx + 0.13, dy + 0.14);
                        const glint2 = Math.hypot(dx - 0.16, dy - 0.12);
                        if (glint1 < 0.075) {
                            brightness = 1.0;
                            isHighlight = true;
                        } else if (glint2 < 0.04) {
                            brightness = 0.85;
                            isHighlight = true;
                        }
                    } else {
                        brightness = scleraLight;
                    }
                } else {
                    const distToUpper = Math.abs(skewY - upperLidY);
                    const distToLower = Math.abs(skewY - lowerLidY);
                    const distToCrease = Math.abs(skewY - creaseY);

                    if (skewY <= upperLidY && distToUpper < 0.07) {
                        brightness = 0.85 * (1 - absX * 0.4);
                    } else if (skewY < upperLidY && distToCrease < 0.06) {
                        brightness = 0.22;
                    } else if (skewY < creaseY && distToCrease < 0.18) {
                        brightness = (0.55 - distToCrease * 2.2) * (1 - absX * 0.6);
                    } else if (skewY >= lowerLidY && distToLower < 0.22) {
                        brightness = (0.68 - distToLower * 2.8) * (1 - absX * 0.5);
                    }
                }

                if (brightness <= 0.05) continue;

                const charIdx = Math.min(ramp.length - 1, Math.floor(brightness * (ramp.length - 1)));
                const ch = ramp[charIdx];
                if (ch === ' ') continue;

                const px = startX + c * cellW;
                const py = startY + r * cellH;

                if (isHighlight) {
                    ctx.fillStyle = `rgba(225, 255, 235, 1)`;
                } else {
                    const alpha = Math.min(1, 0.25 + brightness * 0.85);
                    ctx.fillStyle = `rgba(51, 255, 102, ${alpha})`;
                }

                ctx.fillText(ch, px, py);
            }
        }

        requestAnimationFrame(render);
    }

    render();
}

// --- 2. КОНСОЛЬНАЯ ЗАГРУЗКА ---
const bootLines = [
    "BIOS DATE 12/31/2026 23:59:59 VER 14.8.8",
    "CPU: DELTA-CORP QUANTUM CORE @ 4.20 THz",
    "CHECKING MEMORY... 65536 MB OK",
    "CALIBRATING BIOMETRIC OPTIC SENSOR... [OK]",
    "CONNECTING TO SECTOR: LUNA FRONTIER [18+]...",
    "ENCRYPTED EVENT DIRECTIVE DETECTED...",
    "WARNING: VHS SIGNAL INTERFERENCE DETECTED",
    "SYNCHRONIZING LOCAL TIME CLOCK..."
];

const output = document.getElementById('console-output');
const bootScreen = document.getElementById('boot-screen');
const mainScreen = document.getElementById('main-screen');
const eyeContainer = document.getElementById('eye-canvas-container');

let lineIndex = 0;

function typeNextLine() {
    if (lineIndex < bootLines.length) {
        const p = document.createElement('div');
        p.textContent = "> " + bootLines[lineIndex];
        output.appendChild(p);
        lineIndex++;
        setTimeout(typeNextLine, 350 + Math.random() * 220);
    } else {
        setTimeout(() => {
            bootScreen.classList.add('fade-out');
            eyeContainer.classList.add('visible');

            setTimeout(() => {
                mainScreen.classList.add('visible');
            }, 800);
        }, 600);
    }
}

// --- 3. ОБРАТНЫЙ ОТСЧЕТ ДО 00:00 ПО МЕСТНОМУ ВРЕМЕНИ И РАСШИФРОВКА ---
function decryptPayload(targetTimestamp) {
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
const fullStr = String.fromCharCode(...encodedData);
const [title, body, sign] = fullStr.split("|");
return `

${title}
${body}
${sign}

`;
}
function startCountdown() {
const targetLocalMidnight = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
const timerWrapper = document.getElementById("countdown-wrapper");
const payloadContainer = document.getElementById("payload-container");
let unlocked = false;
function updateTimer() {
const now = Date.now();
const diff = targetLocalMidnight - now;
if (diff <= 0) {
    if (!unlocked) {
unlocked = true;
timerWrapper.innerHTML = '[ ДИРЕКТИВА РАСШИФРОВАНА // С НОВЫМ 2027 ГОДОМ! ]';
payloadContainer.innerHTML = decryptPayload(targetLocalMidnight);
}
return;
}
const totalHours = Math.floor(diff / (1000 * 60 * 60));
const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
const s = Math.floor((diff % (1000 * 60)) / 1000);
document.getElementById("hours").textContent = String(totalHours).padStart(2, "0");
document.getElementById("minutes").textContent = String(m).padStart(2, "0");
document.getElementById("seconds").textContent = String(s).padStart(2, "0");
}
updateTimer();
setInterval(updateTimer, 1000);
}
document.addEventListener('DOMContentLoaded', () => {
init3DEye();
startCountdown();
setTimeout(typeNextLine, 300);
});
