const canvas = document.getElementById("canvas");
const c = canvas.getContext("2d");

let viewWidth = window.innerWidth;
let viewHeight = window.innerHeight;

function resizeCanvas() {
  viewWidth = window.innerWidth;
  viewHeight = window.innerHeight;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(viewWidth * dpr);
  canvas.height = Math.floor(viewHeight * dpr);
  c.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Jaga lingkaran yang sudah ada agar tidak keluar layar saat resize
  for (const circle of circleArray) {
    circle.x = Math.min(
      Math.max(circle.x, circle.radius),
      viewWidth - circle.radius
    );
    circle.y = Math.min(
      Math.max(circle.y, circle.radius),
      viewHeight - circle.radius
    );
  }
}

const colors = [
  // Baris 1
  "#55EFC4", // Light Greenish Blue
  "#81ECEC", // Faded Poster
  "#74B9FF", // Green Darner Tail
  "#A29BFE", // Shy Moment
  "#DFE6E9", // City Lights

  // Baris 2
  "#00B894", // Mint Leaf
  "#00CEC9", // Robin's Egg Blue
  "#0984E3", // Electron Blue
  "#6C5CE7", // Exodus Fruit
  "#B2BEC3", // Soothing Breeze

  // Baris 3
  "#FFEAA7", // Sour Lemon
  "#FAB1A0", // First Date
  "#FF7675", // Pink Glamour
  "#FD79A8", // Pico-8 Pink
  "#636E72", // American River

  // Baris 4
  "#FDCB6E", // Bright Yarrow
  "#E17055", // Orangeville
  "#D63031", // Chi-Gong
  "#E84393", // Prunus Avium
  "#2D3436", // Dracula Orchid
];

class Circle {
  constructor(x, y, radius, baseColor) {
    this.x = x;
    this.y = y;
    this.dx = (Math.random() - 0.5) * 2;
    this.dy = (Math.random() - 0.5) * 2;
    this.radius = radius;
    this.baseRadius = radius;
    this.baseColor = baseColor;
    this.color = baseColor;
    this.isColliding = false;
  }

  draw() {
    c.save();
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);

    c.globalAlpha = this.isColliding ? 0.8 : 0.25;
    c.fillStyle = this.baseColor;
    c.fill();

    c.globalAlpha = 1;
    c.lineWidth = this.isColliding ? 3 : 1.5;
    c.strokeStyle = this.isColliding ? "#ffffee" : this.baseColor;
    c.stroke();
    c.restore();
  }

  update() {
    if (this.x + this.radius >= viewWidth || this.x - this.radius <= 0) {
      this.dx = -this.dx;
    }
    if (this.y + this.radius >= viewHeight || this.y - this.radius <= 0) {
      this.dy = -this.dy;
    }

    this.x += this.dx;
    this.y += this.dy;

    this.draw();
  }
}

const getDistance = (x1, y1, x2, y2) =>
  Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)); // c² = a² + b²

const circleArray = [];
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Sesuaikan ukuran & jumlah lingkaran untuk layar HP vs desktop
const isMobile = viewWidth < 640;
const radius = isMobile ? 18 : 30;
const totalCircles = isMobile ? 25 : 70;
// Membuat garis memudar otomatis berdasarkan jarak
const maxDistance = isMobile ? 90 : 140;

for (let i = 0; i < totalCircles; i++) {
  const x = Math.random() * (viewWidth - radius * 2) + radius;
  const y = Math.random() * (viewHeight - radius * 2) + radius;
  const baseColor = colors[Math.floor(Math.random() * colors.length)];
  circleArray.push(new Circle(x, y, radius, baseColor));
}

(function animate() {
  requestAnimationFrame(animate);
  c.clearRect(0, 0, canvas.width, canvas.height);

  // 1. Reset status tiap frame
  for (const circle of circleArray) {
    circle.isColliding = false;
  }

  // 2. Cek pasangan & gambar garis penghubung
  for (let i = 0; i < circleArray.length; i++) {
    for (let j = i + 1; j < circleArray.length; j++) {
      const a = circleArray[i];
      const b = circleArray[j];
      const distance = getDistance(a.x, a.y, b.x, b.y);

      // A. Logika saat lingkaran bersentuhan (denyut & menyala)
      if (distance <= a.radius + b.radius) {
        a.isColliding = true;
        b.isColliding = true;
      }

      // B. Logika garis jaring (muncul lebih awal & memudar halus)
      if (distance < maxDistance) {
        const opacity = 1 - distance / maxDistance;
        c.beginPath();
        c.moveTo(a.x, a.y);
        c.lineTo(b.x, b.y);
        c.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.5})`; // 0.5 agar tidak terlalu menyilaukan
        c.lineWidth = 1.5;
        c.stroke();
      }
    }
  }


  // 3. Denyut ukuran halus + update posisi
  for (const circle of circleArray) {
    const targetRadius = circle.isColliding
      ? circle.baseRadius + 5
      : circle.baseRadius;
    circle.radius += (targetRadius - circle.radius) * 0.15;
    circle.update();
  }
})();
