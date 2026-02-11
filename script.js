const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

/* 🌱 STEM */
let stemHeight = 0;
function drawStem() {
    ctx.strokeStyle = "#2ecc71";
    ctx.lineWidth = 4;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#2ecc71";

    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, canvas.height);
    ctx.lineTo(canvas.width / 2, canvas.height - stemHeight);
    ctx.stroke();

    if (stemHeight < canvas.height * 0.55) stemHeight += 0.6;
}

/* 🍃 LEAVES */
function drawLeaves() {
    ctx.fillStyle = "#27ae60";
    ctx.shadowBlur = 15;

    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 30, canvas.height - stemHeight + 60, 20, 10, -0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 + 30, canvas.height - stemHeight + 100, 20, 10, 0.5, 0, Math.PI * 2);
    ctx.fill();
}

/* ❤️ HEART */
class Heart {
    constructor(x, y, size, speed) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.speed = speed;
        this.alpha = 1;
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(this.size, this.size);
        ctx.globalAlpha = this.alpha;
        ctx.shadowColor = "#ff4d6d";
        ctx.shadowBlur = 20;

        ctx.beginPath();
        ctx.moveTo(0, -1);
        ctx.bezierCurveTo(1, -3, 4, -1, 0, 3);
        ctx.bezierCurveTo(-4, -1, -1, -3, 0, -1);
        ctx.fillStyle = "#ff4d6d";
        ctx.fill();
        ctx.restore();
    }
    update() {
        this.y -= this.speed;
        this.alpha -= 0.004;
    }
}

/* 🌹 ROSES */
class Rose {
    constructor(angle, dist) {
        this.angle = angle;
        this.dist = dist;
        this.size = Math.random() * 6 + 6;
        this.spin = Math.random() * 0.02;
    }
    draw() {
        this.angle += this.spin;
        const x = canvas.width / 2 + Math.cos(this.angle) * this.dist;
        const y = canvas.height - stemHeight - Math.sin(this.angle) * this.dist;

        ctx.save();
        ctx.translate(x, y);
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#ff0033";
        ctx.fillStyle = "#ff0033";

        for (let i = 0; i < 6; i++) {
            ctx.rotate(Math.PI / 3);
            ctx.beginPath();
            ctx.ellipse(0, 5, this.size, this.size / 2, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

let roses = [];
for (let i = 0; i < 30; i++) {
    roses.push(new Rose(Math.random() * Math.PI * 2, Math.random() * 50 + 20));
}

let hearts = [];

/* ✨ CLICK BURST */
canvas.addEventListener("click", () => {
    for (let i = 0; i < 20; i++) {
        hearts.push(
            new Heart(
                canvas.width / 2 + Math.random() * 80 - 40,
                canvas.height - stemHeight,
                Math.random() * 2 + 1,
                Math.random() * 2 + 1
            )
        );
    }
});

/* 💍 BUTTONS */
document.getElementById("no").addEventListener("mouseover", e => {
    e.target.style.position = "absolute";
    e.target.style.left = Math.random() * (window.innerWidth - 100) + "px";
});

document.getElementById("yes").addEventListener("click", () => {
    alert("YAY! 💖 I love you LoveLove!!");
});

/* 🎬 ANIMATION */
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawStem();
    drawLeaves();
    roses.forEach(r => r.draw());

    hearts.forEach((h, i) => {
        h.update();
        h.draw();
        if (h.alpha <= 0) hearts.splice(i, 1);
    });

    requestAnimationFrame(animate);
}

setInterval(() => {
    hearts.push(new Heart(canvas.width / 2, canvas.height - stemHeight, Math.random() * 2 + 1, 1));
}, 150);

animate();
