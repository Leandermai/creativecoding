let particles = [];

function setup(){
    createCanvas(1080, 1080);

}

function draw(){
    background(0);
    p.show();
    let p = new Particle();
    particles.push(p);
    for(let i = 0; i < particles.length; i++){
        particles.update();
        particles.show();
        if(particles[i].finish()){
            particles.splice(i, 1);
        }
    }
}