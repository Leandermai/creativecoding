function setup() {
  createCanvas(1024, 1024);
  stroke(0);
  noFill();
  colorMode(HSB, 100, 100, 100);
}

//mathe o.o
function drawRose(amplitude, n, d, offset) {
  let k = n / d;
  randomSeed(int(k * 10000));
  stroke(random(0, 100), random(0, 80), 100);

  beginShape();
  for (let a = 0; a < TWO_PI * d; a += 0.1) {
    let r = amplitude * cos(k * a) + offset;
    let x = r * cos(a);
    let y = r * sin(a);
    vertex(x, y);
  }
  endShape(CLOSE);
}

function draw() {
  background(0);
  let cellSize = 120;
  let animation = (1 + sin(0.001 * millis())) * cellSize / 8;

  for (let n = 1; n < 8; n++) {
    for (let d = 1; d < 10; d++) {
      push();
      translate(n * cellSize, d * cellSize);
      drawRose(cellSize / 3 - animation, n, d, animation);
      pop();
    }
  }
}