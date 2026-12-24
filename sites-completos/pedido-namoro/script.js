const yesButton = document.querySelector('#yesButton');
const noButton = document.querySelector('#noButton');
const celebration = document.querySelector('#celebration');
const closeCelebration = document.querySelector('#closeCelebration');

yesButton.addEventListener('click', () => {
  celebration.classList.add('visible');
  launchHearts();
});

closeCelebration.addEventListener('click', () => {
  celebration.classList.remove('visible');
});

celebration.addEventListener('click', (event) => {
  if (event.target === celebration) celebration.classList.remove('visible');
});

noButton.addEventListener('mouseover', moveButton);
noButton.addEventListener('touchstart', (event) => {
  event.preventDefault();
  moveButton();
});

function moveButton() {
  const container = noButton.parentElement;
  const maxX = container.clientWidth - noButton.offsetWidth;
  const maxY = container.clientHeight - noButton.offsetHeight;
  const x = Math.random() * maxX - maxX / 2;
  const y = Math.random() * maxY - maxY / 2;
  noButton.style.transform = `translate(${x}px, ${y}px) scale(.9)`;
}

const canvas = document.querySelector('#particles');
const ctx = canvas.getContext('2d');
let hearts = [];

function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function launchHearts() {
  const colors = ['#c77d89', '#a84d60', '#ffffff', '#eebdca'];
  for (let i = 0; i < 90; i++) {
    hearts.push({
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.72,
      vx: (Math.random() - 0.5) * 12,
      vy: -(4 + Math.random() * 10),
      gravity: 0.12,
      size: 6 + Math.random() * 10,
      life: 1,
      decay: 0.006 + Math.random() * 0.008,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI
    });
  }
}

function drawHeart(x, y, size, color, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.3);
  ctx.bezierCurveTo(-size, -size * 0.4, -size * 0.5, -size, 0, -size * 0.45);
  ctx.bezierCurveTo(size * 0.5, -size, size, -size * 0.4, 0, size * 0.3);
  ctx.fill();
  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  hearts = hearts.filter((heart) => heart.life > 0);

  hearts.forEach((heart) => {
    heart.x += heart.vx;
    heart.y += heart.vy;
    heart.vy += heart.gravity;
    heart.life -= heart.decay;
    heart.rotation += 0.03;
    ctx.globalAlpha = Math.max(0, heart.life);
    drawHeart(heart.x, heart.y, heart.size, heart.color, heart.rotation);
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}

animate();
