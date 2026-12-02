const quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is the largest ocean on Earth?", answer: "pacific ocean" },
  {
    question: "Who is known as the Father of Computers?",
    answer: "charles babbage",
  },
  { question: "What is the national animal of India?", answer: "tiger" },
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    let userAnswer = prompt(quizQuestions[i].question);

    if (userAnswer === null) {
      userAnswer = "";
    }

    userAnswer = userAnswer.toLowerCase().trim();

    if (userAnswer === quizQuestions[i].answer) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! Correct answer: " + quizQuestions[i].answer);
    }
  }

  alert("Quiz Finished! Your Score: " + score + "/" + quizQuestions.length);
}

runQuiz();
