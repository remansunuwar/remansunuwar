// Tab Switcher Logic
function switchTab(tabName) {
  const tabs = document.querySelectorAll(".nav-tab");
  const homeSec = document.getElementById("home-section");
  const linksSec = document.getElementById("links-section");

  tabs.forEach((tab) => tab.classList.remove("active"));

  if (tabName === "home") {
    tabs[0].classList.add("active");
    linksSec.classList.remove("active");
    homeSec.classList.add("active");
    retriggerAnimations(homeSec);
  } else {
    tabs[1].classList.add("active");
    homeSec.classList.remove("active");
    linksSec.classList.add("active");
    retriggerAnimations(linksSec);
  }
}

// Helper to replay entry animations on tab change
function retriggerAnimations(container) {
  const animElements = container.querySelectorAll(".animate");
  animElements.forEach((el) => {
    el.style.animation = "none";
    el.offsetHeight; // trigger reflow
    el.style.animation = null;
  });
}

// Theme Switcher Logic
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
} else if (!prefersDark) {
  document.documentElement.setAttribute("data-theme", "light");
}

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const targetTheme = currentTheme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", targetTheme);
  localStorage.setItem("theme", targetTheme);
});

//Logic for text animation

const el = document.getElementById("glitch-text");
const ORIGINAL = "Reman";
const GLITCH_WORD = "entrepreneur";
const GLITCH_DURATION = 90; // 1 second
const CYCLE_INTERVAL = 5000; // 3 seconds apart

function setWord(word) {
  el.textContent = word;
  el.dataset.text = word;
}

function runCycle() {
  el.classList.add("glitching");
  setWord(GLITCH_WORD);
  setTimeout(() => {
    setWord(ORIGINAL);
    el.classList.remove("glitching");
  }, GLITCH_DURATION);
}

runCycle();
setInterval(runCycle, CYCLE_INTERVAL);

let typed = new Typed("#typed", {
  strings: ["learning and building", "Building with AI"],
  typeSpeed: 60,
  loop: true,
});


