const myH1 = document.getElementById("myH1");
const myH2 = document.getElementById("myH2");
const myText = document.getElementById("myText");
const submit1 = document.getElementById("submit1");

const inputName = document.getElementById("inputName");
const inputAnswer = document.getElementById("inputAnswer");
const yourNum = document.getElementById("yourNum");
const submit2 = document.getElementById("submit2");
const message = document.getElementById("message");

const minNum = 1;
const maxNum = 100;

let attemps = 0;
let running = false;
let answer;

// Sembunyikan input angka sampai nama diisi
inputAnswer.style.display = "none";

submit1.onclick = function () {
    const username = myText.value.trim();

    if (username === "") {
        myH2.textContent = "Please enter your name first!";
        return;
    }

    myH2.textContent = `Hello ${username}`;
    inputName.style.display = "none";
    inputAnswer.style.display = "block";

    startGame();
};

function startGame() {
    answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
    attemps = 0;
    running = true;
    message.textContent = `Game started! Guess a number between ${minNum} - ${maxNum}`;
    yourNum.value = "";
    yourNum.focus();
}

submit2.onclick = function () {
    if (!running) return; // game belum mulai / sudah selesai

    const guess = Number(yourNum.value);

    if (yourNum.value.trim() === "" || isNaN(guess)) {
        message.textContent = "Please enter a valid number!";
    } else if (guess < minNum || guess > maxNum) {
        message.textContent = `Please enter a number between ${minNum} and ${maxNum}!`;
    } else {
        attemps++;

        if (guess < answer) {
            message.textContent = `TOO LOW! TRY AGAIN! (attempt ${attemps})`;
        } else if (guess > answer) {
            message.textContent = `TOO HIGH! TRY AGAIN! (attempt ${attemps})`;
        } else {
            message.textContent = `CORRECT! The answer is ${answer}. It took you ${attemps} attempts`;
            running = false;
        }
    }

    yourNum.value = "";
    yourNum.focus();
};