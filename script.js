const bells = new Audio("./sounds/bell.wav");
const startButton = document.querySelector(".start-button");
const pauseButton = document.querySelector(".pause-button");
const resetButton = document.querySelector(".reset-button");
const session = document.querySelector(".minutes");

let myInterval;
let state = true;
let isPaused = false;
let totalSeconds = 0;
let initialSeconds = 0;

const appTimer = () => {
    const sessionAmount = Number.parseInt(session.textContent);

    if (state) {
        state = false;
        let totalSeconds = sessionAmount * 60;
        initialSeconds = totalSeconds;
        
        const updateSeconds = () => {
            const minuteDiv = document.querySelector(".minutes");
  const secondDiv = document.querySelector(".seconds");

if (!isPaused) {
    totalSeconds--;
}
  let minutesLeft = Math.floor(totalSeconds / 60);
  let secondsLeft = totalSeconds % 60;

  if (secondsLeft < 10) {
    secondDiv.textContent = "0" + secondsLeft;
  } else {
    secondDiv.textContent = secondsLeft;
  }
  minuteDiv.textContent = `${minutesLeft}`;

  if (minutesLeft === 0 && secondsLeft === 0) {
    bells.play();
    clearInterval(myInterval);
  }
        };
         myInterval = setInterval(updateSeconds, 1000);
    }else {
        alert("Timer has already started");
    }
    
        
}

const pauseTimer = () => {
  if (!myInterval) return;

  isPaused = !isPaused;

  if (isPaused) {
    pauseButton.textContent = "Resume";
  } else {
    pauseButton.textContent = "Pause";
  }
};

const resetTimer = () => {
  clearInterval(myInterval);

  totalSeconds = initialSeconds;

  const minuteDiv = document.querySelector(".minutes");
  const secondDiv = document.querySelector(".seconds");

  let minutesLeft = Math.floor(totalSeconds / 60);
  let secondsLeft = totalSeconds % 60;

  minuteDiv.textContent = minutesLeft;
  secondDiv.textContent = secondsLeft < 10 ? "0" + secondsLeft : secondsLeft;

  isPaused = false;
  state = true;
  pauseButton.textContent = "Pause";
};

resetButton.addEventListener("click", resetTimer);

pauseButton.addEventListener("click", pauseTimer);

startButton.addEventListener("click", appTimer);