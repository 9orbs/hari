const btn = document.getElementById("celebrateBtn");
const heading = document.getElementById("typeHeading");
const bodyText = document.getElementById("typeBody");
const balloons = document.querySelector(".balloons");
const song = document.getElementById("birthdaySong");

btn.addEventListener("click", () => {
  btn.style.display = "none";
  song.volume = 0.6;
  song.play();
  releaseBalloons();
  typeHeading(() => showBodyText());
});

/* ✍️ Type heading */
function typeHeading(callback) {
  const text = heading.dataset.text;
  let i = 0;
  heading.innerHTML = "";

  function type() {
    if (i < text.length) {
      heading.innerHTML += text[i] === "\n" ? "<br>" : text[i];
      i++;
      setTimeout(type, 70);
    } else {
      callback();
    }
  }
  type();
}

/* 📜 Body text line-by-line */
function showBodyText() {
  const lines = bodyText.dataset.text.trim().split("\n");
  bodyText.innerHTML = "";
  let index = 0;

  function showLine() {
    if (index < lines.length) {
      const p = document.createElement("p");
      p.textContent = lines[index];
      p.style.opacity = "0";
      p.style.transition = "opacity 1s";
      bodyText.appendChild(p);
      requestAnimationFrame(() => p.style.opacity = "1");
      index++;
      setTimeout(showLine, 850);
    }
  }
  showLine();
}

/* 🎈 Realistic balloons */
function releaseBalloons() {
  const colors = ["#ff7aa2", "#ffd6a5", "#caffbf", "#a0c4ff", "#bdb2ff"];

  for (let i = 0; i < 25; i++) {
    const b = document.createElement("div");
    b.className = "balloon";

    const size = 40 + Math.random() * 40;
    b.style.width = size + "px";
    b.style.height = size * 1.2 + "px";
    b.style.left = Math.random() * 100 + "vw";
    b.style.background = colors[Math.floor(Math.random() * colors.length)];
    b.style.animationDuration = 7 + Math.random() * 6 + "s";

    balloons.appendChild(b);
    setTimeout(() => b.remove(), 15000);
  }
}
document.getElementById("beginBtn").addEventListener("click", () => {
  document.body.style.transition = "opacity 1.2s ease";
  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "puzzle1.html";
  }, 1200);
});
