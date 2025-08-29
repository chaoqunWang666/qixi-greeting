const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const numParticles = Math.floor(canvas.width / 10);

const mouse = {
    x: null,
    y: null
};

// 监听触摸和鼠标移动
window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
    createBurst(2);
});

window.addEventListener('touchmove', (event) => {
    event.preventDefault();
    mouse.x = event.touches[0].clientX;
    mouse.y = event.touches[0].clientY;
    createBurst(5);
});

window.addEventListener('touchstart', (event) => {
    mouse.x = event.touches[0].clientX;
    mouse.y = event.touches[0].clientY;
    createBurst(5);
});


class Particle {
    constructor(x, y, size, color, weight) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.color = color;
        this.weight = weight; // 速度
        this.directionX = (Math.random() * 2) - 1;
    }

    update() {
        this.y += this.weight;
        this.x += this.directionX;

        // 粒子循环
        if (this.y > canvas.height) {
            this.y = 0 - this.size;
            this.x = Math.random() * canvas.width;
            this.weight = (Math.random() * 1.5) + 1;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
    }
}

function init() {
    particles = [];
    for (let i = 0; i < numParticles; i++) {
        const size = (Math.random() * 2) + 1;
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const weight = (Math.random() * 1.5) + 1; // 速度
        const color = `hsl(${Math.random() * 360}, 100%, 85%)`;
        particles.push(new Particle(x, y, size, color, weight));
    }
}

function createBurst(count) {
    for (let i = 0; i < count; i++) {
        const size = (Math.random() * 2) + 1;
        const weight = (Math.random() * 0.5) + 0.5;
        const color = `hsl(${Math.random() * 360}, 100%, 85%)`;
        if (mouse.x && mouse.y) {
            particles.push(new Particle(mouse.x, mouse.y, size, color, weight));
        }
    }
}

function animate() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // 创造拖尾效果
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        // 移除屏幕外的粒子以优化性能
        if (particles[i].y > canvas.height + 10 || particles[i].x < -10 || particles[i].x > canvas.width + 10) {
            particles.splice(i, 1);
            i--;
        }
    }
    requestAnimationFrame(animate);
}

init();
animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});
// --- 新增绘制向日葵的代码 ---

/**
 * 在指定的 canvas 上绘制向日葵
 * @param {string} canvasId - canvas 元素的 ID
 * @param {string} petalColor - 花瓣颜色
 * @param {string} centerColor - 花心颜色
 */
function drawSunflower(canvasId, petalColor, centerColor) {
  const sunflowerCanvas = document.getElementById(canvasId);
  if (!sunflowerCanvas) return;
  const ctx = sunflowerCanvas.getContext('2d');

  // 为绘图设置一个固定的内部高分辨率，以保证清晰度
  const resolution = 300; 
  sunflowerCanvas.width = resolution;
  sunflowerCanvas.height = resolution;

  const centerX = resolution / 2;
  const centerY = resolution / 2;
  const mainRadius = resolution / 2.8; // 花瓣环绕的半径
  const petalCount = 16;

  // 绘制花瓣
  ctx.fillStyle = petalColor;
  for (let i = 0; i < petalCount; i++) {
      const angle = i * (Math.PI * 2 / petalCount);
      // 计算每个花瓣的中心点
      const petalX = centerX + Math.cos(angle) * mainRadius * 0.6;
      const petalY = centerY + Math.sin(angle) * mainRadius * 0.6;
      
      ctx.beginPath();
      // 使用椭圆绘制花瓣形状
      ctx.ellipse(petalX, petalY, mainRadius / 1.8, mainRadius / 4, angle, 0, Math.PI * 2);
      ctx.fill();
  }

  // 绘制花心
  ctx.fillStyle = centerColor;
  ctx.beginPath();
  ctx.arc(centerX, centerY, mainRadius / 1.5, 0, Math.PI * 2);
  ctx.fill();
}

// 页面加载后立即绘制两个向日葵
drawSunflower('sunflower-left', '#FFC0CB', '#8B4513'); // 粉色
drawSunflower('sunflower-right', 'gold', '#8B4513');   // 黄色