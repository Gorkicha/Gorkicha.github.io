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

    // Палитра ASCII-символов от полной темноты до максимальной яркости
    const ramp = " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

    // Координаты взгляда (плавно следуют за курсором)
    let targetX = 0, targetY = 0;
    let lookX = 0, lookY = 0;

    window.addEventListener('mousemove', (e) => {
        // Нормализуем положение мыши от -1 до 1
        targetX = ((e.clientX / width) - 0.5) * 2;
        targetY = ((e.clientY / height) - 0.5) * 2;
    });

    // Поддержка сенсорных экранов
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

        // Плавная инерция движения зрачка за курсором + легкое живое микродвижение
        const microX = Math.sin(time * 0.7) * 0.04;
        const microY = Math.cos(time * 0.5) * 0.03;
        lookX += ((targetX * 0.42 + microX) - lookX) * 0.08;
        lookY += ((targetY * 0.28 + microY) - lookY) * 0.08;

        // Периодическое естественное моргание (раз в ~5 секунд)
        const blinkCycle = time % 16;
        let blinkAmount = 0;
        if (blinkCycle > 15.3) {
            blinkAmount = Math.sin(((blinkCycle - 15.3) / 0.7) * Math.PI);
        }

        // Параметры сетки символов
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
            // Нормализованные координаты клетки [-1 .. 1]
            const ny = (r / (rows - 1)) * 2 - 1;

            for (let c = 0; c < cols; c++) {
                const nx = (c / (cols - 1)) * 2 - 1;

                // Слегка наклоняем разрез глаз для реалистичной анатомии
                const skewY = ny - nx * 0.06;
                const absX = Math.abs(nx);

                if (absX > 0.96) continue;

                // Форма разреза век (миндалевидная с учетом моргания и взгляда вверх/вниз)
                const openFactor = Math.max(0.02, 1 - blinkAmount * 0.96);
                const lidShiftY = lookY * 0.18;

                // Верхнее и нижнее веко
                const upperLidY = (-Math.pow(1 - Math.pow(absX / 0.94, 1.65), 0.75) * 0.56 * openFactor) + lidShiftY * 0.6;
                const lowerLidY = (Math.pow(1 - Math.pow(absX / 0.94, 1.85), 0.85) * 0.48 * openFactor) + lidShiftY * 0.4;

                // Складка верхнего века (надбровная дуга)
                const creaseY = upperLidY - 0.16 * (1 - absX * 0.5);

                let brightness = 0;
                let isHighlight = false;

                // 1. ВНУТРИ РАЗРЕЗА ГЛАЗА (Глазное яблоко, радужка, зрачок)
                if (skewY > upperLidY && skewY < lowerLidY) {
                    // Сферический объем глазного яблока (затемнение к краям)
                    const sphereDist = Math.sqrt(nx * nx * 0.85 + skewY * skewY * 1.4);
                    let scleraLight = Math.max(0.15, 0.88 - sphereDist * 0.65);

                    // Тень от верхнего века на белок и радужку
                    const distFromUpperLid = skewY - upperLidY;
                    if (distFromUpperLid < 0.16) {
                        scleraLight *= (0.35 + (distFromUpperLid / 0.16) * 0.65);
                    }

                    // Координаты относительно центра смещенного взгляда (зрачка)
                    const dx = (nx - lookX) * 1.45; // Компенсируем пропорции сетки
                    const dy = (skewY - lookY) * 1.15;
                    const distIris = Math.sqrt(dx * dx + dy * dy);
                    const angleIris = Math.atan2(dy, dx);

                    const irisRadius = 0.44;
                    const pupilRadius = 0.18;

                    if (distIris < irisRadius) {
                        if (distIris < pupilRadius) {
                            // Глубокий черный зрачок
                            brightness = 0.06;
                        } else {
                            // Детализированная радужка с радиальными волокнами
                            const rays = Math.sin(angleIris * 28) * 0.14 + Math.cos(angleIris * 13 + distIris * 10) * 0.10;
                            // Темный внешний ободок радужки (лимб)
                            const limbus = Math.pow(distIris / irisRadius, 3) * 0.35;
                            brightness = Math.max(0.18, (0.58 + rays - limbus) * scleraLight * 1.25);
                        }

                        // Яркий студийный блик на границе зрачка и радужки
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
                        // Белок глаза (склера) с легкой текстурой
                        brightness = scleraLight;
                    }
                }
                // 2. КОЖА ВЕК И РЕЛЬЕФ ВОКРУГ ГЛАЗА
                else {
                    const distToUpper = Math.abs(skewY - upperLidY);
                    const distToLower = Math.abs(skewY - lowerLidY);
                    const distToCrease = Math.abs(skewY - creaseY);

                    // Толщина ресничного края верхнего века (яркая окантовка)
                    if (skewY <= upperLidY && distToUpper < 0.07) {
                        brightness = 0.85 * (1 - absX * 0.4);
                    }
                    // Складка верхнего века (глубокая тень + световой валик над ней)
                    else if (skewY < upperLidY && distToCrease < 0.06) {
                        brightness = 0.22;
                    }
                    else if (skewY < creaseY && distToCrease < 0.18) {
                        brightness = (0.55 - distToCrease * 2.2) * (1 - absX * 0.6);
                    }
                    // Нижнее веко (световой блик на краешке и плавное затухание вниз)
                    else if (skewY >= lowerLidY && distToLower < 0.22) {
                        brightness = (0.68 - distToLower * 2.8) * (1 - absX * 0.5);
                    }
                }

                // Отсекаем совсем пустые клетки
                if (brightness <= 0.05) continue;

                // Выбираем символ из палитры по яркости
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

const bootLines = [
    "BIOS DATE 12/31/2564 14:22:09 VER 14.8.8",
    "CPU: DELTA-CORP QUANTUM CORE @ 4.20 THz",
    "CHECKING MEMORY... 65536 MB OK",
    "CALIBRATING BIOMETRIC OPTIC SENSOR... [OK]",
    "CONNECTING TO SECTOR: LUNA FRONTIER [18+]...",
    "DECRYPTING TRANSMISSION PACKET...",
    "WARNING: VHS SIGNAL INTERFERENCE DETECTED",
    "LOADING MESSAGE..."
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

document.addEventListener('DOMContentLoaded', () => {
    init3DEye();
    setTimeout(typeNextLine, 300);
});
