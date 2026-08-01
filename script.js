// ======================================
// WRITTEN IN THE STARS
// PART 1
// SPACE BACKGROUND
// ======================================

const space = document.getElementById("space");
const sctx = space.getContext("2d");

const heartCanvas = document.getElementById("heart");
const hctx = heartCanvas.getContext("2d");

let W;
let H;

function resizeCanvas(){

    W = window.innerWidth;
    H = window.innerHeight;

    space.width = W;
    space.height = H;

    heartCanvas.width = W;
    heartCanvas.height = H;

}

window.addEventListener("resize",resizeCanvas);

resizeCanvas();


// ==========================
// STARS
// ==========================

const stars = [];

class Star{

    constructor(){

        this.reset();

    }

    reset(){

        this.x = Math.random()*W;

        this.y = Math.random()*H;

        this.r = Math.random()*2 + .4;

        this.a = Math.random();

        this.speed = Math.random()*0.02+.004;

        this.dir = Math.random()>0.5 ? 1 : -1;

    }

    update(){

        this.a += this.speed*this.dir;

        if(this.a>1){

            this.a=1;

            this.dir=-1;

        }

        if(this.a<0.15){

            this.a=.15;

            this.dir=1;

        }

    }

    draw(){

        sctx.beginPath();

        sctx.fillStyle=`rgba(255,255,255,${this.a})`;

        sctx.arc(this.x,this.y,this.r,0,Math.PI*2);

        sctx.fill();

    }

}

for(let i=0;i<350;i++){

    stars.push(new Star());

}


// ==========================
// SHOOTING STARS
// ==========================

const meteors=[];

class Meteor{

    constructor(){

        this.reset();

    }

    reset(){

        this.x=Math.random()*W;

        this.y=-100;

        this.length=180+Math.random()*180;

        this.speed=15+Math.random()*6;

        this.opacity=1;

        this.active=false;

        setTimeout(()=>{

            this.active=true;

            this.x=Math.random()*W;

            this.y=Math.random()*H*.35;

        },Math.random()*7000);

    }

    update(){

        if(!this.active) return;

        this.x+=this.speed;

        this.y+=this.speed*.55;

        this.opacity-=.004;

        if(this.opacity<=0){

            this.reset();

        }

    }

    draw(){

        if(!this.active) return;

        sctx.beginPath();

        sctx.strokeStyle=`rgba(255,255,255,${this.opacity})`;

        sctx.lineWidth=2;

        sctx.moveTo(this.x,this.y);

        sctx.lineTo(

            this.x-this.length,

            this.y-this.length*.55

        );

        sctx.stroke();

    }

}

for(let i=0;i<3;i++){

    meteors.push(new Meteor());

}
// ======================================
// PART 2
// ANIMATION LOOP
// ======================================

function animate(){

    requestAnimationFrame(animate);

    sctx.fillStyle="#000";

    sctx.fillRect(0,0,W,H);

    for(const star of stars){

        star.update();

        star.draw();

    }

    for(const meteor of meteors){

        meteor.update();

        meteor.draw();

    }

}

animate();


// ======================================
// SHOW TEXT
// ======================================

setTimeout(()=>{

    document.getElementById("title").style.opacity=1;

},1000);

setTimeout(()=>{

    document.getElementById("subtitle").style.opacity=1;

},1800);

setTimeout(()=>{

    document.getElementById("quote").style.opacity=1;

},2600);


// ======================================
// HEART PARTICLES
// ======================================

const particles=[];

function heartPoint(t){

    const x=16*Math.pow(Math.sin(t),3);

    const y=-(13*Math.cos(t)
    -5*Math.cos(2*t)
    -2*Math.cos(3*t)
    -Math.cos(4*t));

    return{

        x:x,

        y:y

    };

}

const particleCount = 1200;

for(let i = 0; i < particleCount; i++){

    const a = (Math.PI * 2 / particleCount) * i;

    const p=heartPoint(a);

    particles.push({

    tx:p.x,

    ty:p.y,

    x:(Math.random()-.5)*W,

    y:(Math.random()-.5)*H,

    size:Math.random()*2+1,

    

});

}
// ======================================
// PART 3
// HEART ANIMATION
// ======================================

let beat = 1;

function drawMiniHeart(x, y, size){

    hctx.beginPath();

    hctx.arc(x, y, 1.8, 0, Math.PI*2);

    hctx.fillStyle = "#630d0d";

    hctx.fill();

}

function drawHeart(){

  hctx.clearRect(0,0,W,H);

    const scale = Math.min(W,H)/42;

    for(let i = 0; i < particles.length; i++){

    const p = particles[i];

        p.x += (((W/2)+(p.tx*scale))-p.x)*0.05;

        p.y += (((H/2)+(p.ty*scale))-p.y)*0.05;

     if(i % 22 === 0){

    hctx.save();

    hctx.font = "40px Arial";

    hctx.textAlign = "center";

    hctx.textBaseline = "middle";

    hctx.fillStyle = "#f33030";

    hctx.fillText("♥", p.x, p.y - 1);

    hctx.restore();

} else {
    drawMiniHeart(p.x, p.y, p.size);

}
    }
  }

  

const oldAnimate = animate;

animate = function(){

    requestAnimationFrame(animate);

    sctx.fillStyle="#000";

    sctx.fillRect(0,0,W,H);

    for(const star of stars){

        star.update();

        star.draw();

    }

    for(const meteor of meteors){

        meteor.update();

        meteor.draw();

    }

    drawHeart();

};

animate