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

    // Пиксельная матрица символа (25x19) по вашему референсу
    // 1 - основной контур и вертикальная ось, 2 - детали/зазубрины
    const sprite = [
        "0000000000001000000000000",
        "0000000000001000000000000",
        "0000000000011100000000000",
        "0000000010111110100000000",
        "0000000111101011110000000",
        "0000001100001000011000000",
        "0000011000001000001100000",
        "0000110010001000000110000",
        "0001100010011100000011000",
        "0011000000011100110001100",
        "0001100000011000010011000",
        "0000110000001000000110000",
        "0000011000001000001100000",
        "0000001110001000111000000",
        "0000000111101011110000000",
        "0000000010111110000000000",
        "0000000000011100000000000",
        "0000000000001000000000000",
        "0000000000001000000000000"
    ];

    const rows = sprite.length;
    const cols = sprite[0].length;
    const voxels = [];

    // Создаем 3D-блоки (несколько слоев по глубине Z для настоящего объема)
    const depthLayers = [-0.6, -0.2, 0.2, 0.6];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (sprite[r][c] === '1') {
                const x = c - Math.floor(cols / 2);
                const y = r - Math.floor(rows / 2);
                // Делаем центральную ось и зрачок чуть толще по оси Z
                const isCenterAxis = Math.abs(x) <= 1;
                const layers = isCenterAxis ? [-0.9, -0.45, 0, 0.45, 0.9] : depthLayers;

                layers.forEach(z => {
                    voxels.push({ x, y, z, isCenterAxis });
                });
            }
        }
    }

    let angleY = 0;
    let angleX = 0.15;

    function render() {
        ctx.clearRect(0, 0, width, height);

        // Постоянное плавное 3D-вращение вокруг вертикальной оси + легкое покачивание
        angleY += 0.018;
        const currentX = Math.sin(angleY * 0.5) * 0.22;

        const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
        const cosX = Math.cos(currentX), sinX = Math.sin(currentX);

        const cx = width / 2;
        const cy = height / 2;
        const pixelSize = Math.min(width, height) * 0.024;

        // Проецируем каждый 3D-воксель
        const projected = voxels.map(v => {
            // Поворот вокруг Y
            const x1 = v.x * cosY + v.z * sinY;
            const z1 = -v.x * sinY + v.z * cosY;

            // Поворот вокруг X
            const y2 = v.y * cosX - z1 * sinX;
            const z2 = v.y * sinX + z1 * cosX;

            const fov = 26;
            const scale = fov / (fov - z2);

            return {
                sx: cx + x1 * pixelSize * scale,
                sy: cy + y2 * pixelSize * scale,
                sz: z2,
                scale: scale,
                isCenter: v.isCenterAxis
            };
        });

        // Сортируем от дальних пикселей к ближним (алгоритм художника для правильного 3D)
        projected.sort((a, b) => a.sz - b.sz);

        for (let i = 0; i < projected.length; i++) {
            const p = projected[i];
            const size = pixelSize * p.scale * 0.92;

            // Передние грани светятся ярче, задние темнее — создается эффект объемной толщины
            const brightness = Math.max(0.25, Math.min(1, (p.sz + 1.5) / 2.8));

            if (p.isCenter && p.sz > 0.3) {
                ctx.fillStyle = `rgba(170, 255, 195, ${brightness})`;
            } else {
                ctx.fillStyle = `rgba(51, 255, 102, ${brightness * 0.85})`;
            }

            ctx.fillRect(p.sx - size / 2, p.sy - size / 2, size, size);

            // Тонкая темная обводка пикселя, как в спрайтах SS14
            ctx.strokeStyle = 'rgba(5, 15, 8, 0.65)';
            ctx.lineWidth = 1;
            ctx.strokeRect(p.sx - size / 2, p.sy - size / 2, size, size);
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
