// ===================== CONFIG =====================
const BG_COLOR = "#050505";
const CUBE_COLOR = "#00ff88";
const CAMERA_DISTANCE = 700;
const ROT_SPEED = 1.2;
const TAU = Math.PI * 2;

// ===================== CANVAS =====================
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let w, h, cx, cy;

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    cx = w / 2;
    cy = h / 2;
}
window.addEventListener("resize", resize);
resize();

// ===================== MATH =====================
class Point3D {
    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
}

function rotateX(p, a) {
    const y = p.y * Math.cos(a) - p.z * Math.sin(a);
    const z = p.y * Math.sin(a) + p.z * Math.cos(a);
    p.y = y;
    p.z = z;
}

function rotateY(p, a) {
    const x = p.z * Math.sin(a) + p.x * Math.cos(a);
    const z = p.z * Math.cos(a) - p.x * Math.sin(a);
    p.x = x;
    p.z = z;
}

function rotateZ(p, a) {
    const x = p.x * Math.cos(a) - p.y * Math.sin(a);
    const y = p.x * Math.sin(a) + p.y * Math.cos(a);
    p.x = x;
    p.y = y;
}

function project(p) {
    const scale = CAMERA_DISTANCE / (CAMERA_DISTANCE + p.z);
    return {
        x: cx + p.x * scale,
        y: cy + p.y * scale,
        scale
    };
}

// ===================== CUBE =====================
const size = 120;
const vertices = [
    new Point3D(-size, -size, -size),
    new Point3D(size, -size, -size),
    new Point3D(size, size, -size),
    new Point3D(-size, size, -size),
    new Point3D(-size, -size, size),
    new Point3D(size, -size, size),
    new Point3D(size, size, size),
    new Point3D(-size, size, size)
];

const edges = [
    [0,1],[1,2],[2,3],[3,0],
    [4,5],[5,6],[6,7],[7,4],
    [0,4],[1,5],[2,6],[3,7]
];

// ===================== INPUT =====================
let mouseX = 0;
let mouseY = 0;

window.addEventListener("mousemove", e => {
    mouseX = (e.clientX / w - 0.5) * 2;
    mouseY = (e.clientY / h - 0.5) * 2;
});

// ===================== LOOP =====================
let lastTime = 0;

function loop(time) {
    const delta = (time - lastTime) / 1000;
    lastTime = time;

    // background / задний фон
    ctx.fillStyle = BG_COLOR;
    ctx.fillRect(0, 0, w, h);

    // rotate / ротация
    for (const v of vertices) {
        rotateY(v, delta * ROT_SPEED + mouseX * delta);
        rotateX(v, delta * ROT_SPEED + mouseY * delta);
        rotateZ(v, delta * ROT_SPEED * 0.5);
    }

    // draw / рисовка
    ctx.strokeStyle = CUBE_COLOR;
    ctx.lineCap = "round";

    for (const [a, b] of edges) {
        const p1 = project(vertices[a]);
        const p2 = project(vertices[b]);

        ctx.lineWidth = Math.max(1, 4 * (p1.scale + p2.scale) * 0.5);

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
    }

    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
