// إعداد النصوص باللغتين
const texts = {
    ar: {
        title: "مكافحة العدوى",
        info: "اضغط على الفيروسات! تحتاج لإغلاق 50 فيروس خلال 10 ثواني للفوز.",
        win: "أنت رائع لقد فزت!",
        lose: "حظ أوفر حاول في المرة القادمة.",
        restart: "إعادة اللعب",
        killed: "عدد الفيروسات المغلقة: ",
        seconds: "الثواني المتبقية: "
    },
    en: {
        title: "Infection Control",
        info: "Click the viruses! You need to close 50 viruses in 10 seconds to win.",
        win: "Awesome! You won!",
        lose: "Better luck next time.",
        restart: "Restart",
        killed: "Viruses killed: ",
        seconds: "Seconds left: "
    }
};


let lang = "ar";
let score = 0;
let missed = 0;
let timer = null;
let timeLeft = 10;
let virusesPerSecond = 6;
let totalViruses = 0;
let gameActive = false;

// إضافة أشكال متعددة للفيروسات
const virusImages = [
    "assets/virus.png",
    "assets/virus2.png",
    "assets/virus3.png"
];


const gameArea = document.getElementById("game-area");
const gameInfo = document.getElementById("game-info");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");
const title = document.getElementById("title");
const arBtn = document.getElementById("ar-btn");
const enBtn = document.getElementById("en-btn");

// عناصر عداد الفيروسات والثواني
let killedCounter = null;
let secondsCounter = null;


function setLanguage(selectedLang) {
    lang = selectedLang;
    title.textContent = texts[lang].title;
    gameInfo.textContent = texts[lang].info;
    restartBtn.textContent = texts[lang].restart;
    arBtn.classList.toggle("active", lang === "ar");
    enBtn.classList.toggle("active", lang === "en");
    if (killedCounter) killedCounter.textContent = texts[lang].killed + score;
    if (secondsCounter) secondsCounter.textContent = texts[lang].seconds + timeLeft;
}

arBtn.onclick = () => setLanguage("ar");
enBtn.onclick = () => setLanguage("en");


function startGame() {
    score = 0;
    missed = 0;
    timeLeft = 10;
    totalViruses = 0;
    gameActive = true;
    resultMessage.textContent = "";
    restartBtn.style.display = "none";
    gameInfo.textContent = texts[lang].info;
    gameArea.innerHTML = "";
    // إنشاء عداد الفيروسات والثواني
    if (!killedCounter) {
        killedCounter = document.createElement("div");
        killedCounter.id = "killed-counter";
        killedCounter.style.fontSize = "1.5em";
        killedCounter.style.margin = "10px";
        document.body.insertBefore(killedCounter, gameArea);
    }
    if (!secondsCounter) {
        secondsCounter = document.createElement("div");
        secondsCounter.id = "seconds-counter";
        secondsCounter.style.fontSize = "1.5em";
        secondsCounter.style.margin = "10px";
        document.body.insertBefore(secondsCounter, gameArea);
    }
    killedCounter.textContent = texts[lang].killed + score;
    secondsCounter.textContent = texts[lang].seconds + timeLeft;
    spawnViruses();
    timer = setInterval(() => {
        timeLeft--;
        secondsCounter.textContent = texts[lang].seconds + timeLeft;
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function spawnViruses() {
    let spawnInterval = setInterval(() => {
        if (!gameActive || timeLeft <= 0) {
            clearInterval(spawnInterval);
            return;
        }
        for (let i = 0; i < virusesPerSecond; i++) {
            createVirus();
        }
    }, 1000);
}


function createVirus() {
    const virus = document.createElement("img");
    // اختيار صورة عشوائية للفيروس
    const imgSrc = virusImages[Math.floor(Math.random() * virusImages.length)];
    virus.src = imgSrc;
    virus.className = "virus";
    virus.style.top = Math.random() * (gameArea.offsetHeight - 60) + "px";
    virus.style.left = Math.random() * (gameArea.offsetWidth - 60) + "px";
    virus.onclick = function () {
        if (!gameActive) return;
        score++;
        killedCounter.textContent = texts[lang].killed + score;
        virus.remove();
    };
    setTimeout(() => {
        if (gameActive && gameArea.contains(virus)) {
            missed++;
            virus.remove();
        }
    }, 1000);
    gameArea.appendChild(virus);
    totalViruses++;
}

function endGame() {
    gameActive = false;
    clearInterval(timer);
    gameArea.innerHTML = "";
    if (score >= 50) {
        resultMessage.textContent = texts[lang].win;
        resultMessage.style.color = "#388e3c";
    } else if (score < 30) {
        resultMessage.textContent = texts[lang].lose;
        resultMessage.style.color = "#d32f2f";
    } else {
        resultMessage.textContent = lang === "ar" ? "لقد أغلقت " + score + " فيروس!" : "You closed " + score + " viruses!";
        resultMessage.style.color = "#1976d2";
    }
    restartBtn.style.display = "inline-block";
}

restartBtn.onclick = startGame;

// بدء اللعبة تلقائياً عند التحميل

window.onload = () => {
    setLanguage(lang);
    startGame();
};
