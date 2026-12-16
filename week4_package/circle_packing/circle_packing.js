function preload(){
    img = loadImage("https://127.0.0.1:5500/week4_package/circle_packing/data/2026.jpg");
}

class Circle{
    constructor(x, y, r){
        this.x = x;
        this.y = y;
        this.r = r;
    }
    growing = true;
    
    grow(){
        if(this.growing){
            this.r += 0.5;
        }
    }

    //keine circles auf dem rand generieren
    edges(){
    return (this.x + this.r >= width || this.x - this.r <= 0 || this.y + this.r >= height || this.y - this.r <= 0);
    }

    //erstellt circle
    show(){
        fill(255);
        noStroke();
        ellipse(this.x, this.y, this.r * 2);
    }

}
const circles = [];
const spots = [];

function createCircle(){
    let r = floor(random(spots.length));
    let spot = spots[r];
    let x = spot.x;
    let y = spot.y;
    let valid = true;

    //falls anderer circle zu nahe dran mach keinen circle
    for(let other of circles){
        let d = dist(x, y, other.x, other.y);
        if(d < other.r + 1){
            valid = false;
            break;
        }
    }
    if(valid){
        return new Circle(x, y, 1);
    } else {
        return null;
    }
}


function setup(){
    createCanvas(554, 554);
    img.loadPixels();

    //ueber bild gehen und nach validen spots suchen (schau nach rgb value)
    for(let x = 0; x < img.width; x++){
        for(let y = 0; y < img.height; y++){
            let index = (x + y * img.width) * 4;
            let r = img.pixels[index];
            let g = img.pixels[index + 1];
            let b = img.pixels[index + 2];
            let brightnessValue = (r + g + b) / 3;
            if(brightnessValue > 1){
                spots.push(createVector(x, y));
            }
        }
    }
}

function draw(){
    background(0);
    let total = 10;
    let count = 0;
    let attempts = 0;

    while(count < total){
        let newC = createCircle();
        if(newC != null){
            circles.push(newC);
            count++;
        }
        attempts++;
        if(attempts > 1000){
            break;
        }
    }

    for(let circle of circles){
        if(circle.growing){
            circle.grow();
            if(circle.edges()){
                circle.growing = false;
            }
            for(let other of circles){
                if(circle !== other){
                    let d = dist(circle.x,circle.y,other.x,other.y);
                    if(d < circle.r + other.r + 2){
                        circle.growing = false;
                        break;
                    }
                }
            }
        }
        circle.show();
    }
}