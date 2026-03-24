let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// Start game on any key press
document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("game started");
        started = true;
        levelUP();
    }
});

// Flash a button (game or user)
function buttonflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

// Move to next level
function levelUP() {
    userSeq = [];
    level++;

    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randcolor = btns[randIdx];
    let randBtn = document.querySelector(`.${randcolor}`);

    gameSeq.push(randcolor);
    console.log("Game Sequence:", gameSeq);

    buttonflash(randBtn);
}

// Check user's answer
function checkAns(idx) {
    if (userSeq[idx] == gameSeq[idx]) {
        // Correct so far — check if full sequence is complete
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUP, 1000);
        }
    } else {
        // Wrong button pressed
        h2.innerText = `Game Over! You reached Level ${level}. Press any key to restart.`;
        reset();
    }
}

// Handle button click
function btnPress() {
    let btn = this;
    buttonflash(btn);

    let userColor = btn.getAttribute("id");
    console.log("User pressed:", userColor);
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

// Add click listener to all buttons
let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// Reset game state
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}