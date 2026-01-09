const questions = [
  {
    question: "JavaScript ka full form kya hai?",
    options: ["Java Standard Programming", "JustScript Language", "JavaScript Editor", "Java Simple Programming"],
    answer: 2
  },
  {
    question: "JavaScript me variable declare karne ke liye kaunsa keyword use hota hai?",
    options: ["let", "var", "const", "All of the above"],
    answer: 3
  },
  {
    question: "JavaScript me comment kaise likhte hain?",
    options: ["//", "/**/", "Both of the above", "!!"],
    answer: 2
  },
  {
    question: "JavaScript me array ka index kaha se start hota hai?",
    options: ["0", "1", "-1", "Random"],
    answer: 0
  },
  {
    question: "console me output print karne ke liye kaunsa method use hota hai?",
    options: ["print()", "console.log()", "write()", "message()"],
    answer: 1
  }

];

let currentQuestion = 0;
let selected = false;
let score = 0;
let timer;
let timeLeft = 10;

// elements
const questionEl = document.getElementById("question");
const optionButtons = document.querySelectorAll(".optionBtn");
const nextBtn = document.getElementById("nextbtn");

const progressBar = document.getElementById("progress");

// timer display
const timerDisplay = document.createElement("h3");
timerDisplay.style.textAlign = "center";
timerDisplay.style.marginTop = "10px";
questionEl.insertAdjacentElement("afterend", timerDisplay);

// update progress bar function
function updateProgressBar() {
  let percentage = ((currentQuestion + 1) / questions.length) * 100;
  progressBar.style.width = percentage + "%";
}

function startTimer() {
  timeLeft = 10;
  timerDisplay.textContent = `Time: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      autoNext();
    }
  }, 1000);
}

function loadQuestion() {
  selected = false;

  questionEl.textContent = questions[currentQuestion].question;

  optionButtons.forEach((btn, index) => {
    btn.textContent = questions[currentQuestion].options[index];
    btn.style.backgroundColor = "white";
    btn.style.color = "black";
    btn.onclick = () => selectOption(index);
    btn.disabled = false;
  });

  nextBtn.style.opacity = "0.5";

  clearInterval(timer);
  startTimer();

  // ❌ REMOVE updateProgressBar from here
}

function selectOption(index) {
  if (selected) return;

  selected = true;
  nextBtn.style.opacity = "1";
  clearInterval(timer);

  const correctIndex = questions[currentQuestion].answer;

  optionButtons.forEach((btn, i) => btn.disabled = true);

  optionButtons[index].style.backgroundColor =
    index === correctIndex ? "lightgreen" : "salmon";

  optionButtons[correctIndex].style.backgroundColor = "lightgreen";

  if (index === correctIndex) score++;
}

function autoNext() {
  selected = true;
  const correctIndex = questions[currentQuestion].answer;

  optionButtons.forEach((btn, i) => btn.disabled = true);
  optionButtons[correctIndex].style.backgroundColor = "lightgreen";

  setTimeout(() => nextBtn.click(), 500);
}

nextBtn.onclick = () => {
  if (!selected) {
    alert("Please select an answer first!");
    return;
  }

  // ✅ Progress bar update only after answer select
  updateProgressBar();

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showMarksheet();
  }
};

// ✅ Marksheet function
function showMarksheet() {
  questionEl.textContent = "Quiz Complete! Your Marksheet 📄";
  timerDisplay.textContent = "";
  progressBar.style.width = "100%";

  const totalQuestions = questions.length;
  const correctAnswers = score;
  const wrongAnswers = totalQuestions - score;
  const percentage = ((score / totalQuestions) * 100).toFixed(2);

  optionButtons.forEach(btn => btn.style.display = "none");
  nextBtn.style.display = "none";

  const marksheet = document.createElement("div");
  marksheet.style.backgroundColor = "rgba(255,255,255,0.1)";
  marksheet.style.marginTop = "20px";
  marksheet.style.padding = "20px";
  marksheet.style.borderRadius = "10px";
  marksheet.style.color = "white";
  marksheet.style.textAlign = "left";
  marksheet.style.fontSize = "18px";

  marksheet.innerHTML = `
    <p>Total Questions: ${totalQuestions}</p>
    <p>Correct Answers: ${correctAnswers}</p>
    <p>Wrong Answers: ${wrongAnswers}</p>
    <p>Percentage: ${percentage}%</p>
  `;

  questionEl.insertAdjacentElement("afterend", marksheet);
}

loadQuestion();
