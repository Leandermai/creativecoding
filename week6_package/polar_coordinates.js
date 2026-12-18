let d = 8;
let n = 5;
let sliderD;
let sliderN;

function setup(){
    createCanvas(400, 400);
    sliderD = createSlider(1, 10, 5);
    sliderN = createSlider(1, 10, 5);

}

function draw(){
    let k = sliderN.value() / sliderD.value();
    background(51);
    translate(width / 2, height / 2);

    beginShape();
    stroke(255);
    strokeWeight(4);
    noFill();

    for(let a = 0; a < TWO_PI * sliderD.value(); a += 0.02){
        let r = 200 * cos(k * a);
        let x = r * cos(a);
        let y = r * sin(a);
        vertex(x, y);
    }
    endShape(CLOSE);
}