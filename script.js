const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const box = 20;

let snake = [];
let food;
let score;
let d;
let game;
let isRunning = false;

// Reset the game state
function resetGame() {
    snake = [];
    snake[0] = { x: 10 * box, y: 10 * box };
    generateFood();
    score = 0;
    d = null;
    document.getElementById("score").innerText = "Score: " + score;
    document.getElementById("gameOver").innerText = "";
}

// Generate new food at random location
function generateFood() {
    food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box,
    };
}

// Handle key controls
document.addEventListener("keydown", direction);

function direction(event) {
    if (!isRunning) return; // ignore keys when game not running
    if (event.key === "ArrowLeft" && d !== "RIGHT") d = "LEFT";
    else if (event.key === "ArrowUp" && d !== "DOWN") d = "UP";
    else if (event.key === "ArrowRight" && d !== "LEFT") d = "RIGHT";
    else if (event.key === "ArrowDown" && d !== "UP") d = "DOWN";
}

// Collision detection
function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x === array[i].x && head.y === array[i].y) {
            return true;
        }
    }
    return false;
}

// Draw everything
function draw() {
    // Background
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, 400, 400);

    // Draw snake
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "#00ff00" : "#009900";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    // Draw food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Snake head position
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Movement direction
    if (d === "LEFT") snakeX -= box;
    if (d === "UP") snakeY -= box;
    if (d === "RIGHT") snakeX += box;
    if (d === "DOWN") snakeY += box;

    // Check food eating
    if (snakeX === food.x && snakeY === food.y) {
        score++;
        document.getElementById("score").innerText = "Score: " + score;
        generateFood();
    } else {
        snake.pop();
    }

    const newHead = { x: snakeX, y: snakeY };

    // Check for collisions (walls or itself)
    if (
        snakeX < 0 ||
        snakeY < 0 ||
        snakeX >= canvas.width ||
        snakeY >= canvas.height ||
        collision(newHead, snake)
    ) {
        clearInterval(game);
        isRunning = false;
        document.getElementById("gameOver").innerText =
            "Game Over — Press Start to retry";
        return;
    }

    snake.unshift(newHead);
}

// Start button click handler
document.getElementById("startBtn").addEventListener("click", () => {
    if (isRunning) return;
    resetGame();
    isRunning = true;
    game = setInterval(draw, 120);
});
