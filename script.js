// Questions array
const questions = [
    {
        question: "What language is used to style webpages?",
        choices: ["HTML", "CSS", "JavaScript", "Python"],
        answer: 1
    },

    {
        question: "What does HTML stand for?",
        choices: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Home Tool Markup Language",
            "Hyper Transfer Main Language"
        ],
        answer: 0
    },

    {
        question: "Which language makes websites interactive?",
        choices: ["CSS", "HTML", "JavaScript", "SQL"],
        answer: 2
    }
];

// Select HTML elements
const questionText = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next");

// Current question number
let currentQuestion = 0;

// Display question
function showQuestion() {

    let current = questions[currentQuestion];

    questionText.textContent = current.question;

    answerButtons.forEach(function(button, index) {
        button.textContent = current.choices[index];
        button.disabled = false;
    });

    feedback.textContent = "";
}

// Check answer
answerButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        if (index === questions[currentQuestion].answer) {
            feedback.textContent = "Correct Answer!";
        } else {
            feedback.textContent = "Wrong Answer. Try again!";
        }


        // Disable all buttons after selection
        answerButtons.forEach(function(button) {
            button.disabled = true;
        });

    });

});


// Next question
nextButton.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        questionText.textContent = "Quiz Completed!";
        feedback.textContent = "Great job!";
        
        answerButtons.forEach(function(button) {
            button.style.display = "none";
        });

        nextButton.style.display = "none";
    }

});


// Start quiz
showQuestion();

