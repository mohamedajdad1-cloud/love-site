const pages = document.querySelectorAll(".page");
const music = document.getElementById("bgMusic");

let historyStack = [];

function showPage(id) {
  pages.forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  historyStack.push(id);
}

document.querySelectorAll(".circle").forEach(c => {
  c.addEventListener("click", () => showPage(c.dataset.target));
});

document.querySelectorAll(".back").forEach(b => {
  b.addEventListener("click", goBack);
});

function goBack() {
  historyStack.pop();
  const last = historyStack[historyStack.length - 1] || "menu";
  showPage(last);
}

/* swipe left to go back (iPhone behavior) */
let startX = 0;

document.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", e => {
  const endX = e.changedTouches[0].clientX;
  if (endX - startX > 80) goBack();
});

/* swipe up from home */
document.getElementById("home").addEventListener("touchend", e => {
  showPage("menu");
  music.volume = 0.25;
  music.play();
});

/* languages */
const languages = [
  "I love you","Je t’aime","Te amo","Ich liebe dich",
  "Ti amo","愛してる","사랑해","أحبك","Я тебя люблю"
];

let index = 0;
document.getElementById("languages").addEventListener("click", () => {
  index = (index + 1) % languages.length;
  document.getElementById("loveText").textContent = languages[index];
});
