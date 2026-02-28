/* LOGIN */

const correctUser = "semua";
const correctPass = "12345";

function login() {
  let user = document.getElementById("username").value.toLowerCase();
  let pass = document.getElementById("password").value;
  let msg = document.getElementById("login-msg");

  if ((user === "adel" || user === "aqila salsabila" || user === "aqilah") && pass === "12345") {
    localStorage.setItem("username", user);
    window.location.href = "home.html";
  } else {
    msg.innerHTML = "Username atau Password salah!";
  }
}

function logout() {
  localStorage.removeItem("username");
  window.location.href = "index.html";
}

/* WELCOME */

function showWelcome() {
  const welcome = document.getElementById("welcomeText");
  if (welcome) {
    const user = localStorage.getItem("username");
    if (user) {
      welcome.innerText = "Halo, " + user + "👋";
    }
  }
}

/* MATERI */

const materiData = [
  "1. Puasa adalah menahan diri dari makan dan minum dari fajar sampai maghrib.",
  "2. Rukun Puasa yaitu niat berpuasa pada malam hari dan mrnahan diri dari hal-hal yang membatalkan puasa. ",
  "3. Keutamaan Puasa yaitu sebagai jalan meraih takwa,melindungi dari siksa neraka, dan mendapatkan pengampunan dosa.",
  "4. Syarat wajib puasa adalah Islam dan baligh.",
  "5. Hal yang membatalkan puasa yaitu makan minum sengaja, muntah dengan sengaja, berniat membatalkan puasa, dan murtad.",
  "6. Yang membatalkan puasa adalah makan dan minum sengaja."
];

let currentMateri = 0;

function showMateri() {
  const el = document.getElementById("materiText");
  if (el) el.innerText = materiData[currentMateri];
}

function nextMateri() {
  currentMateri = (currentMateri + 1) % materiData.length;
  showMateri();
}

function prevMateri() {
  currentMateri--;
  if (currentMateri < 0) currentMateri = materiData.length - 1;
  showMateri();
}

/* GAME */

let score = 0;
let timeLeft = 60;

const tfData = [
  { q: "Puasa batal jika lupa makan.", a: false },
  { q: "Puasa wajib di bulan Ramadhan.", a: true },
  { q: "Niat puasa boleh setelah dzuhur.", a: false }
];

let tfIndex = 0;

function loadTF() {
  const q = document.getElementById("tf-question");
  if (q) q.innerText = tfData[tfIndex].q;
}

function answerTF(choice) {
  if (choice === tfData[tfIndex].a) {
    document.getElementById("tf-result").innerText = "Benar!";
    score++;
  } else {
    document.getElementById("tf-result").innerText = "Salah!";
  }

  document.getElementById("score").innerText = score;
  tfIndex = (tfIndex + 1) % tfData.length;
  setTimeout(loadTF, 800);
}

function match(choice) {
  let result = "";

  if (choice === "Rukun") result = "Rukun: Niat";
  else if (choice === "Syarat") result = "Syarat: Islam";
  else result = "Sunnah: Sahur";

  document.getElementById("match-result").innerText = result;
  score++;
  document.getElementById("score").innerText = score;
}

/* MEMORY */

const cards = ["Niat","Niat","Ramadhan","Ramadhan","Islam","Islam"];
let firstCard = null;

function createBoard() {
  const board = document.getElementById("memory-board");
  if (!board) return;

  board.innerHTML = "";
  cards.sort(() => 0.5 - Math.random());

    btn.onclick = function() {
      btn.innerText = card;

      if (!firstCard) {
        firstCard = { value: card, button: btn };
      } else {
        if (firstCard.value === card && firstCard.button !== btn) {
          score++;
          document.getElementById("score").innerText = score;
          firstCard = null;
        } else {
          setTimeout(() => {
            btn.innerText = "?";
            firstCard.button.innerText = "?";
            firstCard = null;
          }, 500);
        }
      }
    };

    board.appendChild(btn);
  };


/* TIMER */

function startTimer() {
  const timer = document.getElementById("timer");
  if (!timer) return;

  const interval = setInterval(function() {
    timeLeft--;
    timer.innerText = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(interval);
      alert("Waktu habis! Score kamu: " + score);
    }
  }, 1000);
}

/* LOAD */

window.onload = function() {
  showWelcome();
  showMateri();
  loadTF();
  createBoard();
  startTimer();
};
function checkScore() {

  let score = 0;

  let totalQuestions = 3; // ganti sesuai jumlah soal kamu

  let q1 = document.querySelector('input[name="q1"]:checked');
  let q2 = document.querySelector('input[name="q2"]:checked');
  let q3 = document.querySelector('input[name="q3"]:checked');

  if (q1 && q1.value === "b") score++;
  if (q2 && q2.value === "c") score++;
  if (q3 && q3.value === "a") score++;

  document.getElementById("score").innerHTML =
    "Skor kamu: " + score + " / " + totalQuestions;

  // KONFETTI LEBIH KUAT
  if (score === totalQuestions) {

    // burst 1
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 }
    });

    // burst 2
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 120,
        origin: { y: 0.4 }
      });
    }, 300);
  }
}