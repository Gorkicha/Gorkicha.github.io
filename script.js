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

    // Генерируем плотное 3D-облако символов для детализированного глаза
    const particles = [];

    // 1. Внешнее и внутреннее веко (многослойная 3D-дуга с толщиной)
    const lidSteps = 110;
    for (let i = 0; i <= lidSteps; i++) {
        const t = (i / lidSteps) * 2 - 1; // от -1 до 1
        const x = t * 2.55;
        const archOuter = Math.pow(Math.max(0, 1 - t * t), 0.78) * 1.15;
        const archInner = Math.pow(Math.max(0, 1 - t * t), 0.88) * 0.92;

        // Толщина по глубине Z для объема при вращении
        for (let z = -0.24; z <= 0.24; z += 0.12) {
            const isEdge = Math.abs(z) > 0.15;
            // Верхнее веко
            particles.push({
                x, y: -archOuter, z,
                char: isEdge ? '#' : '@',
                baseAlpha: isEdge ? 0.65 : 1.0,
                size: 13
            });
            particles.push({
                x: x * 0.94, y: -archInner, z: z * 0.8,
                char: '=',
                baseAlpha: 0.75,
                size: 11
            });

            // Нижнее веко
            particles.push({
                x, y: archOuter, z,
                char: isEdge ? '#' : '@',
                baseAlpha: isEdge ? 0.65 : 1.0,
                size: 13
            });
            particles.push({
                x: x * 0.94, y: archInner, z: z * 0.8,
                char: '=',
                baseAlpha: 0.75,
                size: 11
            });
        }
    }

    // 2. Сферическое глазное яблоко и детализированная радужка с лучами
    const rings = 16;
    for (let r = 1; r <= rings; r++) {
        const radius = (r / rings) * 0.86;
        // Выпуклость сферы по оси Z (глаз объемный, как полусфера)
        const zSphere = Math.cos((r / rings) * (Math.PI / 2)) * 0.42;
        const count = Math.floor(14 + r * 4.5);

        for (let j = 0; j < count; j++) {
            const angle = (j / count) * Math.PI * 2;
            const px = Math.cos(angle) * radius;
            const py = Math.sin(angle) * radius;

            // Обрезаем всё, что выходит за пределы разреза век
            const maxArchAtX = Math.pow(Math.max(0, 1 - Math.pow(px / 2.4, 2)), 0.88) * 0.90;
            if (Math.abs(py) > maxArchAtX) continue;

            // Веретенообразный вертикальный зрачок в центре
            const pupilWidth = Math.cos((py / 0.68) * (Math.PI / 2)) * 0.19;
            const isPupil = Math.abs(py) < 0.66 && Math.abs(px) < pupilWidth;

            if (isPupil) {
                // Глубокий темный зрачок с редкими символами и бликом
                const isGlint = px < -0.04 && py < -0.18 && py > -0.35;
                particles.push({
                    x: px, y: py, z: zSphere + 0.08,
                    char: isGlint ? '✦' : '·',
                    baseAlpha: isGlint ? 1.0 : 0.35,
                    size: isGlint ? 14 : 10,
                    isBright: isGlint
                });
            } else {
                // Лучи радужки (чередование плотных и легких символов)
                const isRay = (j % 2 === 0);
                let char = ':';
                if (r > 13) char = '%';       // Темный ободок радужки (лимб)
                else if (isRay) char = '+';   // Волокна радужки
                else char = '.';

                particles.push({
                    x: px, y: py, z: zSphere,
                    char,
                    baseAlpha: r > 13 ? 0.9 : (isRay ? 0.72 : 0.42),
                    size: 11
                });
            }
        }
    }

    // 3. Центральная вертикальная ось-игла (проходит сквозь весь глаз)
    for (let y = -1.95; y <= 1.95; y += 0.09) {
        // Не перекрываем сам зрачок, ось идет сверху и снизу от него
        if (Math.abs(y) < 0.72) continue;
        for (let z = -0.15; z <= 0.15; z += 0.15) {
            const isTip = Math.abs(y) > 1.7;
            particles.push({
                x: 0, y, z,
                char: isTip ? '^' : '|',
                baseAlpha: z === 0 ? 0.95 : 0.45,
                size: 13,
                isBright: z === 0
            });
        }
    }

    // 4. Внешнее голографическое кольцо из символов-кодов по орбите
    const orbitChars = "01DELTA◈CORP*SS14+LUNA:";
    const orbitCount = 64;
    for (let i = 0; i < orbitCount; i++) {
        const a = (i / orbitCount) * Math.PI * 2;
        particles.push({
            x: Math.cos(a) * 2.85,
            y: Math.sin(a) * 2.85,
            z: 0,
            char: orbitChars[i % orbitChars.length],
            baseAlpha: 0.45,
            size: 10,
            isOrbit: true
        });
    }

    let angleY = 0;
    let orbitAngle = 0;

    function render() {
        ctx.clearRect(0, 0, width, height);

        // Медленное, плавное 3D-вращение
        angleY += 0.0045;
        orbitAngle -= 0.003;
        const angleX = Math.sin(angleY * 0.7) * 0.16;

        const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
        const cosX = Math.cos(angleX), sinX = Math.sin(angleX);

        // Наклон для внешнего орбитального кольца
        const oCosY = Math.cos(orbitAngle), oSinY = Math.sin(orbitAngle);
        const oCosX = Math.cos(0.55), oSinX = Math.sin(0.55);

        const cx = width / 2;
        const cy = height * 0.30;
        const scaleBase = Math.min(width, height) * 0.14;

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const projected = [];

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            let x1, y2, z2;

            if (p.isOrbit) {
                x1 = p.x * oCosY + p.z * oSinY;
                const z1 = -p.x * oSinY + p.z * oCosY;
                y2 = p.y * oCosX - z1 * oSinX;
                z2 = p.y * oSinX + z1 * oCosX;
            } else {
                x1 = p.x * cosY + p.z * sinY;
                const z1 = -p.x * sinY + p.z * cosY;
                y2 = p.y * cosX - z1 * sinX;
                z2 = p.y * sinX + z1 * cosX;
            }

            const fov = 8.5;
            const persp = fov / (fov - z2);

            projected.push({
                sx: cx + x1 * scaleBase * persp,
                sy: cy + y2 * scaleBase * persp,
                sz: z2,
                persp,
                char: p.char,
                baseAlpha: p.baseAlpha,
                size: p.size,
                isBright: p.isBright
            });
        }

        // Сортируем от дальних символов к ближним для правильного 3D-объема
        projected.sort((a, b) => a.sz - b.sz);

        for (let i = 0; i < projected.length; i++) {
            const pt = projected[i];
            // Затухание дальних слоев (эффект глубины)
            const depthShade = Math.max(0.2, Math.min(1.1, (pt.sz + 1.2) / 1.8));
            const alpha = Math.min(1, pt.baseAlpha * depthShade);
            const fontSize = Math.round(pt.size * pt.persp);

            ctx.font = `bold ${fontSize}px "Share Tech Mono", monospace`;

            if (pt.isBright && pt.sz > 0) {
                ctx.fillStyle = `rgba(190, 255, 210, ${alpha})`;
            } else {
                ctx.fillStyle = `rgba(51, 255, 102, ${alpha})`;
            }

            ctx.fillText(pt.char, pt.sx, pt.sy);
        }

        requestAnimationFrame(render);
    }

    render();
}

const bootLines = [
    "BIOS DATE 12/31/2564 14:22:09 VER 14.8.8",
    "CPU: DELTA-CORP QUANTUM CORE @ 4.20 THz",
    "CHECKING MEMORY... 65536 MB OK",
    "INITIALIZING ASCII OPTIC MATRIX... [OK]",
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
