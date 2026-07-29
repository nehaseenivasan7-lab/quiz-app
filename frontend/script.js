const questions = [
  {
    question: "Which language is used for webpage structure?",
    options: ["HTML", "CSS", "Java", "Python"],
    answer: "HTML"
  },
  {
    question: "Which language is used for styling webpages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: "CSS"
  },
  {
    question: "Which language adds interactivity to webpages?",
    options: ["JavaScript", "Java", "Python", "C"],
    answer: "JavaScript"
  },
  {
    question: "Which runtime is used to run JavaScript on the server?",
    options: ["Node.js", "React", "Angular", "Bootstrap"],
    answer: "Node.js"
  },
  {
    question: "Which command installs Express?",
    options: [
      "npm install express",
      "node express",
      "install express",
      "npm express"
    ],
    answer: "npm install express"
  }
];

let current = 0;
let score = 0;
let selectedAnswer = "";

showQuestion();

function showQuestion() {
  let q = questions[current];

  document.getElementById("question").innerHTML = q.question;

  let options = document.getElementById("options");
  options.innerHTML = "";
  selectedAnswer = "";

  q.options.forEach(option => {
    let div = document.createElement("div");
    div.className = "option";
    div.innerHTML = option;

    div.onclick = function () {
      selectedAnswer = option;

      document
        .querySelectorAll(".option")
        .forEach(x => x.classList.remove("selected"));

      div.classList.add("selected");
    };

    options.appendChild(div);
  });
}

document.getElementById("nextBtn").onclick = function () {

  if (selectedAnswer === "") {
    alert("Select an answer");
    return;
  }

  if (selectedAnswer === questions[current].answer) {
    score++;
  }

  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    document.getElementById("quiz-box").innerHTML =
      "<h2>Quiz Completed</h2><h3>Your Score: " +
      score +
      "/" +
      questions.length +
      "</h3>";
  }
};
