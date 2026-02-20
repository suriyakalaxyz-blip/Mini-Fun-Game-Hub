// 4 pairs = 8 cards
var symbols = ["A","B","C","D",
               "A","B","C","D"];

var firstCard = null;
var secondCard = null;
var lockBoard = false;

var wrongAttempts = 3;
var matches = 0;

// shuffle cards
symbols.sort(function () {
    return 0.5 - Math.random();
});

var board = document.getElementById("gameBoard");

// create cards
for (var i = 0; i < symbols.length; i++) {

    var card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("data-symbol", symbols[i]);
    card.innerText = "?";

    card.addEventListener("click", flipCard);

    board.appendChild(card);
}

function flipCard() {

    if (lockBoard) return;
    if (this === firstCard) return;

    this.innerText = this.getAttribute("data-symbol");
    this.classList.add("flipped");

    if (firstCard == null) {
        firstCard = this;
    } else {
        secondCard = this;
        checkMatch();
    }
}

function checkMatch() {

    if (firstCard.getAttribute("data-symbol") === 
        secondCard.getAttribute("data-symbol")) {

        matches++;
        resetTurn();

        // only 4 matches needed now
        if (matches === 4) {
            document.getElementById("result").innerText =
            "You won the Memory Game!";
            saveWin();
        }

    } else {

        lockBoard = true;
        wrongAttempts--;
        document.getElementById("attempts").innerText = wrongAttempts;

        setTimeout(function () {

            firstCard.innerText = "?";
            secondCard.innerText = "?";

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            resetTurn();

        }, 800);

        if (wrongAttempts === 0) {
            document.getElementById("result").innerText =
            "Game Over! Try Again.";
        }
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function restartGame() {
    location.reload();
}

function saveWin() {

    var totalWins = localStorage.getItem("memoryWins");

    if (totalWins == null) {
        totalWins = 0;
    } else {
        totalWins = parseInt(totalWins);
    }

    totalWins++;
    localStorage.setItem("memoryWins", totalWins);
}