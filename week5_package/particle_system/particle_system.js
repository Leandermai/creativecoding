let particles = [];
let wind = 0;
let windChange = 0;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(0);

  if (millis() - windChange > 2000) {
    wind = random(-PI / 3, PI / 3);
    windChange = millis();
  }

  for (let i = 0; i < 5; i++) {
    let p = new Particle();
    particles.push(p);
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    let windX = sin(wind) * 0.1;
    let windY = -cos(wind) * 0.1;

    particles[i].applyForce(createVector(windX, windY));
    particles[i].update();
    particles[i].show();

    if (particles[i].finished()) {
      particles.splice(i, 1);
    }
  }
}