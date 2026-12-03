const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 3?",
        answer: "8"
    },
    {
        question: "What is the largest ocean on Earth?",
        answer: "pacific"
    },
    {
        question: "Which language runs in the browser?",
        answer: "javascript"
    }
];

function runQuiz() {

    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(
            "Question " + (i + 1) + ":\n" +
            quizQuestions[i].question
        );

        if (userAnswer === null) {
            alert("Quiz Cancelled!");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("✅ Correct!");
        } else {
            alert(
                "❌ Wrong!\nCorrect Answer: " +
                quizQuestions[i].answer
            );
        }
    }

    alert(
        "Quiz Completed!\n\nYour Score: " +
        score +
        "/" +
        quizQuestions.length
    );
}
