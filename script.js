function init3DEye() {
    if (typeof THREE === 'undefined') return;

    const container = document.getElementById('eye-canvas-container');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    const texCanvas = document.createElement('canvas');
    texCanvas.width = 1024;
    texCanvas.height = 512;
    const ctx = texCanvas.getContext('2d');

    ctx.fillStyle = '#0d1f12';
    ctx.fillRect(0, 0, 1024, 512);

    ctx.strokeStyle = 'rgba(51, 255, 102, 0.18)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 40; i++) {
        ctx.beginPath();
        let x = Math.random() * 1024;
        let y = Math.random() * 512;
        ctx.moveTo(x, y);
        for (let j = 0; j < 5; j++) {
            x += (Math.random() - 0.5) * 80;
            y += (Math.random() - 0.5) * 80;
            ctx.lineTo(x, y);
        }
        ctx.stroke();
    }

    const cx = 512, cy = 256;

    const grad = ctx.createRadialGradient(cx, cy, 15, cx, cy, 95);
    grad.addColorStop(0, '#000000');
    grad.addColorStop(0.35, '#11662b');
    grad.addColorStop(0.75, '#33ff66');
    grad.addColorStop(1, '#0d1f12');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 95, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(5, 20, 10, 0.65)';
    ctx.lineWidth = 2;
    for (let a = 0; a < Math.PI * 2; a += 0.08) {
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 28, cy + Math.sin(a) * 28);
        ctx.lineTo(cx + Math.cos(a) * 88, cy + Math.sin(a) * 88);
        ctx.stroke();
    }

    ctx.fillStyle = '#020502';
    ctx.beginPath();
    ctx.arc(cx, cy, 32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(200, 255, 220, 0.8)';
    ctx.beginPath();
    ctx.arc(cx - 12, cy - 12, 7, 0, Math.PI * 2);
    ctx.fill();

    const texture = new THREE.CanvasTexture(texCanvas);
    const geometry = new THREE.SphereGeometry(1.7, 64, 64);
    geometry.rotateY(-Math.PI / 2);

    const material = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.25,
        metalness: 0.1
    });

    const eyeMesh = new THREE.Mesh(geometry, material);
    scene.add(eyeMesh);

    const ringGeo = new THREE.RingGeometry(2.15, 2.2, 64);
    const ringMat = new THREE.MeshBasicMaterial({
        color: 0x33ff66,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    scene.add(ringMesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x33ff66, 1.2, 15);
    pointLight.position.set(3, 3, 5);
    scene.add(pointLight);

    let time = 0;
    function animate() {
        requestAnimationFrame(animate);
        time += 0.015;

        eyeMesh.rotation.y = Math.sin(time * 0.7) * 0.55 + Math.cos(time * 0.3) * 0.2;
        eyeMesh.rotation.x = Math.cos(time * 0.5) * 0.35;
        eyeMesh.rotation.z = Math.sin(time * 0.4) * 0.15;

        ringMesh.rotation.z -= 0.005;

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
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
    try { init3DEye(); } catch (e) { console.error(e); }
    setTimeout(typeNextLine, 300);
});
