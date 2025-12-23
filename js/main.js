const panels = document.querySelectorAll(".panel");

window.addEventListener("scroll", () => {
  const step = window.innerHeight * 0.8;
  const index = Math.min(
    panels.length - 1,
    Math.floor(window.scrollY / step)
  );

  panels.forEach((panel, i) => {
    panel.classList.toggle("active", i === index);
  });
});

/* Music */
document.getElementById("musicBtn").onclick = () => {
  document.getElementById("bgMusic").play();
};

/* Floating cakes */
function createFloat() {
  const el = document.createElement("div");
  el.className = "float";
  el.innerText = "🎂";
  el.style.left = Math.random() * 100 + "vw";
  el.style.animationDuration = 4 + Math.random() * 4 + "s";
  document.getElementById("float-layer").appendChild(el);

  setTimeout(() => el.remove(), 8000);
}

setInterval(createFloat, 500);
