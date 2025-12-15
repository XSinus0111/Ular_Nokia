const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;
const canvasSize = canvas.width;

let snake;
let direction;
let food;
let score;
let gameLoop;

function init() {
  snake = [{ x: 9 * box, y: 10 * box }];
  direction = "RIGHT";
  score = 0;
  food = randomFood();

  clearInterval(gameLoop);
  gameLoop = setInterval(draw, 120);
}

function randomFood() {
  return {
    x: Math.floor(Math.random() * (canvasSize / box)) * box,
    y: Math.floor(Math.random() * (canvasSize / box)) * box
  };
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  if (e.key.toLowerCase() === "r") init();
});

function collision(head, body) {
  return body.some(segment => segment.x === head.x && segment.y === head.y);
}

function draw() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvasSize, canvasSize);

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4caf50" : "#81c784";
    ctx.fillRect(part.x, part.y, box, box);
    ctx.strokeStyle = "#000";
    ctx.strokeRect(part.x, part.y, box, box);
  });

  // Food
  ctx.fillStyle = "#ff5252";
  ctx.fillRect(food.x, food.y, box, box);

  // Movement
  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === "LEFT") headX -= box;
  if (direction === "UP") headY -= box;
  if (direction === "RIGHT") headX += box;
  if (direction === "DOWN") headY += box;

  // Eat food
  if (headX === food.x && headY === food.y) {
    score++;
    food = randomFood();
  } else {
    snake.pop();
  }

  const newHead = { x: headX, y: headY };

  // Game Over
  if (
    headX < 0 ||
    headY < 0 ||
    headX >= canvasSize ||
    headY >= canvasSize ||
    collision(newHead, snake)
  ) {
    clearInterval(gameLoop);
    ctx.fillStyle = "#fff";
    ctx.font = "30px Arial";
    ctx.fillText("GAME OVER", 90, 200);
    ctx.font = "16px Arial";
    ctx.fillText("Tekan R untuk restart", 105, 230);
    return;
  }

  snake.unshift(newHead);

  // Score
  ctx.fillStyle = "#fff";
  ctx.font = "16px Arial";
  ctx.fillText("Score: " + score, 10, 20);
}

init();
