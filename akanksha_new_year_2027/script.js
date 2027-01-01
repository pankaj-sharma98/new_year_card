const roomContent = {
  memories: {
    kicker: "ROOM 01 · OUR MEMORIES",
    title: "Little moments, forever.",
    body: "I wish I could put every laugh, every late-night conversation, every silly little moment into a gallery and visit it whenever I miss you. This room is waiting for our favourite memories — the ones already made, and all the ones still on their way."
  },
  reasons: {
    kicker: "ROOM 02 · WHY YOU",
    title: "It has always been you.",
    body: "Your smile. The way you make ordinary conversations feel special. Your presence, even through a screen. The comfort of knowing there is someone out there who makes my world softer. I could write a thousand reasons, Baby, and still miss a few."
  },
  promise: {
    kicker: "ROOM 03 · MY 2027 PROMISE",
    title: "Closer, one day at a time.",
    body: "I promise to keep choosing us — through busy days, missed calls, time-zone maths and the distance between goodbyes and hellos. I promise to make time, to listen, to celebrate your wins, and to remind you that you never have to earn my love."
  },
  wish: {
    kicker: "ROOM 04 · MAKE A WISH",
    title: "One wish for us.",
    body: "My wish is simple: more shared sunsets, spontaneous calls, silly photos, safe journeys, and a day when distance is just a story we tell. Until then, look up at the same sky and remember — someone is wishing for you, too."
  }
};

const modal = document.getElementById("roomModal");
const modalKicker = document.getElementById("modalKicker");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

document.querySelectorAll(".room").forEach(room => {
  room.addEventListener("click", () => {
    const content = roomContent[room.dataset.room];
    modalKicker.textContent = content.kicker;
    modalTitle.textContent = content.title;
    modalText.textContent = content.body;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.getElementById("wishButton").addEventListener("click", () => {
  const response = document.getElementById("wishResponse");
  response.textContent = "Wish sent. Somewhere under these same stars, I'm thinking of you. ♡";
  document.getElementById("wishButton").textContent = "A wish, just for us  ✦";
});

// Sound is intentionally opt-in. Add your own licensed audio file as ambient.mp3 to enable it.
const soundToggle = document.getElementById("soundToggle");
soundToggle.addEventListener("click", () => {
  soundToggle.querySelector("span").textContent = "Add your own audio";
  soundToggle.setAttribute("aria-label", "Ambient audio is not configured");
});


// Envelope intro: the visitor opens the letter before entering the experience.
const letterIntro = document.getElementById("letterIntro");
const openLetter = document.getElementById("openLetter");
if (letterIntro && openLetter) {
  document.body.classList.add("intro-locked");
  openLetter.addEventListener("click", () => {
    openLetter.classList.add("opening");
    window.setTimeout(() => {
      letterIntro.classList.add("is-opening");
      document.body.classList.remove("intro-locked");
      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    }, 850);
    window.setTimeout(() => letterIntro.remove(), 1900);
  });
}

// Reading progress and active section markers make the long page feel like chapters.
const progressBar = document.getElementById("scrollProgress");
const pageLinks = [...document.querySelectorAll("#pageDots a")];
const pageSections = pageLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
function updateScrollDecor() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateScrollDecor, { passive: true });
updateScrollDecor();

if ("IntersectionObserver" in window && pageLinks.length) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = pageSections.indexOf(entry.target);
        pageLinks.forEach((link, i) => link.classList.toggle("active", i === index));
      }
    });
  }, { rootMargin: "-38% 0px -38% 0px" });
  pageSections.forEach(section => section && sectionObserver.observe(section));
}


// The final surprise: unfold a letter, rain rose petals, and reveal a personal message.
const finalLetterScene = document.getElementById("finalLetterScene");
const finalLetterTrigger = document.getElementById("finalLetterTrigger");
const closeFinalLetter = document.getElementById("closeFinalLetter");
const typedFinal = document.getElementById("typedFinal");
const finalSignature = document.getElementById("finalSignature");
const petalLayer = document.getElementById("petalLayer");
let typingTimer = null;
let petalTimer = null;

const finalMessage = "I don't know what every day of 2027 will look like, but I know who I want in all of them. You.\n\nDifferent rooms or time zones can't touch what you mean to me. You're my first wish of this year, and I can't wait for the day I can hold you close again.\n\nUntil then, let every sunrise remind you that you are loved, every night remind you that you are missed, and every mile remind us that we're still moving toward each other.";

function makePetal() {
  if (!petalLayer || !finalLetterScene?.classList.contains("open")) return;
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.animationDuration = `${7 + Math.random() * 7}s`;
  petal.style.animationDelay = `${Math.random() * 1.5}s`;
  petal.style.transform = `rotate(${Math.random() * 180}deg)`;
  petalLayer.appendChild(petal);
  window.setTimeout(() => petal.remove(), 16000);
}

function startFinalLetter() {
  if (!finalLetterScene) return;
  finalLetterScene.classList.add("open");
  finalLetterScene.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  typedFinal.textContent = "";
  finalSignature.classList.remove("show");
  let index = 0;
  window.clearInterval(typingTimer);
  typingTimer = window.setInterval(() => {
    typedFinal.textContent += finalMessage[index] || "";
    index += 1;
    if (index >= finalMessage.length) {
      window.clearInterval(typingTimer);
      finalSignature.classList.add("show");
    }
  }, 34);
  window.clearInterval(petalTimer);
  for (let i = 0; i < 14; i++) window.setTimeout(makePetal, i * 170);
  petalTimer = window.setInterval(makePetal, 430);
}

function endFinalLetter() {
  if (!finalLetterScene) return;
  finalLetterScene.classList.remove("open");
  finalLetterScene.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  window.clearInterval(typingTimer);
  window.clearInterval(petalTimer);
}
finalLetterTrigger?.addEventListener("click", startFinalLetter);
closeFinalLetter?.addEventListener("click", endFinalLetter);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") endFinalLetter();
});
