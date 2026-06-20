/* =====================================
   WHACK-A-MOLE PRO
   COMPLETE GAME LOGIC
===================================== */

const holes = document.querySelectorAll(".hole");
const scoreEl = document.getElementById("score");
const bestScoreEl = document.getElementById("bestScore");
const comboEl = document.getElementById("combo");
const timeEl = document.getElementById("time");
const timerBar = document.getElementById("timerBar");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");

const achievementText =
document.getElementById("achievementText");

const comboBanner =
document.getElementById("comboBanner");

const gameOverModal =
document.getElementById("gameOverModal");

const finalScore =
document.getElementById("finalScore");

const finalBest =
document.getElementById("finalBest");

const playAgainBtn =
document.getElementById("playAgainBtn");

const difficultyBtns =
document.querySelectorAll(".difficulty-btn");

const particleContainer =
document.getElementById("particleContainer");

const scorePopups =
document.getElementById("scorePopups");

/* =====================================
   GAME VARIABLES
===================================== */

let score = 0;
let combo = 0;
let bestScore =
localStorage.getItem("moleBestScore") || 0;

let gameRunning = false;
let gamePaused = false;

let gameTime = 60;
let currentTime = 60;

let moleSpeed = 900;

let moleInterval;
let timerInterval;

let activeHole = null;

/* =====================================
   INITIALIZATION
===================================== */

bestScoreEl.textContent = bestScore;

/* =====================================
   DIFFICULTY
===================================== */

difficultyBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        difficultyBtns.forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        moleSpeed =
        parseInt(btn.dataset.speed);

    });

});

/* =====================================
   RANDOM HOLE
===================================== */

function randomHole() {

    holes.forEach(hole =>
        hole.classList.remove("up")
    );

    const index =
    Math.floor(Math.random() * holes.length);

    activeHole = holes[index];

    activeHole.classList.add("up");
}

/* =====================================
   START GAME
===================================== */

function startGame() {

    clearIntervals();

    score = 0;
    combo = 0;

    currentTime = gameTime;

    scoreEl.textContent = score;
    comboEl.textContent = "x0";
    timeEl.textContent = currentTime;

    timerBar.style.width = "100%";

    achievementText.textContent =
    "Game Started!";

    gameRunning = true;
    gamePaused = false;

    gameOverModal.classList.remove("show");

    randomHole();

    moleInterval =
    setInterval(randomHole, moleSpeed);

    timerInterval =
    setInterval(updateTimer, 1000);

}

/* =====================================
   UPDATE TIMER
===================================== */

function updateTimer() {

    if (!gameRunning || gamePaused)
        return;

    currentTime--;

    timeEl.textContent =
    currentTime;

    const width =
    (currentTime / gameTime) * 100;

    timerBar.style.width =
    width + "%";

    if(currentTime <= 0){

        endGame();

    }

}

/* =====================================
   END GAME
===================================== */

function endGame() {

    gameRunning = false;

    clearIntervals();

    holes.forEach(hole =>
        hole.classList.remove("up")
    );

    if(score > bestScore){

        bestScore = score;

        localStorage.setItem(
            "moleBestScore",
            bestScore
        );

        bestScoreEl.textContent =
        bestScore;
    }

    finalScore.textContent =
    score;

    finalBest.textContent =
    bestScore;

    gameOverModal.classList.add("show");

    achievementText.textContent =
    "Game Over!";
}

/* =====================================
   PAUSE
===================================== */

function pauseGame() {

    if(!gameRunning)
        return;

    gamePaused =
    !gamePaused;

    pauseBtn.textContent =
    gamePaused
    ? "▶ Resume"
    : "⏸ Pause";

    if(gamePaused){

        holes.forEach(h =>
            h.classList.remove("up")
        );

    }

}

/* =====================================
   RESTART
===================================== */

function restartGame() {

    startGame();

}

/* =====================================
   INTERVAL CLEANUP
===================================== */

function clearIntervals() {

    clearInterval(moleInterval);

    clearInterval(timerInterval);

}

/* =====================================
   MOLE CLICK
===================================== */

holes.forEach(hole => {

    hole.addEventListener("click", e => {

        if(
            !gameRunning ||
            gamePaused
        ) return;

        if(
            !hole.classList.contains("up")
        ){

            combo = 0;

            comboEl.textContent =
            "x0";

            return;

        }

        hole.classList.remove("up");

        score++;

        combo++;

        scoreEl.textContent =
        score;

        comboEl.textContent =
        "x" + combo;

        createScorePopup(
            hole,
            "+1"
        );

        createParticles(hole);

        shakeScreen();

        hole.classList.add("hit");

        setTimeout(() => {

            hole.classList.remove("hit");

        }, 250);

        /* Combo Bonus */

        if(combo >= 5){

            comboBanner.classList.add(
                "combo-show"
            );

            setTimeout(() => {

                comboBanner.classList.remove(
                    "combo-show"
                );

            }, 1000);

        }

        /* Achievement System */

        checkAchievements();

    });

});

/* =====================================
   ACHIEVEMENTS
===================================== */

function checkAchievements() {

    if(score === 10){

        achievementText.textContent =
        "🏆 Beginner Hunter!";

    }

    else if(score === 25){

        achievementText.textContent =
        "🔥 Mole Destroyer!";

    }

    else if(score === 50){

        achievementText.textContent =
        "⚡ Speed Legend!";

    }

    else if(score === 75){

        achievementText.textContent =
        "👑 Mole King!";

    }

}

/* =====================================
   SCORE POPUP
===================================== */

function createScorePopup(
    hole,
    text
){

    const popup =
    document.createElement("div");

    popup.className =
    "score-popup";

    popup.textContent =
    text;

    const rect =
    hole.getBoundingClientRect();

    popup.style.left =
    rect.left + 60 + "px";

    popup.style.top =
    rect.top + "px";

    document.body.appendChild(
        popup
    );

    setTimeout(() => {

        popup.remove();

    }, 1000);

}

/* =====================================
   PARTICLE EFFECTS
===================================== */

function createParticles(
    hole
){

    const rect =
    hole.getBoundingClientRect();

    for(let i=0;i<12;i++){

        const particle =
        document.createElement("div");

        particle.className =
        "particle";

        particle.style.left =
        rect.left + 90 + "px";

        particle.style.top =
        rect.top + 70 + "px";

        particle.style.setProperty(
            "--x",
            (
                Math.random() * 160 - 80
            ) + "px"
        );

        particle.style.setProperty(
            "--y",
            (
                Math.random() * 160 - 80
            ) + "px"
        );

        document.body.appendChild(
            particle
        );

        setTimeout(() => {

            particle.remove();

        }, 800);

    }

}

/* =====================================
   SCREEN SHAKE
===================================== */

function shakeScreen() {

    document.body.classList.add(
        "shake"
    );

    setTimeout(() => {

        document.body.classList.remove(
            "shake"
        );

    }, 250);

}

/* =====================================
   PLAY AGAIN
===================================== */

playAgainBtn.addEventListener(
    "click",
    startGame
);

/* =====================================
   BUTTON EVENTS
===================================== */

startBtn.addEventListener(
    "click",
    startGame
);

pauseBtn.addEventListener(
    "click",
    pauseGame
);

restartBtn.addEventListener(
    "click",
    restartGame
);

/* =====================================
   KEYBOARD SHORTCUTS
===================================== */

document.addEventListener(
    "keydown",
    e => {

        if(e.code === "Space"){

            e.preventDefault();

            if(!gameRunning){

                startGame();

            }
            else{

                pauseGame();

            }

        }

        if(e.key.toLowerCase() === "r"){

            restartGame();

        }

    }
);

/* =====================================
   WELCOME MESSAGE
===================================== */

achievementText.textContent =
"Select difficulty and press Start!";