const questions = [
  {
    que: "Which of the following is a type of machine learning?",
    a: "Supervised Learning",
    b: "Data Mining",
    c: "Cloud Computing",
    d: "Web Scraping",
    correct: "a"
  },
  {
    que: "Which algorithm is commonly used for classification tasks?",
    a: "K-Means",
    b: "Linear Regression",
    c: "Decision Tree",
    d: "Apriori",
    correct: "c"
  },
  {
    que: "Which of the following is a popular deep learning framework?",
    a: "NumPy",
    b: "TensorFlow",
    c: "Pandas",
    d: "Matplotlib",
    correct: "b"
  },
  {
    que: "What does NLP stand for in AI?",
    a: "Neural Learning Process",
    b: "Natural Language Processing",
    c: "Network Logic Programming",
    d: "Non-Linear Prediction",
    correct: "b"
  },
  {
    que: "Which of the following is used to reduce overfitting in neural networks?",
    a: "Dropout",
    b: "Gradient Descent",
    c: "Backpropagation",
    d: "Activation Function",
    correct: "a"
  }
];

let users = {};
let index = 0;
let right = 0, wrong = 0;
const total = questions.length;

const quesBox = document.getElementById("quesBox");
const optionInputs = document.querySelectorAll(".options");
const quizBox = document.getElementById("quizBox");
const authBox = document.getElementById("authBox");

quizBox.style.display = "none";

function signup() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Please enter both username and password.");
    return;
  }

  if (users[username]) {
    alert("Username already exists. Try logging in.");
  } else {
    users[username] = password;
    alert("Signup successful! You can now log in.");
  }
}

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (users[username] === password) {
    alert(`Welcome, ${username}!`);
    authBox.style.display = "none";
    quizBox.style.display = "block";
    loadQuestion();
  } else {
    alert("Invalid credentials. Please try again.");
  }
}

function loadQuestion() {
  if (index === total) {
    return endQuiz();
  }

  reset();
  const data = questions[index];
  quesBox.innerText = `${index + 1}) ${data.que}`;
  optionInputs[0].nextElementSibling.innerText = data.a;
  optionInputs[1].nextElementSibling.innerText = data.b;
  optionInputs[2].nextElementSibling.innerText = data.c;
  optionInputs[3].nextElementSibling.innerText = data.d;
}

function getAnswer() {
  for (let input of optionInputs) {
    if (input.checked) {
      return input.value;
    }
  }
  return null;
}

function reset() {
  optionInputs.forEach((input) => {
    input.checked = false;
  });
}

function submitQuiz() {
  const data = questions[index];
  const ans = getAnswer();

  if (ans === data.correct) {
    right++;
  } else {
    wrong++;
  }

  index++;
  loadQuestion();
}

function endQuiz() {
  quizBox.innerHTML = `
    <h2>Quiz Completed</h2>
    <p>Correct Answers: ${right}</p>
    <p>Incorrect Answers: ${wrong}</p>
    <p>Total Questions: ${total}</p>
  `;
}
