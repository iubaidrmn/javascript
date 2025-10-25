let homeScore = 0;
let guestScore = 0;

const scoreHome = document.getElementById("score-home");
const scoreGuest = document.getElementById("score-guest");

function addOneHome() {
  homeScore += 1;
  scoreHome.textContent = homeScore;
}

function addTwoHome() {
  homeScore += 2;
  scoreHome.textContent = homeScore;
}

function addThreeHome() {
  homeScore += 3;
  scoreHome.textContent = homeScore;
}

function addOneGuest() {
  guestScore += 1;
  scoreGuest.textContent = guestScore;
}

function addTwoGuest() {
  guestScore += 2;
  scoreGuest.textContent = guestScore;
}

function addThreeGuest() {
  guestScore += 3;
  scoreGuest.textContent = guestScore;
}

