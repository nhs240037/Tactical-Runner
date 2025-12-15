const rand = (min, max) => Math.random() * (max - min) + min;

let canvas = document.getElementById('liquid');
/**
 * @type {CanvasRenderingContext2D}
 */
let ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  ctx = canvas.getContext('2d');
  init();
});

const colors = [
  'rgba(255,255,245,0.125)', 'rgba(255,255,250,0.25)', 'rgba(255,255,240,0.375)'
];
const count = 20;
const radiusRange = [100, 300];
const speed = 1.5;
const image = new Image();
image.src = "../asset/noise.png";

let hue = 0;
let particles = [];

// 初期化
function init() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = [];

  for (let i = 0; i < count; i++) {
    let r = rand(radiusRange[0], radiusRange[1]);
    let x = rand(0, canvas.width);
    let y = rand(0, canvas.height);
    let colorIndex = Math.floor(rand(0, 3));
    let vx = (rand(-1, 1) > 0 ? 1 : -1) * speed;
    let vy = (rand(-1, 1) > 0 ? 1 : -1) * speed;

    particles.push({
      x, y, r,
      color: colors[colorIndex],
      vx, vy
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  /**
   * @type {CanvasGradient}
   */
  let gradi = ctx.createLinearGradient(0, canvas.height, canvas.width, 0);
  let step1 = chroma(hue, 0.5, lightness, "hsl");
  let step2 = step1.set("hsl.h", "+90");
  let step3 = step2.set("hsl.h", "+90");
  // console.log(hue, step1.hex(), step2.hex(), step3.hex());
  gradi.addColorStop(0, step1.hex());
  gradi.addColorStop(0.5, step2.hex());
  gradi.addColorStop(1, step3.hex());
  ctx.fillStyle = gradi;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = ctx.createPattern(image, "repeat");
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    // 境界反射
    if (p.x + p.vx >= canvas.width || p.x + p.vx <= 0) p.vx *= -1;
    if (p.y + p.vy >= canvas.height || p.y + p.vy <= 0) p.vy *= -1;

    p.x += p.vx;
    p.y += p.vy;

    // 単純な円描画
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });


  requestAnimationFrame(animate);
}

init();
animate();
