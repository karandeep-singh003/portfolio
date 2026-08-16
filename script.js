/* =========================================================
   KARANDEEP SINGH — PORTFOLIO SCRIPT
   ========================================================= */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ---------------------------------------------------------
   CUSTOM CURSOR
   --------------------------------------------------------- */
const cursorMark = $("#cursor-mark");
let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
let markX = mouseX, markY = mouseY;

window.addEventListener("mousemove", (e) => { mouseX = e.clientX; mouseY = e.clientY; });

function cursorLoop() {
  markX += (mouseX - markX) * 0.32;
  markY += (mouseY - markY) * 0.32;
  if (cursorMark) { cursorMark.style.left = markX + "px"; cursorMark.style.top = markY + "px"; }
  requestAnimationFrame(cursorLoop);
}
cursorLoop();

document.addEventListener("mouseover", (e) => {
  if (e.target.closest("a, button, .tilt, .footstep")) cursorMark?.classList.add("active");
});
document.addEventListener("mouseout", (e) => {
  if (e.target.closest("a, button, .tilt, .footstep")) cursorMark?.classList.remove("active");
});
document.addEventListener("mousedown", () => {
  cursorMark?.classList.remove("click"); void cursorMark?.offsetWidth; cursorMark?.classList.add("click");
});

/* ---------------------------------------------------------
   INTRO — CCTV SURVEILLANCE SEQUENCE
   --------------------------------------------------------- */
const intro = $("#intro");
const cctv = $("#cctv");
const camGroup = $("#camGroup");
const watchSpot = $("#watchSpot");
const tX = $("#tX"), tY = $("#tY");
const footLayer = $("#footsteps-layer");
const introPrompt = $("#introPrompt");
const traceBar = $("#traceBar");
const flash = $("#flash");
const siteNav = $("#siteNav");
const mainContent = $("#mainContent");
const skipBtn = $("#skipIntro");

const ALREADY_SEEN = sessionStorage.getItem("ks_intro_done") === "1";

function endIntro(instant = false) {
  sessionStorage.setItem("ks_intro_done", "1");
  const doReveal = () => {
    intro.classList.add("hidden");
    siteNav.classList.add("in");
    mainContent.classList.add("reveal-main");
    startTyping();
  };
  if (instant) { doReveal(); return; }
  flash.classList.add("go");
  setTimeout(doReveal, 240);
}

if (ALREADY_SEEN) {
  endIntro(true);
} else {
  // camera tracks cursor within intro (rotates the real 3D group, not the perspective wrapper)
  window.addEventListener("mousemove", (e) => {
    const rect = cctv.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / window.innerWidth;
    const dy = (e.clientY - cy) / window.innerHeight;
    const rotY = -18 - dx * 40;
    const rotX = 8 + dy * 26;
    camGroup.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;

    watchSpot.style.left = e.clientX + "px";
    watchSpot.style.top = e.clientY + "px";
    tX.textContent = String(Math.round(e.clientX)).padStart(4, "0");
    tY.textContent = String(Math.round(e.clientY)).padStart(4, "0");
  });

  // footstep path — from bottom-left toward the camera (top-right), shrinking
  const path = [
    { x: 14, y: 84, s: 1.2 },
    { x: 21, y: 75, s: 1.08 },
    { x: 30, y: 66, s: 0.96 },
    { x: 40, y: 56, s: 0.86 },
    { x: 51, y: 46, s: 0.74 },
    { x: 63, y: 35, s: 0.6 },
    { x: 75, y: 24, s: 0.46 },
    { x: 87, y: 13, s: 0.32 },
  ];

  // realistic boot-sole silhouette: rounded heel, narrow arch, wide forefoot + toe line
  const footSVG = (mirror) => `
    <svg viewBox="0 0 100 100">
      <g transform="${mirror ? "scale(-1,1) translate(-100,0)" : ""}">
        <ellipse class="ground" cx="50" cy="54" rx="30" ry="38"/>
        <circle class="ring" cx="50" cy="50" r="30"/>
        <path class="sole" fill="url(#soleGrad)" d="
          M50 4
          C61 4 67 13 66 24
          C65 33 59 36 60 46
          C61 57 70 63 70 76
          C70 90 59 97 47 96
          C35 95 26 87 27 75
          C28 64 36 59 36 48
          C36 38 31 33 33 22
          C35 12 41 4 50 4 Z"/>
        <ellipse class="sole" cx="41" cy="14" rx="5.4" ry="6.4" fill="url(#soleGrad)"/>
        <ellipse class="sole" cx="53" cy="10" rx="4.6" ry="5.6" fill="url(#soleGrad)"/>
        <ellipse class="sole" cx="64" cy="12" rx="4" ry="5" fill="url(#soleGrad)"/>
        <ellipse class="sole" cx="73" cy="18" rx="3.4" ry="4.3" fill="url(#soleGrad)"/>
        <ellipse class="sole" cx="79" cy="27" rx="3" ry="3.8" fill="url(#soleGrad)"/>
      </g>
    </svg>`;

  let nextRequired = 0;
  const steps = [];

  path.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "footstep";
    div.style.left = p.x + "%";
    div.style.top = p.y + "%";
    div.style.setProperty("--s", p.s);
    div.innerHTML = footSVG(i % 2 === 0);
    div.dataset.index = i;
    footLayer.appendChild(div);
    steps.push(div);

    div.addEventListener("click", () => {
      const idx = Number(div.dataset.index);
      if (idx !== nextRequired || div.classList.contains("done")) {
        div.classList.remove("error");
        void div.offsetWidth;
        div.classList.add("error");
        return;
      }
      div.classList.remove("pulse");
      void div.offsetWidth;
      div.classList.add("done", "pulse");
      nextRequired++;
      traceBar.style.width = Math.round((nextRequired / steps.length) * 100) + "%";

      if (nextRequired === 1) {
        introPrompt.textContent = "Keep going →";
      } else if (nextRequired === steps.length) {
        introPrompt.textContent = "TARGET ACQUIRED";
        introPrompt.style.color = "var(--green)";
        setTimeout(() => endIntro(false), 550);
      } else if (nextRequired > steps.length * 0.6) {
        introPrompt.textContent = "Almost there →";
      }
    });
  });

  // reveal footsteps staggered, ~2s after load
  setTimeout(() => {
    steps.forEach((div, i) => {
      setTimeout(() => div.classList.add("show"), i * 220);
    });
    introPrompt.classList.add("show");
  }, 2000);

  skipBtn.addEventListener("click", () => endIntro(false));
}

/* ---------------------------------------------------------
   LIVE CLOCK (ID card stamp)
   --------------------------------------------------------- */
const clockStamp = $("#clockStamp");
function tickClock() {
  if (!clockStamp) return;
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  clockStamp.textContent = `${hh}:${mm}:${ss}`;
}
tickClock();
setInterval(tickClock, 1000);

/* ---------------------------------------------------------
   TYPED ROLE LINE
   --------------------------------------------------------- */
const roles = [
  "Penetration Tester // VAPT Specialist",
  "OWASP Top 10 — Offensive Focus",
  "Malware Analysis & Honeypot Research",
  "AI-SOC Pipeline Builder",
  "Cybersecurity Undergraduate, Amity University",
];
const roleEl = $("#typedRole");
let roleIdx = 0, charIdx = 0, deleting = false, typingStarted = false;

function typeLoop() {
  if (!roleEl) return;
  const current = roles[roleIdx];
  if (!deleting) {
    charIdx++;
    roleEl.innerHTML = current.slice(0, charIdx) + '<span class="cursor">&nbsp;</span>';
    if (charIdx === current.length) { deleting = true; setTimeout(typeLoop, 1500); return; }
  } else {
    charIdx--;
    roleEl.innerHTML = current.slice(0, charIdx) + '<span class="cursor">&nbsp;</span>';
    if (charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; }
  }
  setTimeout(typeLoop, deleting ? 30 : 60);
}
function startTyping() {
  if (typingStarted) return;
  typingStarted = true;
  typeLoop();
}

/* ---------------------------------------------------------
   SCROLL REVEAL
   --------------------------------------------------------- */
const revealEls = $$(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => io.observe(el));

/* ---------------------------------------------------------
   3D TILT ON CARDS
   --------------------------------------------------------- */
$$(".tilt").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateZ(4px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(700px) rotateY(0) rotateX(0) translateZ(0)";
  });
});

/* ---------------------------------------------------------
   MOBILE MENU
   --------------------------------------------------------- */
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));
}

/* ---------------------------------------------------------
   NAV SHADOW ON SCROLL
   --------------------------------------------------------- */
window.addEventListener("scroll", () => {
  siteNav.style.boxShadow = window.scrollY > 10 ? "0 8px 30px -12px rgba(0,0,0,0.6)" : "none";
});
