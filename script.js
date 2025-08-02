let currentIndex = 0;
let data = JSON.parse(localStorage.getItem('flashcards')) || [];
let flipped = false;
let timer = null;
let timeLeft = 0;

const flipCard = () => {
  document.getElementById("flipCard").classList.toggle("flipped");
  document.getElementById("flipSound").play();
};

const updateCard = () => {
  if (data.length === 0) {
    document.getElementById("frontCard").textContent = "Soal Akan Ditampilkan Disini";
    document.getElementById("backCard").textContent = "Jawaban Akan Ditampilkan Disini";
    return;
  }
  document.getElementById("frontCard").textContent = data[currentIndex].question;
  document.getElementById("backCard").textContent = data[currentIndex].answer;
};

const nextCard = () => {
  if (data.length === 0) return;
  currentIndex = (currentIndex + 1) % data.length;
  updateCard();
};

const prevCard = () => {
  if (data.length === 0) return;
  currentIndex = (currentIndex - 1 + data.length) % data.length;
  updateCard();
};

const addQA = () => {
  const question = document.getElementById("questionInput").value.trim();
  const answer = document.getElementById("answerInput").value.trim();
  if (!question || !answer) return;

  data.push({ question, answer });
  localStorage.setItem("flashcards", JSON.stringify(data));
  updateCard();
};

const resetAll = () => {
  if (confirm("Yakin ingin menghapus semua soal?")) {
    data = [];
    localStorage.removeItem("flashcards");
    updateCard();
  }
};

const toggleDrawer = () => {
  document.getElementById("drawer").classList.toggle("open");
};

const startTimer = () => {
  const inputMinutes = parseFloat(document.getElementById("timerInput").value) || 1;
  timeLeft = Math.floor(inputMinutes * 60);
  updateTimerDisplay();

  if (timer) clearInterval(timer);
  timer = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimerDisplay();
    } else {
      clearInterval(timer);
      document.getElementById("endSound").play();
      showPopup();
    }
  }, 1000);
};

const pauseTimer = () => {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
};

const stopTimer = () => {
  pauseTimer();
  timeLeft = 0;
  updateTimerDisplay();
};

const updateTimerDisplay = () => {
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(timeLeft % 60).padStart(2, '0');
  document.getElementById("timerDisplay").textContent = `${minutes}:${seconds}`;
};

const showPopup = () => {
  document.getElementById("popup").classList.remove("hidden");
};

const closePopup = () => {
  document.getElementById("popup").classList.add("hidden");
};

window.onload = updateCard;
