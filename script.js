// ---- Loader counter 0 → 100 ----
const loader = document.getElementById("loader");
const countEl = document.getElementById("count");
let n = 0;
const timer = setInterval(() => {
    n += Math.ceil(Math.random() * 4);
    if (n >= 100) {
        n = 100;
        clearInterval(timer);
        setTimeout(() => loader.classList.add("hide"), 400);
    }
    countEl.textContent = n;
}, 40);

// ---- Floating red embers ----
const canvas = document.getElementById("embers");
const ctx = canvas.getContext("2d");
let W, H;
function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
resize();
addEventListener("resize", resize);

const embers = Array.from({ length: 70 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 2.2 + 0.6,
    speed: Math.random() * 0.6 + 0.2,
    drift: Math.random() * Math.PI * 2,
    alpha: Math.random() * 0.6 + 0.3,
    g: 60 + Math.floor(Math.random() * 60)
}));

(function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of embers) {
        p.y -= p.speed;
        p.drift += 0.01;
        p.x += Math.sin(p.drift) * 0.4;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, ${p.g}, 30, ${p.alpha})`;
        ctx.shadowColor = "#ff2a1a";
        ctx.shadowBlur = 12;
        ctx.fill();
    }
    requestAnimationFrame(draw);
})();

// ---- Scroll reveal ----
const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".section > h2, .card, .hero-content, .hero-visual, .contact-links")
    .forEach((el) => { el.classList.add("reveal"); io.observe(el); });