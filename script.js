
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "Which language is used to make websites interactive?",
        answer: "javascript"
    },
    {
        question: "What is 15 + 25?",
        answer: "40"
    },
    {
        question: "Which language is mainly used for styling web pages?",
        answer: "css"
    },
    {
        question: "Who is known as the father of computers?",
        answer: "charles babbage"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "How many bits are there in one byte?",
        answer: "8"
    }
];

function runQuiz() {

    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(
            (i + 1) + ". " + quizQuestions[i].question
        );

        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {

            score++;

            alert("Correct Answer!");

        } else {

            alert(
                "Wrong Answer!\nCorrect Answer: " +
                quizQuestions[i].answer
            );
        }
    }

    alert(
        "QUIZ COMPLETED!\n\nYour Final Score: " +
        score + " out of " + quizQuestions.length
    );

    if (score === 8) {
        alert("Excellent! You got a perfect score!");
    } 
    else if (score >= 5) {
        alert("Great job! Keep learning!");
    } 
    else {
        alert("Good effort! Practice more and try again.");
    }

}
