const chapters = [...document.querySelectorAll(".chapter")];
const navLinks = [...document.querySelectorAll(".chapter-nav a")];
const completionBoxes = [...document.querySelectorAll("[data-complete]")];
const progressBar = document.querySelector(".progress-bar");
const progressText = document.querySelector(".progress-text");
const searchInput = document.querySelector(".search");
const noResults = document.querySelector(".no-results");
const sidebar = document.querySelector(".sidebar");
const menuButton = document.querySelector(".menu-button");

const storageKey = "gitlab-ci-tutorial-progress-v1";

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch {
    return {};
  }
}

function updateProgress() {
  const progress = readProgress();
  const completeCount = chapters.filter((chapter) => progress[chapter.id]).length;
  const percentage = chapters.length ? (completeCount / chapters.length) * 100 : 0;
  progressBar.style.width = `${percentage}%`;
  progressText.textContent = `${completeCount}/${chapters.length}`;
}

completionBoxes.forEach((box) => {
  const progress = readProgress();
  box.checked = Boolean(progress[box.dataset.complete]);
  box.addEventListener("change", () => {
    const next = readProgress();
    next[box.dataset.complete] = box.checked;
    localStorage.setItem(storageKey, JSON.stringify(next));
    updateProgress();
  });
});

updateProgress();

document.querySelectorAll(".copy").forEach((button) => {
  button.addEventListener("click", async () => {
    const code = button.closest(".code-block").querySelector("code").textContent;
    await navigator.clipboard.writeText(code);
    const original = button.textContent;
    button.textContent = "已复制";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.hash === `#${visible.target.id}`);
    });
  },
  { rootMargin: "-15% 0px -70% 0px", threshold: [0, 0.1, 0.4] },
);

chapters.forEach((chapter) => observer.observe(chapter));

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLowerCase();
  let matches = 0;
  navLinks.forEach((link) => {
    const chapter = document.querySelector(link.hash);
    const matched = !keyword || chapter.textContent.toLowerCase().includes(keyword);
    link.hidden = !matched;
    if (matched) matches += 1;
  });
  noResults.style.display = matches ? "none" : "block";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => sidebar.classList.remove("open"));
});

menuButton.addEventListener("click", () => {
  sidebar.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(sidebar.classList.contains("open")));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    sidebar.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});
