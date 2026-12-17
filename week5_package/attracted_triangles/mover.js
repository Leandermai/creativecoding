class Mover {
  constructor(x, y, m) {
    this.position = createVector(x, y);
    this.velocity = p5.Vector.random2D();
    this.acceleration = createVector(0, 0);
    this.angle = 0;
  }

  //falls an edges, bounce
  checkEdges() {
    if (this.position.x > width || this.position.x < 0) {
      this.velocity.x *= -1;
    }
    
    if (this.position.y > height || this.position.y < 0) {
      this.velocity.y *= -1;
    }
  }

  //update aktuelle position
  update() {
    this.velocity.add(this.acceleration);
    this.velocity.limit(10);
    this.position.add(this.velocity);
    this.acceleration.set(0, 0);

    //berechnet richtung zum vector der auf mouse zeigt
    this.angle = atan2(this.velocity.y, this.velocity.x);
    this.checkEdges();
  }

  //generiert triangles
  show() {
    push();
    translate(this.position.x, this.position.y);
    rotate(this.angle);
    triangle(0, -7, 20, 0, 0, 7);
    pop();
  }
}