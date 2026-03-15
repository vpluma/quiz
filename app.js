// ---- ALL QUIZ QUESTIONS ----
// Each question has: the question text, 4 answers, and the index of the correct answer
var allQuestions = [
  {
    question: "What is the largest planet in our solar system?",
    answers: ["Earth", "Saturn", "Jupiter", "Mars"],
    correct: 2
  },
  {
    question: "How many sides does a hexagon have?",
    answers: ["5", "6", "7", "8"],
    correct: 1
  },
  {
    question: "What is the capital of France?",
    answers: ["London", "Berlin", "Madrid", "Paris"],
    correct: 3
  },
  {
    question: "Which animal is the fastest on land?",
    answers: ["Lion", "Horse", "Cheetah", "Leopard"],
    correct: 2
  },
  {
    question: "How many continents are there on Earth?",
    answers: ["5", "6", "7", "8"],
    correct: 2
  },
  {
    question: "What color do you get when you mix red and blue?",
    answers: ["Green", "Purple", "Orange", "Brown"],
    correct: 1
  },
  {
    question: "How many legs does a spider have?",
    answers: ["6", "8", "10", "12"],
    correct: 1
  },
  {
    question: "What is 12 x 12?",
    answers: ["124", "132", "144", "148"],
    correct: 2
  },
  {
    question: "Which planet is closest to the Sun?",
    answers: ["Venus", "Earth", "Mars", "Mercury"],
    correct: 3
  },
  {
    question: "What gas do plants breathe in to make food?",
    answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    correct: 2
  }
];


// ---- GAME STATE ----
var questions       = [];  // the 5 randomly picked questions for this round
var currentIndex    = 0;   // which question we are on
var score           = 0;
var answered        = false; // did the player already click an answer?


// ---- PICK 5 RANDOM QUESTIONS ----
function pickQuestions() {
  // Shuffle all questions, then take the first 5
  var shuffled = allQuestions.slice(); // make a copy

  for (var i = shuffled.length - 1; i > 0; i--) {
    var r = Math.floor(Math.random() * (i + 1));
    var temp      = shuffled[i];
    shuffled[i]   = shuffled[r];
    shuffled[r]   = temp;
  }

  return shuffled.slice(0, 5); // return just the first 5
}


// ---- SHOW THE CURRENT QUESTION ----
function showQuestion() {
  answered = false;

  var q = questions[currentIndex];

  // Update the info bar
  document.getElementById("info").innerText =
    "Question " + (currentIndex + 1) + " of " + questions.length +
    "  |  Score: " + score;

  // Show the question text
  document.getElementById("questionBox").innerText = q.question;

  // Clear feedback and hide Next button
  document.getElementById("feedback").innerText = "";
  document.getElementById("nextBtn").style.display = "none";

  // Fill in the 4 answer buttons
  var buttons = document.querySelectorAll(".answerBtn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].innerText    = q.answers[i];
    buttons[i].className    = "answerBtn"; // reset color
    buttons[i].disabled     = false;
  }
}


// ---- CHECK IF THE ANSWER IS RIGHT ----
function checkAnswer(index) {
  if (answered) return; // ignore extra clicks
  answered = true;

  var q       = questions[currentIndex];
  var buttons = document.querySelectorAll(".answerBtn");

  // Disable all buttons so player can't keep clicking
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }

  if (index === q.correct) {
    // Right answer!
    buttons[index].classList.add("correct");
    document.getElementById("feedback").innerText = "✅ Correct!";
    score = score + 1;
  } else {
    // Wrong answer — show what they picked (red) and the right answer (green)
    buttons[index].classList.add("wrong");
    buttons[q.correct].classList.add("correct");
    document.getElementById("feedback").innerText = "❌ Wrong!";
  }

  // Show the Next button
  document.getElementById("nextBtn").style.display = "inline-block";
}


// ---- MOVE TO THE NEXT QUESTION ----
function nextQuestion() {
  currentIndex = currentIndex + 1;

  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}


// ---- SHOW FINAL RESULTS ----
function showResults() {
  // Hide the quiz, show the results box
  document.getElementById("questionBox").style.display    = "none";
  document.getElementById("answerButtons").style.display  = "none";
  document.getElementById("feedback").style.display       = "none";
  document.getElementById("nextBtn").style.display        = "none";
  document.getElementById("info").style.display           = "none";
  document.getElementById("resultsBox").style.display     = "block";

  var percent = Math.round((score / questions.length) * 100);

  var message = "";
  if (score === questions.length) {
    message = "🏆 Perfect score! Amazing!";
  } else if (percent >= 60) {
    message = "🎉 Good job!";
  } else {
    message = "📚 Keep practicing!";
  }

  document.getElementById("finalMessage").innerText =
    message + "\n\nYou got " + score + " out of " + questions.length + " correct!";
}


// ---- START (OR RESTART) THE GAME ----
function startGame() {
  questions    = pickQuestions();
  currentIndex = 0;
  score        = 0;

  // Show the quiz, hide the results box
  document.getElementById("questionBox").style.display    = "block";
  document.getElementById("answerButtons").style.display  = "grid";
  document.getElementById("feedback").style.display       = "block";
  document.getElementById("info").style.display           = "block";
  document.getElementById("resultsBox").style.display     = "none";

  showQuestion();
}


// Kick off the game when the page loads
startGame();