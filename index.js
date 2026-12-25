
let homeScore = 0;
let guestScore = 0;

function addPoints(team, points) {
    if (team === "home") {
        homeScore += points;
        document.getElementById("home-score").textContent = homeScore;
    } else if (team === "guest") {
        guestScore += points;
        document.getElementById("guest-score").textContent = guestScore;
    }

    winnerGame();
}

function newGame() {
    homeScore = 0;
    guestScore = 0;

    document.getElementById("home-score").textContent = homeScore;
    document.getElementById("guest-score").textContent = guestScore;
    document.getElementById("winner").textContent = "";
}

function winnerGame() {
    if (homeScore >= 40) {
        document.getElementById("winner").textContent = "HOME WINS! 🏆";
    } else if (guestScore >= 40) {
        document.getElementById("winner").textContent = "GUEST WINS! 🏆";
    }
}
