
let button = document.getElementById("start-btn");
let restartButton = document.getElementById("restart-btn");
let timedis = document.getElementById("time-display");
let textarea = document.getElementById("typing-area");
let sampletext = document.getElementById("sample-text");

let wpmDisplay = document.getElementById("wpm");
let accuracyDisplay = document.getElementById("accuracy");
let errorsDisplay = document.getElementById("errors");

let resultCard = document.getElementById("result-card");
let finalWpm = document.getElementById("final-wpm");
let finalAccuracy = document.getElementById("final-accuracy");
let finalErrors = document.getElementById("final-errors");

let passages = [
    "The quick brown fox jumps over the lazy dog. Practice makes a person perfect. Keep learning and improving your skills every day.",
    "Programming is the process of creating instructions that computers can understand. Learning to code requires patience and consistent practice.",
    "Technology is changing the world every day. Students can use their creativity and technical skills to build amazing projects."
];

let originaltext = "";
let timeleft = 60;
let timerid = null;
let testStarted = false;

function loadPassage() {
    originaltext = passages[
        Math.floor(Math.random() * passages.length)
    ];

    sampletext.innerHTML = "";

    for (let char of originaltext) {
        let span = document.createElement("span");
        span.textContent = char;
        sampletext.appendChild(span);
    }
}

function startTest() {

    if (testStarted) {
        return;
    }

    testStarted = true;
    timeleft = 60;

    button.disabled = true;
    textarea.disabled = false;
    textarea.value = "";
    textarea.focus();

    resultCard.style.display = "none";

    timedis.textContent = timeleft + " seconds";

    loadPassage();

    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100%";
    errorsDisplay.textContent = "0";

    timerid = setInterval(function() {

        timeleft--;

        timedis.textContent = timeleft + " seconds";

        if (timeleft === 0) {
            finishTest();
        }

    }, 1000);
}

function finishTest() {

    clearInterval(timerid);

    testStarted = false;
    textarea.disabled = true;
    button.disabled = false;

    let typedtext = textarea.value;

    let correctChars = 0;
    let errors = 0;

    for (let i = 0; i < typedtext.length; i++) {

        if (typedtext[i] === originaltext[i]) {
            correctChars++;
        } else {
            errors++;
        }

    }

    let elapsedTime = 60 - timeleft;

    let minutes = elapsedTime / 60;

    let wpm = minutes > 0
        ? Math.round((correctChars / 5) / minutes)
        : 0;

    let accuracy = typedtext.length > 0
        ? Math.round((correctChars / typedtext.length) * 100)
        : 100;

    wpmDisplay.textContent = wpm;
    accuracyDisplay.textContent = accuracy + "%";
    errorsDisplay.textContent = errors;

    finalWpm.textContent = "Words Per Minute: " + wpm;
    finalAccuracy.textContent = "Accuracy: " + accuracy + "%";
    finalErrors.textContent = "Errors: " + errors;

    resultCard.style.display = "block";
}

function updateTyping() {

    if (!testStarted) {
        return;
    }

    let typedtext = textarea.value;

    let characters = sampletext.querySelectorAll("span");

    let correctChars = 0;
    let errors = 0;

    characters.forEach(function(char, index) {

        let typedChar = typedtext[index];

        char.className = "";

        if (typedChar == null) {
            return;
        }

        if (typedChar === originaltext[index]) {
            char.classList.add("correct");
            correctChars++;
        } else {
            char.classList.add("incorrect");
            errors++;
        }

    });

    let accuracy = typedtext.length > 0
        ? Math.round((correctChars / typedtext.length) * 100)
        : 100;

    accuracyDisplay.textContent = accuracy + "%";
    errorsDisplay.textContent = errors;

    let elapsedTime = 60 - timeleft;

    if (elapsedTime > 0) {
        let wpm = Math.round((correctChars / 5) / (elapsedTime / 60));
        wpmDisplay.textContent = wpm;
    }

    if (typedtext.length >= originaltext.length) {
        finishTest();
    }
}

function restartTest() {

    clearInterval(timerid);

    testStarted = false;
    timeleft = 60;

    timedis.textContent = "60 seconds";

    textarea.value = "";
    textarea.disabled = true;

    button.disabled = false;

    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100%";
    errorsDisplay.textContent = "0";

    resultCard.style.display = "none";

    loadPassage();
}

button.addEventListener("click", startTest);

restartButton.addEventListener("click", restartTest);

textarea.addEventListener("input", updateTyping);

loadPassage();
