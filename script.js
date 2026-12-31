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

    // Вспомогательная функция 3D-поворота и проекции
    function transform(v, cosY, sinY, cosX, sinX) {
        const x1 = v.x * cosY + v.z * sinY;
        const z1 = -v.x * sinY + v.z * cosY;
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = v.y * sinX + z1 * cosX;
        return { x: x1, y: y2, z: z2 };
    }

    function project(v, cx, cy, scaleBase) {
        const fov = 7.5;
        const perspective = fov / (fov - v.z);
        return {
            sx: cx + v.x * scaleBase * perspective,
            sy: cy + v.y * scaleBase * perspective,
            sz: v.z
        };
    }

    // Строим сплошную 3D-геометрию (полигоны с передней, задней и боковыми гранями)
    const faces = [];

    function addExtrudedShape(outline2D, depth, baseColor) {
        const zFront = depth / 2;
        const zBack = -depth / 2;
        const frontVerts = outline2D.map(p => ({ x: p.x, y: p.y, z: zFront }));
        const backVerts = outline2D.map(p => ({ x: p.x, y: p.y, z: zBack }));

        // Передняя и задняя крышки
        faces.push({ verts: frontVerts, color: baseColor, type: 'cap' });
        faces.push({ verts: [...backVerts].reverse(), color: baseColor, type: 'cap' });

        // Боковые грани (создают толщину и блики при вращении)
        for (let i = 0; i < outline2D.length; i++) {
            const next = (i + 1) % outline2D.length;
            faces.push({
                verts: [frontVerts[i], frontVerts[next], backVerts[next], backVerts[i]],
                color: baseColor,
                type: 'side'
            });
        }
    }

    // 1. Верхнее объемное веко (заостренная дуга с толщиной)
    const upperLid = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * 2 - 1;
        upperLid.push({ x: t * 2.5, y: -Math.pow(1 - Math.abs(t), 0.72) * 1.15 });
    }
    for (let i = steps; i >= 0; i--) {
        const t = (i / steps) * 2 - 1;
        upperLid.push({ x: t * 2.15, y: -Math.pow(1 - Math.abs(t), 0.75) * 0.85 });
    }
    addExtrudedShape(upperLid, 0.35, { r: 25, g: 180, b: 80 });

    // 2. Нижнее объемное веко
    const lowerLid = upperLid.map(p => ({ x: p.x, y: -p.y }));
    addExtrudedShape(lowerLid, 0.35, { r: 25, g: 180, b: 80 });

    // 3. Центральный вертикальный стержень-ось (пронизывает глаз)
    const axisShape = [
        { x: 0, y: -1.95 },
        { x: 0.11, y: -1.55 },
        { x: 0.08, y: 1.55 },
        { x: 0, y: 1.95 },
        { x: -0.08, y: 1.55 },
        { x: -0.11, y: -1.55 }
    ];
    addExtrudedShape(axisShape, 0.42, { r: 45, g: 220, b: 105 });

    // 4. Кристаллический вертикальный зрачок в центре (более выпуклый)
    const pupilShape = [
        { x: 0, y: -0.78 },
        { x: 0.26, y: -0.25 },
        { x: 0.28, y: 0.15 },
        { x: 0, y: 0.78 },
        { x: -0.28, y: 0.15 },
        { x: -0.26, y: -0.25 }
    ];
    addExtrudedShape(pupilShape, 0.55, { r: 80, g: 255, b: 135 });

    // 5. Характерные боковые "засечки" внутри глаза (как на референсе)
    addExtrudedShape([
        { x: -1.05, y: -0.28 }, { x: -0.92, y: -0.28 },
        { x: -0.92, y: 0.06 }, { x: -1.05, y: 0.06 }
    ], 0.28, { r: 30, g: 190, b: 85 });

    addExtrudedShape([
        { x: 0.85, y: 0.02 }, { x: 1.12, y: 0.02 },
        { x: 1.12, y: 0.28 }, { x: 0.98, y: 0.28 },
        { x: 0.98, y: 0.14 }, { x: 0.85, y: 0.14 }
    ], 0.28, { r: 30, g: 190, b: 85 });

    // Вектор источника света (спереди-сверху-слева)
    const lightDir = { x: -0.4, y: -0.5, z: 0.77 };

    let angleY = 0.3;

    function render() {
        ctx.clearRect(0, 0, width, height);

        // Медленное благородное вращение
        angleY += 0.005;
        const angleX = Math.sin(angleY * 0.7) * 0.14;

        const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
        const cosX = Math.cos(angleX), sinX = Math.sin(angleX);

        const cx = width / 2;
        const cy = height * 0.46;
        const scaleBase = Math.min(width, height) * 0.165;

        // Рассчитываем освещенность и глубину каждого полигона
        const renderList = faces.map(face => {
            const tVerts = face.verts.map(v => transform(v, cosY, sinY, cosX, sinX));

            // Нормаль грани (векторное произведение) для расчета бликов
            const v1 = { x: tVerts[1].x - tVerts[0].x, y: tVerts[1].y - tVerts[0].y, z: tVerts[1].z - tVerts[0].z };
            const v2 = { x: tVerts[2].x - tVerts[0].x, y: tVerts[2].y - tVerts[0].y, z: tVerts[2].z - tVerts[0].z };
            const nx = v1.y * v2.z - v1.z * v2.y;
            const ny = v1.z * v2.x - v1.x * v2.z;
            const nz = v1.x * v2.y - v1.y * v2.x;
            const len = Math.hypot(nx, ny, nz) || 1;

            // Скалярное произведение нормали и света -> яркость грани
            const dot = (nx / len) * lightDir.x + (ny / len) * lightDir.y + (nz / len) * lightDir.z;
            const lightFactor = 0.35 + Math.max(0, dot) * 0.85;

            const pVerts = tVerts.map(v => project(v, cx, cy, scaleBase));
            const avgZ = tVerts.reduce((sum, v) => sum + v.z, 0) / tVerts.length;

            return { pVerts, avgZ, color: face.color, lightFactor, type: face.type };
        });

        // Сортируем полигоны от дальних к ближним
        renderList.sort((a, b) => a.avgZ - b.avgZ);

        // Отрисовка сплошных граней
        for (let i = 0; i < renderList.length; i++) {
            const item = renderList[i];
            const { r, g, b } = item.color;
            const f = item.lightFactor;

            ctx.beginPath();
            item.pVerts.forEach((p, idx) => {
                if (idx === 0) ctx.moveTo(p.sx, p.sy);
                else ctx.lineTo(p.sx, p.sy);
            });
            ctx.closePath();

            ctx.fillStyle = `rgb(${Math.min(255, r * f)}, ${Math.min(255, g * f)}, ${Math.min(255, b * f)})`;
            ctx.fill();

            // Четкая подсветка ребер, чтобы грани не сливались
            ctx.strokeStyle = item.type === 'side' ? 'rgba(150, 255, 180, 0.45)' : 'rgba(10, 35, 18, 0.7)';
            ctx.lineWidth = 1;
            ctx.stroke();
        }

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
