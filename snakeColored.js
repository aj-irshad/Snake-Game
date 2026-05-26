// DOM elements
const gameBoard = document.getElementById("gameBoard");
const nowScore = document.querySelector(".now");
const bestScore = document.querySelector(".best");
const dialogBox = document.getElementById("dialogBox");

// constants
const BOARD_SIZE = 18;
const SNAKE_SPEED = 8;

// game state variables
let lastPaintTime = 0;
let currentScore = 0;
let highScore = 0;

// snake direction and arrays
let snakeDir = { x: 0, y: 0 };
let snakeArr = [{ x: 13, y: 7 }];
let foodArr = { x: 7, y: 13 };

// audio
const foodMusic = new Audio("music/food.mp3");
const gameOverMusic = new Audio("music/gameover.mp3");
const moveMusic = new Audio("music/move.mp3");
const gameMusic = new Audio("music/music.mp3");

// main game loop
function main(currentTime) {
  window.requestAnimationFrame(main);
  if ((currentTime - lastPaintTime) / 1000 < 1 / SNAKE_SPEED) return;
  lastPaintTime = currentTime;
  gameEngine();
}
window.requestAnimationFrame(main);

// check collision
function isCollide(snake) {
  // Self collision
  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
      return true;
    }
  }

  // Wall collision
  return (
    snake[0].x < 0 ||
    snake[0].x > BOARD_SIZE ||
    snake[0].y <= 0 ||
    snake[0].y > BOARD_SIZE
  );
}

document.querySelector(".restartBtn").addEventListener("click", () => {
  gameOver = false;

  snakeArr = [{ x: 13, y: 7 }];
  foodArr = { x: 7, y: 13 };
  currentScore = 0;

  nowScore.textContent = "Score: 0";

  snakeDir = { x: 1, y: 0 };
  gameMusic.currentTime = 0;
  gameMusic.play();
});

// game engine
function gameEngine() {
  if (isCollide(snakeArr)) {
    gameOverMusic.play();
    gameMusic.pause();
    snakeDir = { x: 0, y: 0 };
    document.querySelector(".yourScore").textContent = "Score: " + currentScore;
    dialogBox.showModal();

    snakeArr = [{ x: 13, y: 7 }];
    foodArr = { x: 7, y: 13 };
    currentScore = 0;
    nowScore.textContent = "Score: " + currentScore;
    gameMusic.play();
    return;
  }
  if (snakeArr[0].x === foodArr.x && snakeArr[0].y === foodArr.y) {
    foodMusic.play();
    currentScore++;
    if (currentScore > highScore) {
      highScore = currentScore;
      localStorage.setItem("hiscore", highScore);
      bestScore.textContent = "Highest: " + highScore;
    }
    nowScore.textContent = "Score: " + currentScore;
    snakeArr.unshift({
      x: snakeArr[0].x + snakeDir.x,
      y: snakeArr[0].y + snakeDir.y,
    });
    foodArr = {
      x: Math.floor(Math.random() * BOARD_SIZE) + 1,
      y: Math.floor(Math.random() * BOARD_SIZE) + 1,
    };
  }
  for (let i = snakeArr.length - 2; i >= 0; i--)
    snakeArr[i + 1] = { ...snakeArr[i] }; // move snake
  snakeArr[0].x += snakeDir.x;
  snakeArr[0].y += snakeDir.y;
  drawEntities(); // render snake & food
}

// draw snake and food
function drawEntities() {
  document.querySelectorAll(".snake, .food").forEach((el) => el.remove());
  snakeArr.forEach((seg, i) => {
    const snakeEl = document.createElement("div");
    snakeEl.style.gridRowStart = seg.y;
    snakeEl.style.gridColumnStart = seg.x;
    snakeEl.classList.add("snake", i === 0 ? "snakeHead" : "snakeBody");
    gameBoard.appendChild(snakeEl);
  });
  const foodEl = document.createElement("div");
  foodEl.style.gridRowStart = foodArr.y;
  foodEl.style.gridColumnStart = foodArr.x;
  foodEl.classList.add("food");
  gameBoard.appendChild(foodEl);
}

// create static board once
function createBoard() {
  for (let row = 1; row <= BOARD_SIZE; row++)
    for (let col = 1; col <= BOARD_SIZE; col++) {
      const cell = document.createElement("div");
      cell.style.gridRowStart = row;
      cell.style.gridColumnStart = col;
      cell.classList.add(
        "cell",
        (row + col) % 2 === 0 ? "cell-even" : "cell-odd",
      );
      gameBoard.appendChild(cell);
    }
}
createBoard();

// key controls
window.addEventListener("keydown", (e) => {
  moveMusic.play();
  switch (e.key) {
    case "ArrowUp":
      snakeDir = { x: 0, y: -1 };
      break;
    case "ArrowDown":
      snakeDir = { x: 0, y: 1 };
      break;
    case "ArrowLeft":
      snakeDir = { x: -1, y: 0 };
      break;
    case "ArrowRight":
      snakeDir = { x: 1, y: 0 };
      break;
  }
});

// initialize high score
highScore = Number(localStorage.getItem("hiscore")) || 0;
bestScore.textContent = "Highest: " + highScore;

/* const body = document.getElementById("body");
body.addEventListener("touchstart", work);
body.addEventListener("touchend", work); */
