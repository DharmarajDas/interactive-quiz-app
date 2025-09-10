const startScreen = document.querySelector(".start_screen");
const quizBox = document.querySelector(".quiz_box");
const resultBox = document.querySelector(".result_box");
const startBtn = document.getElementById("startBtn");
const optionList = document.querySelector(".option_list");
const explanationBox = document.querySelector(".explanation");
const nextBtn = document.querySelector(".next_btn");
const completeText = document.querySelector(".complete_text");
const scoreText = document.querySelector(".score_text");
const reviewBox = document.querySelector(".review_answers");
const timerSec = document.querySelector(".timer_sec");
const timeText = document.querySelector(".time_left_txt");
const progressFill = document.querySelector(".progress_fill");

let userName = "";
let selectedCategory = "";
let currentQuestions = [];
let queCount = 0;
let userScore = 0;
let userAnswers = [];
let timeValue = 15;
let counter;

startBtn.onclick = () => {
  userName = document.getElementById("username").value.trim();
  selectedCategory = document.getElementById("categorySelect").value;
  if (!userName) {
    alert("Please enter your name!");
    return;
  }
  currentQuestions = shuffleArray([...questions[selectedCategory]]);
  queCount = 0;
  userScore = 0;
  userAnswers = [];
  startScreen.classList.remove("active");
  quizBox.classList.add("active");
  showQuestion(queCount);
  startTimer(timeValue);
};

function showQuestion(index) {
  const queText = document.querySelector(".que_text");
  let q = currentQuestions[index];
  queText.innerHTML = `<span>${index + 1}. ${q.question}</span>`;
  explanationBox.innerHTML = "";
  let shuffledOptions = shuffleArray([...q.options]);
  optionList.innerHTML = shuffledOptions
    .map(opt => `<div class="option"><span>${opt}</span></div>`)
    .join("");
  const optionElems = optionList.querySelectorAll(".option");
  optionElems.forEach(opt => {
    opt.onclick = () => optionSelected(opt, q);
  });
  nextBtn.classList.remove("show");
  resetTimer();
}

function optionSelected(selected, question) {
  clearInterval(counter);
  let userAns = selected.textContent;
  let correctAns = question.answer;
  let explanation = question.explanation;
  if (userAns === correctAns) {
    selected.classList.add("correct");
    userScore++;
  } else {
    selected.classList.add("incorrect");
    [...optionList.children].forEach(opt => {
      if (opt.textContent === correctAns) opt.classList.add("correct");
    });
  }
  [...optionList.children].forEach(opt => opt.classList.add("disabled"));
  explanationBox.innerHTML = `<strong>Explanation:</strong> ${explanation}`;
  userAnswers.push({ question: question.question, your: userAns, correct: correctAns, exp: explanation });
  nextBtn.classList.add("show");
}

nextBtn.onclick = () => {
  if (queCount < currentQuestions.length - 1) {
    queCount++;
    showQuestion(queCount);
    startTimer(timeValue);
  } else {
    showResult();
  }
};

function showResult() {
  quizBox.classList.remove("active");
  resultBox.classList.add("active");
  completeText.innerHTML = `Well done, ${userName}!`;
  scoreText.innerHTML = `You got ${userScore} out of ${currentQuestions.length}`;
  reviewBox.innerHTML = userAnswers.map(ans =>
    `<div>
      <p><strong>Q:</strong> ${ans.question}</p>
      <p><strong>Your Answer:</strong> ${ans.your}</p>
      <p><strong>Correct:</strong> ${ans.correct}</p>
      <p><strong>Explanation:</strong> ${ans.exp}</p>
    </div>`
  ).join("");
}

function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function startTimer(time) {
  timerSec.textContent = time;
  let elapsed = 0;
  progressFill.style.width = "0%";
  counter = setInterval(() => {
    time--;
    elapsed++;
    timerSec.textContent = time >= 0 ? (time < 10 ? "0" + time : time) : "00";
    let percent = (elapsed / 15) * 100;
    progressFill.style.width = percent + "%";
    if (time < 0) {
      clearInterval(counter);
      timeText.textContent = "Time Off";
      autoSelectCorrect();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(counter);
  timerSec.textContent = timeValue;
  progressFill.style.width = "0%";
  timeText.textContent = "Time Left";
}

function autoSelectCorrect() {
  let question = currentQuestions[queCount];
  let correctAns = question.answer;
  [...optionList.children].forEach(opt => {
    if (opt.textContent === correctAns) opt.classList.add("correct");
    opt.classList.add("disabled");
  });
  explanationBox.innerHTML = `<strong>Explanation:</strong> ${question.explanation}`;
  userAnswers.push({ question: question.question, your: "No Answer", correct: correctAns, exp: question.explanation });
  nextBtn.classList.add("show");
}

document.querySelector(".restart").onclick = () => {
  resultBox.classList.remove("active");
  startScreen.classList.add("active");
};

document.querySelector(".quit").onclick = () => {
  window.location.reload();
};