const root = document.documentElement;
const langButton = document.querySelector(".lang-switch");
const langActive = document.querySelector(".lang-active");
let language = "ja";

langButton.addEventListener("click", () => {
  language = language === "ja" ? "en" : "ja";
  document.documentElement.lang = language;
  langActive.textContent = language === "ja" ? "JP" : "EN";
  langButton.querySelectorAll("span")[2].textContent = language === "ja" ? "EN" : "JP";

  document.querySelectorAll("[data-ja][data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(element);
});

const cursor = document.querySelector(".cursor");
window.addEventListener("pointermove", (event) => {
  if (window.matchMedia("(pointer: fine)").matches) {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  }
});

document.querySelectorAll("a, button").forEach((element) => {
  element.addEventListener("pointerenter", () => cursor.classList.add("active"));
  element.addEventListener("pointerleave", () => cursor.classList.remove("active"));
});
