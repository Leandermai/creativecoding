let movers = [];
let attractor;

function setup(){
    createCanvas(2048, 2048);
    for(let i = 0; i < 10; i++){
        let x = random(width);
        let y = random(height);
        let m = random(50, 150);
        movers[i] = new Mover(x, y, m);
    }
    attractor = new Attractor(mouseX, mouseY, 5);
}


function draw(){
    background(0);
    
    //warum attractor und mover krallah wiese
    attractor.position.set(mouseX, mouseY);
    for(let mover of movers){
        mover.update();
        mover.show();
        attractor.attract(mover);
    }
    attractor.show();
}
//rawr 2