class Attractor{
    constructor(x, y, m){
        this.position = createVector(x, y);
        this.mass = m;
        this.r = sqrt(this.mass);
    }

    show(){
        noStroke();
        fill(255, 0, 100);
        ellipse(this.position.x, this.position.y, this.r*2);
    }

    attract(mover){
        let force = p5.Vector.sub(this.position, mover.position);
        let distance = constrain(force.magSq(), 100, 1000);
        let G = 50;
        let str = G * (this.mass * mover.mass) / distance;

        force.setMag(str);

        //balls weg von cursor
        if(mouseIsPressed){
            force.mult(-1);
        }
        mover.applyForce(force);
    }
}