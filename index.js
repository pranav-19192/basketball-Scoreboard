
// Declare Scoreboard Elements
let homeScoreElement = document.getElementById("home-score");
let guestScoreElement = document.getElementById("guest-score");

// Declare Initial Score
let homeScore = 12;
let guestScore = 5;

// Set Initial Scores
homeScoreElement.textContent = homeScore;
guestScoreElement.textContent = guestScore;

// Home Increment Functions
function incrementHomeByOne() {
    homeScore += 1;
    homeScoreElement.textContent = homeScore;
}

function incrementHomeByTwo() {
    homeScore += 2;
    homeScoreElement.textContent = homeScore;
}

function incrementHomeByThree() {
    homeScore += 3;
    homeScoreElement.textContent = homeScore;
}

// Guest Increment Functions
function incrementGuestByOne() {
    guestScore += 1;
    guestScoreElement.textContent = guestScore;
}

function incrementGuestByTwo() {
    guestScore += 2;
    guestScoreElement.textContent = guestScore;
}

function incrementGuestByThree() {
    guestScore += 3;
    guestScoreElement.textContent = guestScore;
}