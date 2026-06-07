// Inject images
document.getElementById("hero-img").src    = PHOTOS.hero;
document.getElementById("about-img").src   = PHOTOS.about;
document.getElementById("school-img").src  = PHOTOS.school;
document.getElementById("camera-img").src  = PHOTOS.camera;
document.getElementById("hoodie-img").src  = PHOTOS.hoodie;
document.getElementById("sunset-img").src  = PHOTOS.about;
document.getElementById("mush1-img").src   = PHOTOS.mush1;
document.getElementById("mush2-img").src   = PHOTOS.mush2;
document.getElementById("mush3-img").src   = PHOTOS.mush3;
document.getElementById("mush4-img").src   = PHOTOS.mush4;

// Cursor glow
const glow = document.getElementById("glow");
document.addEventListener("mousemove", e => {
  glow.style.left = e.clientX + "px";
  glow.style.top  = e.clientY + "px";
});

// Scroll hide/show nav
let lastY = 0;
const nav = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  nav.style.transform = y > lastY && y > 100 ? "translateY(-100%)" : "translateY(0)";
  lastY = y;
});

// Active nav link
const sections = document.querySelectorAll("section[id],div[id]");
const links    = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let cur = "";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) cur = s.id; });
  links.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === "#" + cur) a.classList.add("active");
  });
});

// Fade-in on scroll
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
}, { threshold: 0.1 });
document.querySelectorAll(".fade").forEach(el => fadeObs.observe(el));

// Skill bar animation
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const fill = e.target.querySelector(".sk-fill");
      if (fill) {
        setTimeout(() => { fill.style.width = fill.dataset.w + "%"; }, 200);
      }
      barObs.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll(".sk").forEach(el => barObs.observe(el));

// Counter animation
function counter(el, target, suffix) {
  if (!target) return;
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / 1400, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(ease * target) + (suffix || "");
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll("[data-target]").forEach(el => {
        counter(el, +el.dataset.target, el.dataset.suffix || "");
      });
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll(".stats").forEach(el => countObs.observe(el));

// Floating badge parallax on hero
document.addEventListener("mousemove", e => {
  const x = (e.clientX / window.innerWidth  - .5) * 14;
  const y = (e.clientY / window.innerHeight - .5) * 14;
  document.querySelectorAll(".pill").forEach((p, i) => {
    const d = i % 2 === 0 ? 1 : -1;
    p.style.transform = `translate(${x*d*.3}px,${y*d*.3}px)`;
    p.style.transition = "transform .08s ease";
  });
});