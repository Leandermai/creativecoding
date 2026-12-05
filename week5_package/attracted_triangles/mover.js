class Mover{
    constructor(x, y, m){
      this.position = createVector(x, y);
      this.velocity = p5.Vector.random2D();
      this.acceleration = createVector(0, 0);
      this.mass = m;
      this.r = sqrt(this.mass) * 2;
    }

    update(){
      this.velocity.add(this.acceleration);
      this.position.add(this.velocity);
      this.acceleration.set(0, 0);
    }

    applyForce(force){
      let f = p5.Vector.div(force, this.mass);
      this.acceleration.add(f);
    }

    show(){
        stroke(0);
        fill(200);
        triangle(this.position.x, this.position.y, this.r * 2);
    }
}