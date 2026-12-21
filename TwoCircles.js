const canvas = document.getElementById("canvas");
const c = canvas.getContext("2d");

canvas.width = innerWidth - 10;
canvas.height = innerHeight - 10;

class Circle {
  constructor(x, y, radius, color) {
    this.x = x;
    this.y = y;
    this.dx = (Math.random() - 0.5) * 4;
    this.dy = (Math.random() - 0.5) * 4;
    this.radius = radius;
    this.color = color;
  }

  draw() {
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    c.fillStyle = this.color;
    c.fill();
    c.stroke();
  }

  update() {
    // Pantulkan saat menyentuh tepi canvas
    if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
      this.dx = -this.dx;
    }
    if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
      this.dy = -this.dy;
    }

    this.x += this.dx;
    this.y += this.dy;

    this.draw();
  }
}

const radius = 100;

let miniCircle = new Circle(
  Math.random() * (canvas.width - radius * 2) + radius,
  Math.random() * (canvas.height - radius * 2) + radius,
  radius,
  "red"
);

let bigCircle = new Circle(innerWidth / 2, innerHeight / 2, 100, "green");

const getDistance = (x1, y1, x2, y2) =>
  Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));

(function animate() {
  requestAnimationFrame(animate);
  c.clearRect(0, 0, canvas.width, canvas.height);

  miniCircle.update();
  bigCircle.update();

  const distance = getDistance(
    miniCircle.x,
    miniCircle.y,
    bigCircle.x,
    bigCircle.y
  );

  if (distance <= bigCircle.radius + miniCircle.radius) {
    miniCircle.color = "cyan";
    bigCircle.color = "cyan";
  } else {
    miniCircle.color = "red";
    bigCircle.color = "green";
  }
})();
