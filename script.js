let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("lapsList");

// Format time as HH:MM:SS.ms
function formatTime(ms) {
  let hours = Math.floor(ms / 3600000);
  let minutes = Math.floor((ms % 3600000) / 60000);
  let seconds = Math.floor((ms % 60000) / 1000);
  let centiseconds = Math.floor((ms % 1000) / 10);

  return (
    (hours < 10 ? "0" : "") + hours + ":" +
    (minutes < 10 ? "0" : "") + minutes + ":" +
    (seconds < 10 ? "0" : "") + seconds + "." +
    (centiseconds < 10 ? "0" : "") + centiseconds
  );
}

// Update display
function updateTime() {
  elapsedTime = Date.now() - startTime;
  display.textContent = formatTime(elapsedTime);
}

// Start
startBtn.addEventListener("click", () => {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 10);
    running = true;
  }
});

// Pause
pauseBtn.addEventListener("click", () => {
  if (running) {
    clearInterval(timerInterval);
    running = false;
  }
});

// Reset
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  running = false;
  elapsedTime = 0;
  display.textContent = "00:00:00.00";
  lapsList.innerHTML = "";
});

// Lap
lapBtn.addEventListener("click", () => {
  if (running) {
    const lapTime = formatTime(elapsedTime);
    const li = document.createElement("li");
    li.textContent = `Lap ${lapsList.children.length + 1}: ${lapTime}`;
    lapsList.prepend(li);
  }
});
