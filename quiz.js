
// ========================================
// Web Dev I - Lab Assignment 4
// Prompt Quizzer - A Quiz Game
// ========================================

// 1. Quiz Questions Array
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used to style web pages?",
        answer: "css"
    },
    {
        question: "Which language makes web pages interactive?",
        answer: "javascript"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which function displays a popup message?",
        answer: "alert"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answer: "//"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answer: "a"
    },
    {
        question: "Which method converts text into lowercase?",
        answer: "tolowercase()"
    },
    {
        question: "Which method removes extra spaces from both ends of a string?",
        answer: "trim()"
    },
    {
        question: "Which keyword is used to define a constant in JavaScript?",
        answer: "const"
    }
];

// 2. Function to Run the Quiz
function runQuiz() {

    // 3. Initialize Score
    let score = 0;

    // 4. Loop Through All Questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Get User Input
        let userAnswer = prompt(
            "Question " + (i + 1) + " of " +
            quizQuestions.length + "\n\n" +
            quizQuestions[i].question
        );

        // 6. Normalize User Input
        userAnswer = (userAnswer ?? "").toLowerCase().trim();

        // 7. Check the Answer
        if (userAnswer === quizQuestions[i].answer) {

            score++;

            // 8. Correct Answer Feedback
            alert("Correct Answer! Well Done.");

        } else {

            // Incorrect Answer Feedback
            alert(
                "Wrong Answer!\n\n" +
                "Correct Answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // 9. Display Final Score
    alert(
        "QUIZ COMPLETED!\n\n" +
        "Your Final Score: " +
        score + " / " + quizQuestions.length
    );

    // Display result in browser console
    console.log("========== QUIZ RESULT ==========");
    console.log("Total Questions: " + quizQuestions.length);
    console.log("Correct Answers: " + score);
    console.log("Wrong Answers: " + (quizQuestions.length - score));
    console.log("Final Score: " + score + "/" + quizQuestions.length);
    console.log("=================================");
}

// 10. Start the Quiz
runQuiz();
