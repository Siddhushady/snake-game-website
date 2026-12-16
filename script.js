const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.document.getElementById('score-board'); // Note: fixed in code below
const scale = 20;
let score = 0;

// Re-selecting score element correctly
const scoreDisplay = document.getElementById('score-board');

let snake = [
    {x: scale * 5, y: scale * 5},
    {x: scale * 4, y: scale * 5},
    {x: scale * 3, y: scale * 5},
    {x: scale * 2, y: scale * 5},
    {x: scale * 1, y: scale * 5}
];

let direction = 'RIGHT';
let nextDirection = 'RIGHT';
let food = {x: scale * 10, y: scale * 10};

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
    // Clear canvas with a dark background
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Snake
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? '#2ecc71' : '#27ae60'; // Head is lighter green
        ctx.fillRect(part.x, part(part.y, part.x, scale, scale); // Fixed logic below
    });
}
