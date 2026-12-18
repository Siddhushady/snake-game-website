const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score-board');
const scale = 20;
let score = 0;
let snake = [
    {x: scale * 5, y: scale * 5},
    {x: scale * 4, y: scale * 5},
    {x: scale * 3, y: scale * 5},
    {x: scale * 2, y: scale * 5},
    {x: scale * 1, y: scale * 5}
];
let direction = 'RIGHT';
let nextDirection = 'RIGHT';
let food = {x: Math.floor(Math.random() * (canvas.width / scale)) * scale, y: Math.floor(Math.random() * (canvas.height / scale)) * scale};

document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
            if (direction !== 'DOWN') nextDirection = 'UP';
            break;
        case 'ArrowDown':
            if (direction !== 'UP') nextDirection = 'DOWN';
            break;
        case 'ArrowLeft':
            if (direction !== 'RIGHT') nextDirection = 'LEFT';
            break;
        case 'ArrowRight':
            if (direction !== 'LEFT') nextDirection = 'RIGHT';
            break;
    }
});

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    snake.forEach((part) => {
        ctx.fillStyle = 'green';
        ctx.fillRect(part.x, part.y, scale, scale);
    });
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x, food    .y, scale, scale);
    ctx.fillStyle = 'white';
    scoreElement.textContent = `Score: ${score}`;
}

function update() {
    direction = nextDirection;
    let head = {x: snake[0].x, y: snake[0].y};
    if (direction === 'UP') head.y -= scale;
    if (direction === 'DOWN') head.y += scale;
    if (direction === 'LEFT') head.x -= scale;
    if (direction === 'RIGHT') head.x += scale;
    snake.unshift(head);
    if (snake[0].x === food.x && snake[0].y === food.y) {
        score++;
        food = {x: Math.floor(Math.random() * (canvas.width / scale)) * scale, y: Math.floor(Math.random() * (canvas.height / scale)) * scale};
    } else {
        snake.pop();
    }
    if (snake[0].x < 0 || snake[0].x >= canvas.width || snake[0].y < 0 || snake[0].y >= canvas.height || snake.slice(1).some((part) => part.x === snake[0].x && part.y === snake[0].y)) {
        alert('Game Over!');
        score = 0;
        snake = [
            {x: scale * 5, y: scale * 5},
            {x: scale * 4, y: scale * 5},
            {x: scale * 3, y: scale * 5},
            {x: scale * 2, y: scale * 5},
            {x: scale * 1, y: scale * 5}
        ];
        direction = 'RIGHT';
        nextDirection = 'RIGHT';
        food = {x: Math.floor(Math.random() * (canvas.width / scale)) * scale, y: Math.floor(Math.random() * (canvas.height / scale)) * scale};
    }
}

setInterval(() => {
    update();
    draw();
}, 100);