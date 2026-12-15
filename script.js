const claimButton = document.querySelector("#claimButton");
const claimForm = document.querySelector("#claimForm");
const resetButton = document.querySelector("#resetButton");
const scamPopup = document.querySelector("#scamPopup");

const brightColors = [
  "#ff006e",
  "#00d9ff",
  "#8cff00",
  "#ff6b00",
  "#a855f7",
  "#ff2d55",
  "#00f5d4",
  "#ffd60a",
];

let colorInterval = null;
let lastColor = "";

function pickRandomColor() {
  const choices = brightColors.filter((color) => color !== lastColor);
  const color = choices[Math.floor(Math.random() * choices.length)];
  lastColor = color;
  return color;
}

function cycleBackgroundColor() {
  document.body.style.backgroundColor = pickRandomColor();
}

function startChaos(event) {
  event.preventDefault();
  claimForm.reset();
  window.clearInterval(colorInterval);
  document.body.classList.add("chaos-active");
  scamPopup.classList.add("is-visible");
  scamPopup.setAttribute("aria-hidden", "false");
  cycleBackgroundColor();
  colorInterval = window.setInterval(cycleBackgroundColor, 350);
}

function resetPage() {
  window.clearInterval(colorInterval);
  colorInterval = null;
  lastColor = "";
  document.body.classList.remove("chaos-active");
  document.body.style.removeProperty("background-color");
  scamPopup.classList.remove("is-visible");
  scamPopup.setAttribute("aria-hidden", "true");
  claimForm.reset();
  claimButton.focus();
}

claimForm.addEventListener("submit", startChaos);
resetButton.addEventListener("click", resetPage);
