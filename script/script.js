const canvas = document.getElementById('sky');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Адаптация под размеры окна
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    generateStars();
    drawBackground();
});

// Функция рисования градиентного неба и звёзд
function drawBackground() {
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#0d1b2a'); // верх — тёмно-синий
    gradient.addColorStop(1, '#000000'); // низ — чёрный
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Рисуем пулл звёзд
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
    });
}
const stars = [];

function generateStars(count = 150) {
    stars.length = 0;
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height * 0.7,
            radius: Math.random() * 1.5,
        });
    }
}

// Метеоры svg
const meteors = [
    { el: document.getElementById('meteor1'), x: 0, y: 0, speed: 2, trail: [] },
    { el: document.getElementById('meteor2'), x: 0, y: 0, speed: 3, trail: [] },
    { el: document.getElementById('meteor3'), x: 0, y: 0, speed: 1.5, trail: [] },
];

// Начальные позиции
meteors.forEach(meteor => {
    resetMeteor(meteor);

    meteor.originalSpeed = meteor.speed; // обычная скорость

    meteor.el.addEventListener('mouseenter', () => {
        meteor.speed *= 3;
        setTimeout(() => { meteor.speed = meteor.originalSpeed; }, 1500);
    });
});

// Сбрасываем координаты метеоров
function resetMeteor(meteor) {
    meteor.x = Math.random() * canvas.width;
    meteor.y = -Math.random() * 100;
    meteor.trail = [];
}

// Метеоры летят!
function animateMeteors() {
    drawTrails();

    meteors.forEach(meteor => {
        meteor.y += meteor.speed;
        meteor.x += meteor.speed * 0.5;

        // Если вышел за экран — сбросить
        if (meteor.y > canvas.height || meteor.x > canvas.width) {
            resetMeteor(meteor);
        }

        // Обновить позицию SVG круга
        meteor.el.setAttribute('cx', meteor.x);
        meteor.el.setAttribute('cy', meteor.y);
    });

    requestAnimationFrame(animateMeteors);
}

function drawTrails() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBackground();

    meteors.forEach(meteor => {
        meteor.trail.push({ x: meteor.x, y: meteor.y });

        // Ограничиваем длину следа
        if (meteor.trail.length > 25) {
            meteor.trail.shift();
        }

        // Рисуем след
        for (let i = 0; i < meteor.trail.length - 1; i++) {
            const p1 = meteor.trail[i];
            const p2 = meteor.trail[i + 1];
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            const opacity = i / meteor.trail.length;
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
            ctx.lineWidth = i / meteor.trail.length;
            ctx.stroke();
        }
    });
}

generateStars();
drawBackground();
animateMeteors();

