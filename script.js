/* ──────────────────────────────────────────────────
   THEME TOGGLE
────────────────────────────────────────────────── */
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

/* ──────────────────────────────────────────────────
   SCROLL PROGRESS BAR
────────────────────────────────────────────────── */
window.addEventListener("scroll", () => {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrolled / total) * 100;
  const pb = document.getElementById("progress-bar");
  if (pb) pb.style.width = progress + "%";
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
  { threshold: 0.1 },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

/* ──────────────────────────────────────────────────
   ANIMATED STAT COUNTERS
────────────────────────────────────────────────── */
function animateCount(el, countTarget, duration = 1500) {
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased = progress * (2 - progress); // easeOutQuad
    el.textContent = Math.floor(eased * countTarget);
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

const statsTrigger = document.querySelector("[data-count]");
if (statsTrigger) statsObserver.observe(statsTrigger.closest("section"));

/* ──────────────────────────────────────────────────
   CONTACT FORM
────────────────────────────────────────────────── */
function handleContact(e) {
  e.preventDefault();
  const btn = document.getElementById("contact-btn");
  const fb = document.getElementById("contact-feedback");
  
  const span = btn.querySelector("span:last-child");
  const originalText = span.textContent;
  
  span.textContent = "TRANSMITTING...";
  btn.style.pointerEvents = "none";
  btn.style.opacity = "0.7";

  // Simulate packet transmission
  setTimeout(() => {
    span.textContent = originalText;
    btn.style.pointerEvents = "auto";
    btn.style.opacity = "1";
    
    fb.textContent = "HANDSHAKE COMPLETE. PACKET RECEIVED.";
    fb.classList.remove("hidden");
    fb.style.backgroundColor = "#A3E635"; // neo-lime
    fb.style.color = "#000";
    
    document.getElementById("contact-form").reset();
    setTimeout(() => {
      fb.classList.add("hidden");
    }, 5000);
  }, 1800);
}
