var rounds = 3;
var playerScore = 0;
var computerScore = 0;

function playGame(playerChoice) {

    if (rounds > 0) {

        var choices = ["rock", "paper", "scissors"];
        var randomIndex = Math.floor(Math.random() * 3);
        var computerChoice = choices[randomIndex];

        if (playerChoice == computerChoice) {
            document.getElementById("result").innerText = "Draw! Computer chose " + computerChoice;
        }
        else if (
            (playerChoice == "rock" && computerChoice == "scissors") ||
            (playerChoice == "paper" && computerChoice == "rock") ||
            (playerChoice == "scissors" && computerChoice == "paper")
        ) {
            playerScore = playerScore + 1;
            saveRpsWin();
            document.getElementById("result").innerText = "You win this round! Computer chose " + computerChoice;
        }
        else {
            computerScore = computerScore + 1;
            document.getElementById("result").innerText = "Computer wins this round! Computer chose " + computerChoice;
        }

        rounds = rounds - 1;
        document.getElementById("rounds").innerText = rounds;

        if (rounds == 0) {
            showFinalResult();
        }
    }
}

function showFinalResult() {

    if (playerScore > computerScore) {
        document.getElementById("result").innerText = "Final Result: You won the game!";
        document.getElementById("result").style.color = "green";
        document.getElementById("result").classList.add("win");
    }
    else if (computerScore > playerScore) {
        document.getElementById("result").innerText = "Final Result: Computer won the game!";
        document.getElementById("result").style.color = "red";
    }
    else {
        document.getElementById("result").innerText = "Final Result: It is a draw!";
    }
}

function restartGame() {
    rounds = 3;
    playerScore = 0;
    computerScore = 0;
    document.getElementById("rounds").innerText = rounds;
    document.getElementById("result").innerText = "";
    document.getElementById("result").style.color = "#4c1d95";
    document.getElementById("result").classList.remove("win");
}

function saveRpsWin() {

    var wins = localStorage.getItem("rpsWins");

    if (wins == null) {
        wins = 0;
    } else {
        wins = parseInt(wins);
    }

    wins++;
    localStorage.setItem("rpsWins", wins);
}
