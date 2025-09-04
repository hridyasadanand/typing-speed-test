const quotes = [
  "Practice makes perfect.",
  "JavaScript is fun to learn.",
  "Typing speed improves with consistency.",
  "Frontend development is creative and logical.",
  "Never stop learning new skills."
];

let timer = document.getElementById("timer");
let wpm = document.getElementById("wpm");
let accuracy = document.getElementById("accuracy");
let quote = document.getElementById("quote");
let input = document.getElementById("input");

let startBtn = document.getElementById("start");
let resetBtn = document.getElementById("reset");

let time = 0;
let interval = null;
let currentQuote = "";
let isTestRunning = false;

function startTest() {
  if (isTestRunning) return;
  isTestRunning = true;

  currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quote.innerText = currentQuote;

  input.disabled = false;
  input.value = "";
  input.focus();

  time = 0;
  timer.innerText = 0;
  wpm.innerText = 0;
  accuracy.innerText = 0;

  interval = setInterval(() => {
    time++;
    timer.innerText = time;
  }, 1000);
}

function endTest() {
  clearInterval(interval);
  isTestRunning = false;
  input.disabled = true;

  let typedText = input.value.trim();
  let correctChars = 0;
  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] === currentQuote[i]) {
      correctChars++;
    }
  }

  let accuracyPercent = ((correctChars / currentQuote.length) * 100).toFixed(2);
  accuracy.innerText = accuracyPercent;

  let words = typedText.split(" ").length;
  let wordsPerMinute = Math.round((words / time) * 60);
  wpm.innerText = isNaN(wordsPerMinute) ? 0 : wordsPerMinute;
}

startBtn.addEventListener("click", startTest);

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  isTestRunning = false;
  input.disabled = true;
  quote.innerText = "Click \"Start Test\" to begin...";
  input.value = "";
  timer.innerText = 0;
  wpm.innerText = 0;
  accuracy.innerText = 0;
});

input.addEventListener("input", () => {
  if (input.value.length === currentQuote.length) {
    endTest();
  }
});
