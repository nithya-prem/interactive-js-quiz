// Data: Questions Array
const questions = [
  {
    question: "Which keyword is used to declare a block-scoped variable in JavaScript?",
    options: ["var", "let", "set", "declare"],
    answer: "let"
  },
  {
    question: "What does DOM stand for?",
    options: ["Data Object Model", "Document Object Model", "Digital Option Method", "Desktop Oriented Mode"],
    answer: "Document Object Model"
  },
  {
    question: "Which array method adds one or more elements to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()"
  },
  {
    question: "Which event triggers when a user clicks on an HTML element?",
    options: ["onhover", "onchange", "onclick", "onload"],
    answer: "onclick"
  },
  {
    question: "How do you check the number of elements in an array named 'items'?",
    options: ["items.count", "items.length", "items.size()", "items.index"],
    answer: "items.length"
  },
  {
    question: "What is the correct syntax for an arrow function with no parameters?",
    options: ["function() => {}", "() => {}", "=> {}", "def () => {}"],
    answer: "() => {}"
  },
  {
    question: "Which DOM method is used to select a single element by its ID?",
    options: ["document.querySelector()", "document.getElementById()", "document.getElementsByClassName()", "Both 1 and 2"],
    answer: "Both 1 and 2"
  },
  {
    question: "What value is returned when accessing an object key that does not exist?",
    options: ["null", "false", "undefined", "0"],
    answer: "undefined"
  }
];

// State Variables
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const progressText = document.getElementById("progress-text");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

// Initialize Quiz
function loadQuestion() {
  const q = questions[currentQuestionIndex];
  
  // Reset UI State
  nextBtn.disabled = true;
  optionsContainer.innerHTML = "";
  
  // Update Header Text
  progressText.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionText.textContent = q.question;

  // Render Option Buttons Dynamically
  q.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option-btn");
    btn.addEventListener("click", () => handleSelectOption(btn, option, q.answer));
    optionsContainer.appendChild(btn);
  });
}

// Handle Answer Selection
function handleSelectOption(selectedBtn, selectedAnswer, correctAnswer) {
  const allButtons = optionsContainer.querySelectorAll(".option-btn");

  // Disable all options once an answer is selected
  allButtons.forEach((btn) => (btn.disabled = true));

  // Check Answer & Apply Styles
  if (selectedAnswer === correctAnswer) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    // Reveal correct answer
    allButtons.forEach((btn) => {
      if (btn.textContent === correctAnswer) {
        btn.classList.add("correct");
      }
    });
  }

  // Enable Next button
  nextBtn.disabled = false;
}

// Show Final Score
function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  let feedback = "";
  if (score === 8) feedback = "Perfect score! Outstanding job! 🏆🎉";
  else if (score >= 5) feedback = "Great work! You have a solid grasp of JS basics.⭐👏";
  else feedback = "Keep practicing! Review Sessions 16 to 21 and try again💪📚";

  scoreText.textContent = `You scored ${score} out of ${questions.length} — ${feedback}`;
}

// Event Listeners
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

// Start Quiz on Script Load
loadQuestion();