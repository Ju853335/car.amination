let redLight = document.getElementById("red");
let yellowLight = document.getElementById("yellow");
let greenLight = document.getElementById("green");

const lights = [redLight, yellowLight, greenLight];
const colors = ["#d32f2f", "#fbc02d", "#388e3c"];
const offColors = ["#555", "#555", "#555"];
let current = 0;

function lightsUp() {
  lights.forEach((light, i) => {
    light.style.background = offColors[i];
  });

  lights[current].style.background = colors[current];

  current = (current + 1) % lights.length;
}

lightsUp();


setInterval(lightsUp, 5000);

function checkTrafficViolation() {
  const carRect = car.getBoundingClientRect();
  const roadWidth = window.innerWidth;

  if (carRect.right > roadWidth) {
    const redOn =
      window.getComputedStyle(redLight).backgroundColor === "rgb(211, 47, 47)";
  
    if (redOn ) {
      challanGiven = true;
      alert("fined 1000");
      resetCar(); 
    }
  }
}

setInterval(checkTrafficViolation, 100);

const startStopBtn = document.getElementById("startStopBtn");
let isRunning = false;

function startCar() {
  car.classList.remove("paused");
  isRunning = true;
  startStopBtn.textContent = "Stop";
  challanGiven = false;
}

function stopCar() {
  car.classList.add("paused");
  isRunning = false;
  startStopBtn.textContent = "Start";
}

startStopBtn.addEventListener("click", function () {
  if (!isRunning) {
    startCar();
  } else {
    stopCar();
  }
});


car.classList.add("paused");



