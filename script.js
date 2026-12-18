const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score-board');
const scale = 20;
let score = 0;
let snake = [
    {x: scale * 5, y:// scale * 5},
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
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? '#2ecc71' : '#27ae60';
        ctx.fillRect(part.x, part.y, scale, scale);
    });

    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(food.x, food.y, scale, scale);

    scoreElement.textContent = `Score: ${score}`;
}

function update() {
    direction = nextDirection;
    let head = {x: snake[0].x, y: snake[0].y};

    if (direction === 'UP') {
        head.y -= scale;
    } else if (direction === 'DOWN') {
        head.y += scale;
    } else if (direction === 'LEFT') {
        head.x -= scale;
    } else if (direction === 'RIGHT') {
        head.x += scale;
    }

    snake.unshift(head);

    if (snake[0].x === food.x && snake[0].y === food.y) {
        score++;
        food = {x: Math.floor(Math.random() * (canvas.width / scale)) * scale, y: Math.floor(Math.random() * (canvas.height / scale)) * scale};
    } else {
        snake.pop();
    }

    if (snake[0].x < 0 || snake[0].x >= canvas.width || snake[0].y < 0 || snake[0].y >= canvas.height || checkCollision()) {
        alert(`Game Over! Your score is ${score}.`);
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

function checkCollision() {
    for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
            return true;
        }
    }
    return false;
}

setInterval(() => {
    update();
    draw();
}, 100);
