let seed;

function setup(){
    createCanvas(windowWidth, windowHeight);
    noStroke();
    seed = floor(random(1, 10));
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

function draw(){
    background(180);
    randomSeed(seed);
    // 8 Kreise pro Reihe
    let outerCircles = width / 8;
    fill(255);

    //outer circle erstellen
    ellipseMode(CORNER);
    for(let i = 0; i < width; i += outerCircles){
        for(let j = 0; j < height; j += outerCircles){
            circle(i, j, outerCircles);
        }
    }

    let innerCircle = outerCircles / 2;

    // CENTER Mode weil wir in Mitte von outerCircle generieren
    ellipseMode(CENTER)
    fill(50);

    let widthShift = random(-1, 1) * mouseX / outerCircles;
    let heightShift = random(-1, 1) * mouseY / outerCircles;

    //drei mal raten was das hier dann erstellt
    for(let i = innerCircle; i < width; i += outerCircles){
        for(let j = innerCircle; j < height; j += innerCircles){
            circle(i + widthShift, j + heightShift, innerCircle);
        }
    }
}
