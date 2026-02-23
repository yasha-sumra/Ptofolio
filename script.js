/* ──────────────────────────────────────────────────
   THEME TOGGLE
────────────────────────────────────────────────── */
function syncThemeLabel() {
  const isDark = document.documentElement.classList.contains("dark");
  const label = document.getElementById("theme-toggle-label");
  if (label) label.textContent = isDark ? "Dark" : "Light";
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  syncThemeLabel();
}

document.addEventListener("DOMContentLoaded", syncThemeLabel);

/* ──────────────────────────────────────────────────
   SCROLL PROGRESS BAR
────────────────────────────────────────────────── */
window.addEventListener("scroll", () => {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById("progress-bar").style.width =
    (scrolled / total) * 100 + "%";
});

/* ──────────────────────────────────────────────────
   NAVBAR — frosted background on scroll
────────────────────────────────────────────────── */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add(
      "backdrop-blur-md",
      "bg-white/80",
      "dark:bg-gray-950/80",
      "shadow-sm",
      "border-b",
      "border-gray-100",
      "dark:border-gray-800",
    );
  } else {
    navbar.classList.remove(
      "backdrop-blur-md",
      "bg-white/80",
      "dark:bg-gray-950/80",
      "shadow-sm",
      "border-b",
      "border-gray-100",
      "dark:border-gray-800",
    );
  }
});

/* ──────────────────────────────────────────────────
   SCROLL REVEAL — IntersectionObserver
────────────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

/* ──────────────────────────────────────────────────
   TYPEWRITER EFFECT
────────────────────────────────────────────────── */
const phrases = [
  "Building Structured SaaS Systems",
  "Designing Scalable Backends",
  "Crafting Ledger-Safe APIs",
  "Architecting Multi-Tenant Apps",
];
let phraseIdx = 0,
  charIdx = 0,
  deleting = false;
const target = document.getElementById("typewriter-target");
target.classList.add("typewriter-cursor");

function typeLoop() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    target.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    target.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 80);
}
setTimeout(typeLoop, 800);

/* ──────────────────────────────────────────────────
   ANIMATED STAT COUNTERS
────────────────────────────────────────────────── */
function animateCount(el, countTarget, duration = 1500) {
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    el.textContent = Math.floor(progress * countTarget);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = countTarget + "+";
  }
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll("[data-count]").forEach((el) => {
          animateCount(el, parseInt(el.dataset.count));
        });
        statsObserver.disconnect();
      }
    });
  },
  { threshold: 0.5 },
);

const statsSection = document.querySelector("[data-count]");
if (statsSection) statsObserver.observe(statsSection.parentElement);

/* ──────────────────────────────────────────────────
   INTERACTIVE PARTICLE CANVAS
────────────────────────────────────────────────── */
(function () {
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const COUNT = 55;
  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const dark = document.documentElement.classList.contains("dark");
    const dotColor = dark ? "rgba(139,92,246,0.6)" : "rgba(59,130,246,0.5)";
    const lineColor = dark ? "rgba(139,92,246," : "rgba(59,130,246,";

    particles.forEach((p) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = lineColor + (1 - dist / 110) * 0.25 + ")";
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ──────────────────────────────────────────────────
   CONTACT FORM (demo — swap setTimeout for fetch() to a real endpoint)
────────────────────────────────────────────────── */
function handleContact(e) {
  e.preventDefault();
  const btn = document.getElementById("contact-btn");
  const fb = document.getElementById("contact-feedback");
  btn.textContent = "Sending…";
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = "Send Message →";
    btn.disabled = false;
    fb.textContent = "✅ Message sent! I'll be in touch soon.";
    fb.className =
      "text-center text-sm font-medium text-green-600 dark:text-green-400";
    document.getElementById("contact-form").reset();
    setTimeout(() => {
      fb.className = "hidden";
    }, 5000);
  }, 1800);
}
