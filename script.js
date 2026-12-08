
let userScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];

const icons = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

const userScoreElement = document.getElementById("user-score");
const computerScoreElement = document.getElementById("computer-score");

const userChoiceElement = document.getElementById("user-choice");
const computerChoiceElement = document.getElementById("computer-choice");

const resultElement = document.getElementById("result");
const messageElement = document.getElementById("message");

const choiceButtons = document.querySelectorAll(".choice-btn");
const resetButton = document.getElementById("reset-btn");

function animateScore(element) {
    element.classList.remove("score-pop");
    void element.offsetWidth;
    element.classList.add("score-pop");
}

function revealChoice(element, choice) {
    element.classList.remove("reveal");
    element.textContent = icons[choice];

    void element.offsetWidth;
    element.classList.add("reveal");
}

function createConfetti() {
    const colors = ["#45ffae", "#ffca65", "#9ba8ff", "#ff6565"];

    for (let i = 0; i < 45; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay = Math.random() * 0.6 + "s";
        piece.style.animationDuration =
            (2 + Math.random() * 1.5) + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 4000);
    }
}

function playGame(userChoice) {

    const computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

    revealChoice(userChoiceElement, userChoice);
    revealChoice(computerChoiceElement, computerChoice);

    resultElement.classList.remove(
        "winner", "loser", "draw", "result-animation"
    );

    void resultElement.offsetWidth;

    if (userChoice === computerChoice) {

        resultElement.textContent = "🤝 IT'S A DRAW!";
        messageElement.textContent =
            "Both selected " + userChoice + ".";

        resultElement.classList.add("draw");

    }

    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {

        userScore++;

        resultElement.textContent = "🎉 YOU WIN!";
        messageElement.textContent =
            userChoice + " beats " + computerChoice + "!";

        resultElement.classList.add("winner");

        animateScore(userScoreElement);
        createConfetti();

    }

    else {

        computerScore++;

        resultElement.textContent = "😢 YOU LOSE!";
        messageElement.textContent =
            computerChoice + " beats " + userChoice + "!";

        resultElement.classList.add("loser");

        animateScore(computerScoreElement);

    }

    resultElement.classList.add("result-animation");

    updateScore();
}

function updateScore() {
    userScoreElement.textContent = userScore;
    computerScoreElement.textContent = computerScore;
}

function resetGame() {

    userScore = 0;
    computerScore = 0;

    updateScore();

    userChoiceElement.textContent = "❔";
    computerChoiceElement.textContent = "❔";

    resultElement.textContent = "Make Your Move!";
    messageElement.textContent = "Choose your weapon below.";

    resultElement.classList.remove(
        "winner", "loser", "draw", "result-animation"
    );
}

choiceButtons.forEach(button => {
    button.addEventListener("click", function() {
        playGame(this.dataset.choice);
    });
});

resetButton.addEventListener("click", resetGame);
