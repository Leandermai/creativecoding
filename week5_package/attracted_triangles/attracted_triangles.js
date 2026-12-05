let movers = [];

function setup() {
  createCanvas(2048, 2048);
  strokeWeight(2);

  for (let i = 0; i < 10; i++) {
    movers.push(new Mover());
  }
}

function draw() {
    background(0);
    fill(200);
    noStroke();

    let mouse = createVector(mouseX, mouseY);
    
    for (let mover of movers) {    
        let direction = p5.Vector.sub(mouse, mover.position);
        direction.normalize();
        direction.mult(0.5);

        mover.acceleration = mouseIsPressed ? direction.copy().mult(-1): direction.copy();
        mover.update();
        mover.show();
    }
    
  fill(mouseIsPressed ? 120 : 80);
  circle(mouseX, mouseY, 20);
}