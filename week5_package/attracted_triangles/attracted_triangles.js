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

    //vector der auf mouse zeigt
    let mouse = createVector(mouseX, mouseY);
    
    for (let mover of movers) {    

      //the missile knows where it is because it knows where it isnt
        let direction = p5.Vector.sub(mouse, mover.position);
        direction.normalize();
        direction.mult(0.5);

        //wenn mouse pressed dann weg von mouse
        mover.acceleration = mouseIsPressed ? direction.copy().mult(-1): direction.copy();
        mover.update();
        mover.show();
    }
    
  circle(mouseX, mouseY, 20);
}