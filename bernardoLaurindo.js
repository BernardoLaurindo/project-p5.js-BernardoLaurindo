const RAYS_DATA = [
  { a0:   0.00, a1:   3.40, cor: '#008871' },
  { a0:   3.40, a1:  47.50, cor: '#ECD104' },
  { a0:  47.50, a1:  73.60, cor: '#81BA4F' },
  { a0:  73.60, a1:  91.00, cor: '#185598' },
  { a0:  91.00, a1: 108.30, cor: '#00836C' },
  { a0: 108.30, a1: 133.40, cor: '#EDD205' },
  { a0: 133.40, a1: 176.40, cor: '#81B94E' },
  { a0: 176.40, a1: 222.85, cor: '#195297' },
  { a0: 222.85, a1: 249.80, cor: '#008A73' },
  { a0: 249.80, a1: 269.45, cor: '#E7D101' },
  { a0: 269.45, a1: 289.25, cor: '#7BB64C' },
  { a0: 289.25, a1: 316.90, cor: '#1D569B' },
  { a0: 316.90, a1: 360.00, cor: '#008A73' },
];

let rotOffset = 0;
let autoSpinSpeed = 0;

function setup() {
  let size = min(windowWidth, windowHeight);
  createCanvas(size, size);
}

function draw() {
  background(255);

  let cx = width * 0.499;
  let cy = height * 0.487;
  let diag = dist(0, 0, width, height);
  let isHovering = (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height);

  if (isHovering) {
    autoSpinSpeed = lerp(autoSpinSpeed, 0.38, 0.04);
    cursor(HAND);
  } else {
    autoSpinSpeed = lerp(autoSpinSpeed, 0.0, 0.03);
    cursor(ARROW);
  }
  rotOffset += autoSpinSpeed;

  noStroke();
  for (let ray of RAYS_DATA) {
    fill(ray.cor);
    beginShape();
    vertex(cx, cy);
    let spanDeg = ray.a1 - ray.a0;
    let steps = max(2, ceil(spanDeg / 4));
    for (let i = 0; i <= steps; i++) {
      let t = i / steps;
      let a = radians(ray.a0 + rotOffset + t * spanDeg);
      vertex(cx + diag * cos(a), cy + diag * sin(a));
    }
    endShape(CLOSE);
  }
}

function windowResized() {
  let size = min(windowWidth, windowHeight);
  resizeCanvas(size, size);
}