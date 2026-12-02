// ===================================
// 1. DISPLAY CURRENT YEAR
// ===================================

function displayCurrentYear() {

    const currentYear = document.querySelector("#currentyear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

}

displayCurrentYear();


// ===================================
// 2. CHESS QUIZ
// ===================================

// Select the quiz form and result container

const quizForm = document.querySelector("#chess-quiz");
const quizResult = document.querySelector("#quiz-result");


// Correct answers

const correctAnswers = {
    q1: "knight",
    q2: "queen",
    q3: "checkmate"
};


// ===================================
// 3. CHECK QUIZ ANSWERS
// ===================================

function checkQuizAnswers(event) {

    // Prevent the page from refreshing

    event.preventDefault();


    // Get the answers submitted by the user

    const userAnswers = new FormData(quizForm);


    let score = 0;

    let unanswered = false;


    // Get the question names from the object

    const questions = Object.keys(correctAnswers);


    // Check each question using forEach()

    questions.forEach(function(question) {

        const answer = userAnswers.get(question);

        if (!answer) {

            unanswered = true;

        }

        else if (answer === correctAnswers[question]) {

            score++;

        }

    });


    // Make sure all questions are answered

    if (unanswered) {

        quizResult.textContent = "Please answer all questions before submitting.";

        return;

    }


    // Give feedback based on the score

    let feedback = "";

    if (score === 3) {

        feedback = "Excellent! You know your chess basics.";

    }

    else if (score === 2) {

        feedback = "Good job! Keep learning.";

    }

    else if (score === 1) {

        feedback = "Keep practising. You are getting there.";

    }

    else {

        feedback = "Don't give up! Try again.";

    }


    // Display the score and feedback

    quizResult.textContent = `You scored ${score} out of ${questions.length}! ${feedback}`;


    // Save and display the highest score

    saveBestScore(score);

    displayBestScore();

}


// Listen for quiz submission

if (quizForm) {

    quizForm.addEventListener("submit", checkQuizAnswers);

}


// ===================================
// 4. SAVE BEST SCORE
// ===================================

function saveBestScore(score) {

    // Get the previous highest score

    let bestScore = Number(localStorage.getItem("chessBestScore")) || 0;


    // Compare the new score with the previous score

    if (score > bestScore) {

        localStorage.setItem("chessBestScore", score);

    }

}


// ===================================
// 5. DISPLAY BEST SCORE
// ===================================

function displayBestScore() {

    // Check if the quiz result container exists

    if (!quizResult) {
        return;
    }


    // Get the saved highest score

    const bestScore = localStorage.getItem("chessBestScore");


    // Don't display anything if there is no saved score

    if (bestScore === null) {
        return;
    }


    // Find or create the best score paragraph

    let bestScoreDisplay = document.querySelector("#best-score");


    if (!bestScoreDisplay) {

        bestScoreDisplay = document.createElement("p");

        bestScoreDisplay.id = "best-score";

        quizResult.insertAdjacentElement("afterend", bestScoreDisplay);

    }


    // Display the highest score

    bestScoreDisplay.textContent = `Your highest score: ${bestScore}/3`;

}


// Display the saved score when the quiz page loads

displayBestScore();


// ===================================
// 6. DISPLAY RANDOM CHESS TIP
// ===================================

const chessTips = [

    "Always try to control the centre of the chessboard.",

    "Develop your knights and bishops early.",

    "Protect your king by castling when appropriate.",

    "Avoid moving the same piece repeatedly in the opening.",

    "Think about your opponent's possible moves before making yours.",

    "Don't leave your pieces unprotected."

];


function displayRandomChessTip() {

    // Select the tip container

    const tipContainer = document.querySelector("#chess-tip");


    // Display a random tip if the container exists

    if (tipContainer) {

        const randomIndex = Math.floor(Math.random() * chessTips.length);

        tipContainer.textContent = chessTips[randomIndex];

    }

}


displayRandomChessTip();