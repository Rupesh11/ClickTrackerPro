// ✅ Your job: JavaScript only.
// Rules:
// 1) One state variable: clicks
// 2) Buttons only change clicks, then call updateUI()
// 3) updateUI() updates ALL UI (number, color, message, progress, disabled states)

const countEl = document.getElementById("count");
const statusEl = document.getElementById("status");
const progressBarEl = document.getElementById("progress-bar");
const progressTextEl = document.getElementById("progress-text");

const btnDec = document.getElementById("btn-dec");
const btnReset = document.getElementById("btn-reset");
const btnInc = document.getElementById("btn-inc");

let clicks = 0;

btnInc.addEventListener("click", () => {
  clicks++;
  updateUI();
});

btnDec.addEventListener("click", () => {
  clicks--;
  updateUI();
});

btnReset.addEventListener("click", () => {
  clicks = 0;
  updateUI();
});

function updateUI() {
  // TODO:
  // 1) Render clicks into countEl
  // 2) Set count color based on clicks range:
  //    0 => white, 1-9 => yellow, 10-19 => green, 20+ => cyan
  // 3) Set status message based on clicks range
  // 4) Progress bar:
  //    max = 20
  //    width = (clicks/20)*100, capped at 100
  //    progressText: "X / 20"
  // 5) Disable btnDec when clicks === 0
  let percent = (clicks / 20) * 100;
  if (percent > 100) percent = 100;

  countEl.textContent = clicks;

  if (clicks > 0 && clicks <= 9) {
    countEl.style.color = "#FFFF00";
    statusEl.textContent = "Warming up";
  } else if (clicks > 9 && clicks <= 19) {
    countEl.style.color = "#008000";
    statusEl.textContent = "Nice pace";
  } else if (clicks > 19) {
    countEl.style.color = "#00FFFF";
    statusEl.textContent = "Beast mode";
  } else {
    countEl.style.color = "#FFFFFF";
    statusEl.textContent = "Start Clicking";
  }

  btnDec.disabled = clicks === 0;

  progressBarEl.style.width = percent + "%";
  progressTextEl.textContent = `${clicks} / 20`;
}

// TODO: add event listeners
// - btnInc: clicks++
// - btnDec: if clicks > 0 then clicks--
// - btnReset: clicks = 0
// After changing clicks, call updateUI()

updateUI();
