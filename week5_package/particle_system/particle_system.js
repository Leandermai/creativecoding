let particles = [];

function setup(){
    createCanvas(1080, 1080);

}

function draw(){
    background(0);
    for(let i = 0; i < 5; i++){
        let p = new Particle();
        particles.push(p);
    }
    for(let i = particles.length-1; i >= 0; i--){
        particles.update();
        particles.show();
        if(particles[i].finish()){
            particles.splice(i, 1);
        }
    }
}