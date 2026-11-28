class Circle{
    constructor(x, y, r){
        this.x = x;
        this.y = y;
        this.r = r;
    }

    createCircle(){
        ellipse(x, y, r, r);
    }

}

function setup(){
    createCanvas(1024, 1080);
    noStroke();
    background(220);
    fill(255);
}

function draw(){
    const newCircle = new Circle(50, 50, 50);
    newCircle.createCircle();
}