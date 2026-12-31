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

    function transform(v, cosY, sinY, cosX, sinX) {
        const x1 = v.x * cosY + v.z * sinY;
        const z1 = -v.x * sinY + v.z * cosY;
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = v.y * sinX + z1 * cosX;
        return { x: x1, y: y2, z: z2 };
    }

    function project(v, cx, cy, scaleBase) {
        const fov = 8.5;
        const perspective = fov / (fov - v.z);
        return {
            sx: cx + v.x * scaleBase * perspective,
            sy: cy + v.y * scaleBase * perspective,
            sz: v.z
        };
    }

    const faces = [];

    function addPrism(pts2D, depth, color, emissive = false) {
        const zF = depth / 2;
        const zB = -depth / 2;
        const front = pts2D.map(p => ({ x: p.x, y: p.y, z: zF }));
        const back = pts2D.map(p => ({ x: p.x, y: p.y, z: zB }));

        faces.push({ verts: front, color, type: 'cap', emissive });
        faces.push({ verts: [...back].reverse(), color, type: 'cap', emissive });

        for (let i = 0; i < pts2D.length; i++) {
            const next = (i + 1) % pts2D.length;
            faces.push({
                verts: [front[i], front[next], back[next], back[i]],
                color,
                type: 'side',
                emissive
            });
        }
    }

    // 1. Строим верхнее и нижнее веко по сегментам (без искажений заливки!)
    const segs = 24;
    const outerW = 2.45, outerH = 1.08;
    const innerW = 2.15, innerH = 0.82;

    for (let i = 0; i < segs; i++) {
        const t1 = (i / segs) * 2 - 1;
        const t2 = ((i + 1) / segs) * 2 - 1;

        const ox1 = t1 * outerW, oy1 = Math.pow(1 - Math.abs(t1), 0.78) * outerH;
        const ox2 = t2 * outerW, oy2 = Math.pow(1 - Math.abs(t2), 0.78) * outerH;

        const ix1 = t1 * innerW, iy1 = Math.pow(1 - Math.abs(t1), 0.82) * innerH;
        const ix2 = t2 * innerW, iy2 = Math.pow(1 - Math.abs(t2), 0.82) * innerH;

        // Верхняя дуга
        addPrism([
            { x: ox1, y: -oy1 }, { x: ox2, y: -oy2 },
            { x: ix2, y: -iy2 }, { x: ix1, y: -iy1 }
        ], 0.28, { r: 20, g: 165, b: 70 });

        // Нижняя дуга
        addPrism([
            { x: ox1, y: oy1 }, { x: ix1, y: iy1 },
            { x: ix2, y: iy2 }, { x: ox2, y: oy2 }
        ], 0.28, { r: 20, g: 165, b: 70 });
    }

    // 2. Вертикальная центральная ось (острый клинок сверху донизу)
    addPrism([
        { x: 0, y: -1.85 },
        { x: 0.08, y: -1.45 },
        { x: 0.06, y: 1.45 },
        { x: 0, y: 1.85 },
        { x: -0.06, y: 1.45 },
        { x: -0.08, y: -1.45 }
    ], 0.36, { r: 45, g: 225, b: 105 }, true);

    // 3. Светящийся вертикальный зрачок-кристалл
    addPrism([
        { x: 0, y: -0.72 },
        { x: 0.22, y: -0.2 },
        { x: 0.22, y: 0.2 },
        { x: 0, y: 0.72 },
        { x: -0.22, y: 0.2 },
        { x: -0.22, y: -0.2 }
    ], 0.48, { r: 90, g: 255, b: 145 }, true);

    // 4. Внутренние декоративные элементы по бокам от зрачка
    addPrism([
        { x: -1.1, y: -0.22 }, { x: -0.96, y: -0.22 },
        { x: -0.96, y: 0.08 }, { x: -1.1, y: 0.08 }
    ], 0.22, { r: 30, g: 190, b: 85 });

    addPrism([
        { x: 0.96, y: -0.08 }, { x: 1.1, y: -0.08 },
        { x: 1.1, y: 0.22 }, { x: 0.96, y: 0.22 }
    ], 0.22, { r: 30, g: 190, b: 85 });

    const lightDir = { x: -0.35, y: -0.55, z: 0.75 };
    let angleY = 0.25;

    function render() {
        ctx.clearRect(0, 0, width, height);

        angleY += 0.005;
        const angleX = Math.sin(angleY * 0.65) * 0.12;

        const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
        const cosX = Math.cos(angleX), sinX = Math.sin(angleX);

        // Размещаем 3D-глаз в верхней части экрана, чтобы текст его не перекрывал!
        const cx = width / 2;
        const cy = height * 0.31;
        const scaleBase = Math.min(width, height) * 0.135;

        const renderList = faces.map(face => {
            const tVerts = face.verts.map(v => transform(v, cosY, sinY, cosX, sinX));

            const v1 = { x: tVerts[1].x - tVerts[0].x, y: tVerts[1].y - tVerts[0].y, z: tVerts[1].z - tVerts[0].z };
            const v2 = { x: tVerts[2].x - tVerts[0].x, y: tVerts[2].y - tVerts[0].y, z: tVerts[2].z - tVerts[0].z };
            const nx = v1.y * v2.z - v1.z * v2.y;
            const ny = v1.z * v2.x - v1.x * v2.z;
            const nz = v1.x * v2.y - v1.y * v2.x;
            const len = Math.hypot(nx, ny, nz) || 1;

            const dot = (nx / len) * lightDir.x + (ny / len) * lightDir.y + (nz / len) * lightDir.z;
            const lightFactor = (face.emissive ? 0.55 : 0.3) + Math.max(0, dot) * 0.85;

            const pVerts = tVerts.map(v => project(v, cx, cy, scaleBase));
            const avgZ = tVerts.reduce((sum, v) => sum + v.z, 0) / tVerts.length;

            return { pVerts, avgZ, color: face.color, lightFactor, type: face.type, emissive: face.emissive };
        });

        renderList.sort((a, b) => a.avgZ - b.avgZ);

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

            if (item.type === 'side') {
                ctx.strokeStyle = 'rgba(130, 255, 170, 0.35)';
                ctx.lineWidth = 0.8;
                ctx.stroke();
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
