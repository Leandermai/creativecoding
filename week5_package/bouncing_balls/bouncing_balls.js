let circle;

function setup(){
    createCanvas(600, 600);
    circle = new Circle();
}


function draw(){
    background(0);
    circle.update();
    circle.edge();
    circle.show();
}