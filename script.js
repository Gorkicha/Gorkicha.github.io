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

    // Вспомогательная функция для 3D-проекции точки
    function project(x, y, z, cosY, sinY, cosX, sinX, cx, cy, scaleBase) {
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;

        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        const fov = 8.0;
        const perspective = fov / (fov - z2);

        return {
            sx: cx + x1 * scaleBase * perspective,
            sy: cy + y2 * scaleBase * perspective,
            sz: z2,
            scale: perspective
        };
    }

    // Генерируем гладкие точки контура глаза (верхняя и нижняя дуги)
    const eyeCurves = [];
    const segments = 90; // Высокая плотность точек для полной гладкости

    // Верхнее и нижнее веко (заостренный миндалевидный контур)
    const upperLid = [];
    const lowerLid = [];
    for (let i = 0; i <= segments; i++) {
        const t = (i / segments) * 2 - 1; // от -1 до 1
        const x = t * 2.4;
        // Плавная остроконечная дуга
        const arch = Math.pow(1 - Math.abs(t), 0.72) * 1.15;
        upperLid.push({ x, y: -arch });
        lowerLid.push({ x, y: arch });
    }
    eyeCurves.push({ points: upperLid, width: 3.5, glow: true });
    eyeCurves.push({ points: lowerLid, width: 3.5, glow: true });

    // Внутренний тонкий контур для объема
    const innerUpper = upperLid.map(p => ({ x: p.x * 0.88, y: p.y * 0.82 }));
    const innerLower = lowerLid.map(p => ({ x: p.x * 0.88, y: p.y * 0.82 }));
    eyeCurves.push({ points: innerUpper, width: 1.2, glow: false });
    eyeCurves.push({ points: innerLower, width: 1.2, glow: false });

    // Центральная вертикальная ось (проходит сквозь весь символ сверху вниз)
    const centerAxis = [
        { x: 0, y: -1.85 },
        { x: 0, y: 1.85 }
    ];
    eyeCurves.push({ points: centerAxis, width: 3.8, glow: true });

    // Веретенообразный вертикальный зрачок в центре
    const pupilLeft = [];
    const pupilRight = [];
    for (let i = 0; i <= 40; i++) {
        const t = (i / 40) * 2 - 1;
        const y = t * 0.85;
        const w = Math.cos(t * (Math.PI / 2)) * 0.24;
        pupilLeft.push({ x: -w, y });
        pupilRight.push({ x: w, y });
    }
    eyeCurves.push({ points: pupilLeft, width: 3.0, glow: true });
    eyeCurves.push({ points: pupilRight, width: 3.0, glow: true });

    // Мелкие характерные штрихи внутри (как на референсе)
    eyeCurves.push({ points: [{ x: -0.95, y: -0.25 }, { x: -0.95, y: 0.05 }], width: 2.5, glow: false });
    eyeCurves.push({ points: [{ x: 0.85, y: 0.05 }, { x: 1.05, y: 0.05 }, { x: 1.05, y: 0.25 }], width: 2.5, glow: false });

    let angleY = 0;

    function render() {
        ctx.clearRect(0, 0, width, height);

        // Медленное, плавное и гипнотическое вращение
        angleY += 0.0055;
        const angleX = Math.sin(angleY * 0.6) * 0.16;

        const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
        const cosX = Math.cos(angleX), sinX = Math.sin(angleX);

        const cx = width / 2;
        const cy = height / 2;
        const scaleBase = Math.min(width, height) * 0.16;

        // Слои глубины (передняя и задняя грани 3D-символа)
        const depthLayers = [-0.22, 0, 0.22];

        // 1. Рисуем соединительные ребра глубины (создает ощущение литого 3D-объекта)
        ctx.strokeStyle = 'rgba(51, 255, 102, 0.25)';
        ctx.lineWidth = 1;
        const keyPoints = [
            { x: -2.4, y: 0 }, { x: 2.4, y: 0 },
            { x: 0, y: -1.85 }, { x: 0, y: 1.85 },
            { x: 0, y: -1.15 }, { x: 0, y: 1.15 }
        ];
        keyPoints.forEach(kp => {
            const pFront = project(kp.x, kp.y, 0.22, cosY, sinY, cosX, sinX, cx, cy, scaleBase);
            const pBack = project(kp.x, kp.y, -0.22, cosY, sinY, cosX, sinX, cx, cy, scaleBase);
            ctx.beginPath();
            ctx.moveTo(pFront.sx, pFront.sy);
            ctx.lineTo(pBack.sx, pBack.sy);
            ctx.stroke();
        });

        // 2. Рисуем гладкие 3D-слои символа
        depthLayers.forEach((zDepth, layerIdx) => {
            const isMiddle = layerIdx === 1;

            eyeCurves.forEach(curve => {
                ctx.beginPath();
                curve.points.forEach((pt, idx) => {
                    const p = project(pt.x, pt.y, zDepth, cosY, sinY, cosX, sinX, cx, cy, scaleBase);
                    if (idx === 0) ctx.moveTo(p.sx, p.sy);
                    else ctx.lineTo(p.sx, p.sy);
                });

                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';

                if (isMiddle) {
                    ctx.strokeStyle = curve.glow ? 'rgba(140, 255, 175, 0.9)' : 'rgba(51, 255, 102, 0.65)';
                    ctx.lineWidth = curve.width;
                    if (curve.glow) {
                        ctx.shadowColor = 'rgba(51, 255, 102, 0.8)';
                        ctx.shadowBlur = 12;
                    }
                } else {
                    // Передний и задний объемные контуры
                    ctx.strokeStyle = 'rgba(51, 255, 102, 0.35)';
                    ctx.lineWidth = curve.width * 0.7;
                    ctx.shadowBlur = 0;
                }

                ctx.stroke();
                ctx.shadowBlur = 0; // Сброс тени для производительности
            });
        });

        requestAnimationFrame(render);
    }

    render();
}

const bootLines = [
    "BIOS DATE 12/31/2564 14:22:09 VER 14.8.8",
    "CPU: DELTA-CORP QUANTUM CORE @ 4.20 THz",
    "CHECKING MEMORY... 65536 MB OK",
    "INITIALIZING OPTIC SYMBOL... [OK]",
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
