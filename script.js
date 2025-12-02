// Picture-based addition quiz for 1st-standard students

const questions = [
  { imgObject: "img/apple.png", count1: 1, count2: 1, options: [1, 2, 3, 4], answer: 2 },
  { imgObject: "img/apple.png", count1: 2, count2: 2, options: [3, 4, 5, 6], answer: 4 },
  { imgObject: "img/apple.png", count1: 3, count2: 1, options: [3, 4, 5, 6], answer: 4 },
  { imgObject: "img/apple.png", count1: 4, count2: 2, options: [5, 6, 7, 8], answer: 6 },
  { imgObject: "img/apple.png", count1: 5, count2: 3, options: [7, 8, 9, 6], answer: 8 },
  { imgObject: "img/banana.png", count1: 1, count2: 3, options: [3, 4, 5, 2], answer: 4 },
  { imgObject: "img/banana.png", count1: 2, count2: 4, options: [5, 6, 7, 8], answer: 6 },
  { imgObject: "img/banana.png", count1: 3, count2: 3, options: [5, 6, 7, 8], answer: 6 },
  { imgObject: "img/banana.png", count1: 4, count2: 1, options: [4, 5, 6, 7], answer: 5 },
  { imgObject: "img/banana.png", count1: 5, count2: 2, options: [6, 7, 8, 9], answer: 7 },
  { imgObject: "img/star.png", count1: 2, count2: 1, options: [2, 3, 4, 5], answer: 3 },
  { imgObject: "img/star.png", count1: 3, count2: 2, options: [4, 5, 6, 7], answer: 5 },
  { imgObject: "img/star.png", count1: 4, count2: 4, options: [7, 8, 9, 6], answer: 8 },
  { imgObject: "img/star.png", count1: 5, count2: 1, options: [5, 6, 7, 8], answer: 6 },
  { imgObject: "img/star.png", count1: 3, count2: 5, options: [7, 8, 9, 6], answer: 8 },
  { imgObject: "img/apple.png", count1: 6, count2: 1, options: [6, 7, 8, 9], answer: 7 },
  { imgObject: "img/apple.png", count1: 6, count2: 2, options: [7, 8, 9, 10], answer: 8 },
  { imgObject: "img/apple.png", count1: 6, count2: 3, options: [8, 9, 10, 11], answer: 9 },
  { imgObject: "img/apple.png", count1: 4, count2: 5, options: [8, 9, 10, 11], answer: 9 },
  { imgObject: "img/apple.png", count1: 5, count2: 5, options: [9, 10, 11, 12], answer: 10 },
  { imgObject: "img/banana.png", count1: 6, count2: 4, options: [9, 10, 11, 12], answer: 10 },
  { imgObject: "img/banana.png", count1: 7, count2: 1, options: [7, 8, 9, 10], answer: 8 },
  { imgObject: "img/banana.png", count1: 7, count2: 2, options: [8, 9, 10, 11], answer: 9 },
  { imgObject: "img/banana.png", count1: 7, count2: 3, options: [9, 10, 11, 12], answer: 10 },
  { imgObject: "img/banana.png", count1: 4, count2: 6, options: [9, 10, 11, 12], answer: 10 },
  { imgObject: "img/star.png", count1: 6, count2: 5, options: [10, 11, 12, 13], answer: 11 },
  { imgObject: "img/star.png", count1: 7, count2: 4, options: [10, 11, 12, 13], answer: 11 },
  { imgObject: "img/star.png", count1: 8, count2: 1, options: [8, 9, 10, 11], answer: 9 },
  { imgObject: "img/star.png", count1: 8, count2: 2, options: [9, 10, 11, 12], answer: 10 },
  { imgObject: "img/star.png", count1: 5, count2: 6, options: [10, 11, 12, 13], answer: 11 },
  { imgObject: "img/apple.png", count1: 8, count2: 3, options: [10, 11, 12, 13], answer: 11 },
  { imgObject: "img/apple.png", count1: 9, count2: 1, options: [9, 10, 11, 12], answer: 10 },
  { imgObject: "img/apple.png", count1: 9, count2: 2, options: [10, 11, 12, 13], answer: 11 },
  { imgObject: "img/apple.png", count1: 9, count2: 3, options: [11, 12, 13, 14], answer: 12 },
  { imgObject: "img/apple.png", count1: 7, count2: 5, options: [11, 12, 13, 14], answer: 12 },
  { imgObject: "img/banana.png", count1: 8, count2: 4, options: [11, 12, 13, 14], answer: 12 },
  { imgObject: "img/banana.png", count1: 6, count2: 6, options: [11, 12, 13, 14], answer: 12 },
  { imgObject: "img/banana.png", count1: 9, count2: 4, options: [12, 13, 14, 15], answer: 13 },
  { imgObject: "img/banana.png", count1: 10, count2: 2, options: [11, 12, 13, 14], answer: 12 },
  { imgObject: "img/star.png", count1: 8, count2: 5, options: [12, 13, 14, 15], answer: 13 },
  { imgObject: "img/star.png", count1: 9, count2: 5, options: [13, 14, 15, 16], answer: 14 },
  { imgObject: "img/star.png", count1: 10, count2: 3, options: [12, 13, 14, 15], answer: 13 },
  { imgObject: "img/star.png", count1: 7, count2: 6, options: [12, 13, 14, 15], answer: 13 },
  { imgObject: "img/apple.png", count1: 10, count2: 4, options: [13, 14, 15, 16], answer: 14 },
  { imgObject: "img/apple.png", count1: 9, count2: 6, options: [14, 15, 16, 17], answer: 15 },
  { imgObject: "img/apple.png", count1: 8, count2: 7, options: [14, 15, 16, 17], answer: 15 },
  { imgObject: "img/banana.png", count1: 10, count2: 5, options: [14, 15, 16, 17], answer: 15 },
  { imgObject: "img/star.png", count1: 10, count2: 6, options: [15, 16, 17, 18], answer: 16 },
  { imgObject: "img/star.png", count1: 9, count2: 8, options: [16, 17, 18, 19], answer: 17 },
  { imgObject: "img/banana.png", count1: 8, count2: 6, options: [13, 14, 15, 16], answer: 14 },
];

const questionNumberEl = document.getElementById("questionNumber");
const progressTextEl = document.getElementById("progressText");
const progressBarEl = document.getElementById("progressBar");
const optionsContainer = document.getElementById("optionsContainer");
const groupOneEl = document.getElementById("groupOne");
const groupTwoEl = document.getElementById("groupTwo");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const scoreText = document.getElementById("scoreText");
const restartBtn = document.getElementById("restartBtn");

let currentIndex = 0;
let score = 0;
let lockOptions = false;

// Inline placeholders so you see fruit icons even without local files
const INLINE_PLACEHOLDERS = {
  "img/apple.png":
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' rx='22' fill='%23fff1e6'/%3E%3Cellipse cx='60' cy='65' rx='34' ry='30' fill='%23ff7f50'/%3E%3Cellipse cx='60' cy='45' rx='22' ry='18' fill='%23ff6347'/%3E%3Cpath d='M60 30c-4 0-7-3-7-7s5-12 7-12 7 8 7 12-3 7-7 7Z' fill='%230a7a27'/%3E%3Cpath d='M63 18c6 6 11 9 18 9' stroke='%230a7a27' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E",
  "img/banana.png":
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' rx='22' fill='%23fffbe6'/%3E%3Cpath d='M26 72c12 18 34 30 62 22 4-1 6 3 2 5-28 14-63 0-74-26-1-4 5-6 10-1Z' fill='%23ffd447'/%3E%3Cpath d='M82 90c-9-1-17-4-24-9' stroke='%23f3a712' stroke-width='4' stroke-linecap='round'/%3E%3Cpath d='M90 94c0-5 5-7 9-7' stroke='%239c7710' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E",
  "img/star.png":
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' rx='22' fill='%23f1f7ff'/%3E%3Cpath d='M60 18 70 44l28 2-22 17 8 26-24-14-24 14 8-26-22-17 28-2 10-26Z' fill='%23ffd166' stroke='%23f4a700' stroke-width='4' stroke-linejoin='round'/%3E%3C/svg%3E",
};
const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' rx='18' fill='%23ffe9d9'/%3E%3Ccircle cx='60' cy='60' r='36' fill='%23ff8a3d'/%3E%3Ctext x='60' y='68' font-size='28' font-family='Arial' font-weight='bold' fill='%23fff' text-anchor='middle'%3E%2B%3C/text%3E%3C/svg%3E";

// Build image tiles for each count to visualize the numbers
function renderImageGroup(container, count, src) {
  container.innerHTML = "";
  for (let i = 0; i < count; i += 1) {
    const img = document.createElement("img");
    img.src = src;
    img.onerror = () => {
      img.onerror = null; // prevent loop
      img.src = INLINE_PLACEHOLDERS[src] || FALLBACK_IMAGE;
    };
    img.alt = "item";
    container.appendChild(img);
  }
}

function renderQuestion() {
  if (currentIndex >= questions.length) {
    showResult();
    return;
  }

  const { imgObject, count1, count2, options } = questions[currentIndex];

  questionNumberEl.textContent = `Question ${currentIndex + 1}`;
  renderImageGroup(groupOneEl, count1, imgObject);
  renderImageGroup(groupTwoEl, count2, imgObject);

  optionsContainer.innerHTML = "";
  options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${String.fromCharCode(65 + idx)}. ${opt}`;
    btn.addEventListener("click", () => handleAnswer(opt, btn));
    optionsContainer.appendChild(btn);
  });

  updateProgress();
  lockOptions = false;
}

function handleAnswer(selectedValue, btnEl) {
  if (lockOptions) return;
  lockOptions = true;

  const correctValue = questions[currentIndex].answer;
  const optionButtons = Array.from(optionsContainer.querySelectorAll("button"));

  optionButtons.forEach((button) => {
    const value = Number(button.textContent.split(". ")[1]);
    button.disabled = true;
    if (value === correctValue) {
      button.classList.add("correct");
    }
    if (value === selectedValue && selectedValue !== correctValue) {
      button.classList.add("wrong");
    }
  });

  if (selectedValue === correctValue) {
    score += 1;
  }

  setTimeout(() => {
    currentIndex += 1;
    renderQuestion();
  }, 600);
}

function updateProgress() {
  const total = questions.length;
  const progress = (currentIndex / total) * 100;
  progressBarEl.style.width = `${progress}%`;
  progressTextEl.textContent = `Question ${currentIndex + 1} of ${total}`;
}

function showResult() {
  quizCard.hidden = true;
  resultCard.hidden = false;
  progressBarEl.style.width = "100%";
  progressTextEl.textContent = "All questions answered!";
  scoreText.textContent = `You scored ${score} out of ${questions.length}!`;
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  quizCard.hidden = false;
  resultCard.hidden = true;
  renderQuestion();
}

restartBtn.addEventListener("click", restartQuiz);

renderQuestion();
