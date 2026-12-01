class Circle{
    constructor(){
        this.position = createVector(random(width), random(height));
        this.velocity = createVetor(random(-2, 2), random(-2, 2));
    }

    update(){
        this.position.add(this.velocity);
    }

    show(){
        stroke(0);
        fill(200);
        circle(this.position.x, this.position.y, 50)
    }

    Copy

  edges(){
    if (this.position.x > width) {
      this.position.x = 0;
    } else if (this.position.x < 0) {
      this.position.x = width;
    }

    if (this.position.y > height) {
      this.position.y = 0;
    } else if (this.position.y < 0) {
      this.position.y = height;
    }
    }
    /*
    update(){
        let mouse = createVector(mouseX, mouseY);
        let dir = p5.Vector.sub(mouse, this.position);
        dir.normalize();
        dir.mult(0.2);
        this.acceleration = dir;
        this.velocity.add(this.acceleration);
        this.velocity.limit(this.topSpeed);
        this.positi.add(this.velocity);
    }
    */
}