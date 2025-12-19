const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.querySelector(".question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("performance-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "Who is the main protagonist of the anime 'Naruto'?",
    answers: [
      { text: "Sasuke Uchiha", correct: false },
      { text: "Naruto Uzumaki", correct: true },
      { text: "Kakashi Hatake", correct: false },
      { text: "Madara Uchiha", correct: false },
    ],
  },
  {
    question: "In 'Attack on Titan', what is the name of Eren's home town?",
    answers: [
      { text: "Shiganshina District", correct: true },
      { text: "Trost District", correct: false },
      { text: "Mitras", correct: false },
      { text: "Karanes District", correct: false },
    ],
  },
  {
    question: "Which anime features a notebook that can kill people?",
    answers: [
      { text: "One Piece", correct: false },
      { text: "Death Note", correct: true },
      { text: "Bleach", correct: false },
      { text: "Fairy Tail", correct: false },
    ],
  },
  {
    question: "What is the name of Luffy's pirate crew in 'One Piece'?",
    answers: [
      { text: "Whitebeard Pirates", correct: false },
      { text: "Red-Haired Pirates", correct: false },
      { text: "Straw Hat Pirates", correct: true },
      { text: "Blackbeard Pirates", correct: false },
    ],
  },
  {
    question: "In 'Dragon Ball Z', who is Goku's brother?",
    answers: [
      { text: "Raditz", correct: true },
      { text: "Vegeta", correct: false },
      { text: "Piccolo", correct: false },
      { text: "Gohan", correct: false },
    ],
  },
  {
    question: "What is the name of Tanjiro's sister in 'Demon Slayer'?",
    answers: [
      { text: "Mitsuri", correct: false },
      { text: "Shinobu", correct: false },
      { text: "Nezuko", correct: true },
      { text: "Kanae", correct: false },
    ],
  },
  {
    question: "In 'My Hero Academia', what is the name of Deku's Quirk?",
    answers: [
      { text: "One For All", correct: true },
      { text: "All For One", correct: false },
      { text: "Explosion", correct: false },
      { text: "Engine", correct: false },
    ],
  },
  {
    question: "Which anime features a volleyball team called Karasuno?",
    answers: [
      { text: "Haikyuu!!", correct: true },
      { text: "Kuroko no Basket", correct: false },
      { text: "Blue Lock", correct: false },
      { text: "Free!", correct: false },
    ],
  },
  {
    question: "Who is the main protagonist of 'Tokyo Ghoul'?",
    answers: [
      { text: "Ken Kaneki", correct: true },
      { text: "Shuu Tsukiyama", correct: false },
      { text: "Kishou Arima", correct: false },
      { text: "Touka Kirishima", correct: false },
    ],
  },
  {
    question: "In 'Fullmetal Alchemist', what is Edward Elric's missing arm and leg replaced with?",
    answers: [
      { text: "Steel armor", correct: false },
      { text: "Automail", correct: true },
      { text: "Magic metal", correct: false },
      { text: "Titanium bone", correct: false },
    ],
  },
];


// Quiz state vars
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
const totalQuestions = quizQuestions.length;

// event listener
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answersDisabled = false;
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    resultScreen.classList.remove("active");
    totalQuestionsSpan.textContent = totalQuestions;
    showQuestion();
}

function showQuestion() {
    answersDisabled = false;
    const question = quizQuestions[currentQuestionIndex];
    questionText.textContent = question.question;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    scoreSpan.textContent = score;
    
    // Clear previous answers
    answersContainer.innerHTML = "";
    
    // Create answer buttons
    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer-btn";
        button.textContent = answer.text;
        button.addEventListener("click", () => selectAnswer(answer.correct, button));
        answersContainer.appendChild(button);
    });
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    progressBar.style.width = progress + "%";
}

function selectAnswer(isCorrect, button) {
    if (answersDisabled) return;
    answersDisabled = true;
    
    // Disable all buttons
    const allButtons = answersContainer.querySelectorAll(".answer-btn");
    allButtons.forEach(btn => btn.disabled = true);
    
    // Highlight correct/incorrect
    if (isCorrect) {
        button.classList.add("correct");
        score++;
        scoreSpan.textContent = score;
    } else {
        button.classList.add("incorrect");
        // Find and highlight the correct answer
        allButtons.forEach(btn => {
            const answerIndex = Array.from(allButtons).indexOf(btn);
            if (quizQuestions[currentQuestionIndex].answers[answerIndex].correct) {
                btn.classList.add("correct");
            }
        });
    }
    
    // Move to next question after a delay
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < totalQuestions) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreSpan.textContent = score;
    maxScoreSpan.textContent = totalQuestions;
    
    // Performance message
    const percentage = (score / totalQuestions) * 100;
    if (percentage >= 80) {
        resultMessage.textContent = "Excellent! You're an anime expert!";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Good job! You know your anime!";
    } else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! Keep watching more anime!";
    } else {
        resultMessage.textContent = "Keep practicing! Watch more anime!";
    }
}

function restartQuiz() {
    startQuiz();
}
