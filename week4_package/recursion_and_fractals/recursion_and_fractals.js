function setup() {
    createCanvas(1080, 720);
    noStroke();
    fill(255);
    ellipseMode(CENTER);
    angleMode(DEGREES);
}

function draw() {
    background(220);
    translate(width / 2, height / 2);

    //je weiter mouse auf x-achse desto mehr fractals
    let recursion = map(mouseX, 0, width, 1, 5);
    drawFractal(floor(recursion));
}

function drawFractal(recursionDepth) {
    if (recursionDepth <= 0) {
        circle(0, 0, width);
    } else {
        recursionDepth--;
        rotate(0.5 * frameCount);
        scale(0.3);

        for (let sX = -1; sX < 2; sX += 2) {
            for (let sY = -1; sY < 2; sY += 2) {
                push();
                scale(sX, sY);
                translate(width / 2, height / 2);
                drawFractal(recursionDepth);
                pop();
            }
        }
    }
}
//i cast feel tongue in mouth