var randomNumber = Math.floor(Math.random() * 10) + 1;
var chances = 3;

function checkGuess() {

    var userInput = document.getElementById("userGuess").value;

    if (chances > 0) {

        if (userInput == randomNumber) {
            document.getElementById("result").innerText = "You won the game!";
            saveGuessWin();
            chances = 0;
        } 
        else {
            chances = chances - 1;

            if (chances > 0) {
                document.getElementById("result").innerText = "Wrong guess. Try again.";
            } 
            else {
                document.getElementById("result").innerText = "Game Over. The number was " + randomNumber;
            }
        }

        document.getElementById("chances").innerText = chances;
    }

}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 10) + 1;
    chances = 3;
    document.getElementById("chances").innerText = chances;
    document.getElementById("result").innerText = "";
    document.getElementById("userGuess").value = "";
}

function saveGuessWin() {

    var wins = localStorage.getItem("guessWins");

    if (wins == null) {
        wins = 0;
    } else {
        wins = parseInt(wins);
    }

    wins++;
    localStorage.setItem("guessWins", wins);
}