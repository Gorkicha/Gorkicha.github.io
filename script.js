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

    // Координаты мыши для плавного слежения взглядом
    let targetYaw = 0, targetPitch = 0;
    let currentYaw = 0, currentPitch = 0;

    window.addEventListener('mousemove', (e) => {
        targetYaw = ((e.clientX / width) - 0.5) * 1.1;
        targetPitch = ((e.clientY / height) - 0.5) * 0.9;
    });

    // Генерируем 3D-точки на поверхности сферы (меридианы, параллели, радужка, зрачок)
    const points = [];
    const latSteps = 26;
    const lonSteps = 44;

    for (let i = 0; i <= latSteps; i++) {
        const theta = (i / latSteps) * Math.PI; // от 0 до PI (от центра зрачка к затылку)
        for (let j = 0; j < lonSteps; j++) {
            const phi = (j / lonSteps) * Math.PI * 2;
            // Ориентируем полюс (theta = 0) прямо на зрителя (+Z)
            const x = Math.sin(theta) * Math.cos(phi);
            const y = Math.sin(theta) * Math.sin(phi);
            const z = Math.cos(theta);

            let type = 'sclera'; // Белок глаза
            if (theta < 0.24) type = 'pupil';       // Зрачок
            else if (theta < 0.56) type = 'iris';   // Радужка
            else if (theta < 0.60) type = 'limbus'; // Контур радужки

            points.push({ x, y, z, theta, phi, type });
        }
    }

    let time = 0;

    function render() {
        ctx.clearRect(0, 0, width, height);
        time += 0.02;

        // Смешиваем автоматическое вращение и слежение за мышью
        const autoYaw = Math.sin(time * 0.65) * 0.48 + Math.cos(time * 0.28) * 0.18;
        const autoPitch = Math.cos(time * 0.45) * 0.32;

        currentYaw += ((autoYaw + targetYaw) - currentYaw) * 0.05;
        currentPitch += ((autoPitch + targetPitch) - currentPitch) * 0.05;

        const cosY = Math.cos(currentYaw), sinY = Math.sin(currentYaw);
        const cosX = Math.cos(currentPitch), sinX = Math.sin(currentPitch);

        const cx = width / 2;
        const cy = height / 2;
        const radius = Math.min(width, height) * 0.27;

        // Внешние голографические кольца вокруг 3D-сферы
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(time * 0.15);
        ctx.strokeStyle = 'rgba(51, 255, 102, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, radius * 1.28, 0, Math.PI * 2);
        ctx.stroke();

        ctx.rotate(-time * 0.35);
        ctx.setLineDash([4, 14]);
        ctx.beginPath();
        ctx.arc(0, 0, radius * 1.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Проецируем 3D-точки сферы на 2D-экран
        for (let i = 0; i < points.length; i++) {
            const p = points[i];

            // Вращение по оси Y (влево-вправо)
            const x1 = p.x * cosY + p.z * sinY;
            const z1 = -p.x * sinY + p.z * cosY;

            // Вращение по оси X (вверх-вниз)
            const y2 = p.y * cosX - z1 * sinX;
            const z2 = p.y * sinX + z1 * cosX;

            // Отсекаем невидимую заднюю сторону сферы (z2 < -0.15)
            if (z2 < -0.15) continue;

            // Перспективное искажение для настоящего 3D-объема
            const fov = 3.2;
            const scale = fov / (fov - z2);
            const screenX = cx + x1 * radius * scale;
            const screenY = cy + y2 * radius * scale;

            const depthAlpha = Math.max(0.1, (z2 + 0.2) / 1.2);

            if (p.type === 'pupil') {
                ctx.fillStyle = `rgba(10, 40, 18, ${depthAlpha * 0.9})`;
                ctx.beginPath();
                ctx.arc(screenX, screenY, 3.2 * scale, 0, Math.PI * 2);
                ctx.fill();
            } else if (p.type === 'iris') {
                // Пульсация радужки
                const pulse = 0.75 + Math.sin(time * 3 + p.phi * 4) * 0.25;
                ctx.fillStyle = `rgba(51, 255, 102, ${depthAlpha * pulse})`;
                ctx.beginPath();
                ctx.arc(screenX, screenY, 2.6 * scale, 0, Math.PI * 2);
                ctx.fill();
            } else if (p.type === 'limbus') {
                ctx.fillStyle = `rgba(180, 255, 200, ${depthAlpha * 0.95})`;
                ctx.beginPath();
                ctx.arc(screenX, screenY, 2.2 * scale, 0, Math.PI * 2);
                ctx.fill();
            } else {
                // Голографическая сетка глазного яблока
                ctx.fillStyle = `rgba(51, 255, 102, ${depthAlpha * 0.35})`;
                ctx.fillRect(screenX - 1, screenY - 1, 2 * scale, 2 * scale);
            }
        }

        // Светящееся ядро зрачка в 3D-центре передней полусферы
        const pupilX = cx + sinY * cosX * radius * (3.2 / (3.2 - cosY * cosX));
        const pupilY = cy - sinX * radius * (3.2 / (3.2 - cosY * cosX));

        const grad = ctx.createRadialGradient(pupilX, pupilY, 2, pupilX, pupilY, radius * 0.35);
        grad.addColorStop(0, 'rgba(0, 10, 2, 0.95)');
        grad.addColorStop(0.45, 'rgba(51, 255, 102, 0.35)');
        grad.addColorStop(1, 'rgba(51, 255, 102, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pupilX, pupilY, radius * 0.35, 0, Math.PI * 2);
        ctx.fill();

        requestAnimationFrame(render);
    }

    render();
}

const bootLines = [
    "BIOS DATE 12/31/2564 14:22:09 VER 14.8.8",
    "CPU: DELTA-CORP QUANTUM CORE @ 4.20 THz",
    "CHECKING MEMORY... 65536 MB OK",
    "INITIALIZING 3D OPTIC SENSOR... [OK]",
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
