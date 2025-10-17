// Navbar background change on scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(25,0,40,1)";
    navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.7)";
  } else {
    navbar.style.background = "rgba(25,0,40,0.9)";
    navbar.style.boxShadow = "0 2px 5px rgba(0,0,0,0.5)";
  }
});

// Fade-in sections on scroll with stagger effect
const sections = document.querySelectorAll('.fade-in-section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 200); // stagger delay 0.2s
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));

// Interactive Particle Background
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particlesArray = [];
let mouse = { x: null, y: null };

// Particle constructor
class Particle {
  constructor(x, y, size, speedX, speedY, color) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.speedX = speedX;
    this.speedY = speedY;
    this.color = color;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Bounce edges
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

    // Move toward mouse
    if(mouse.x && mouse.y){
      let dx = mouse.x - this.x
      let dy = mouse.y - this.y;
      let dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < 100){
        this.x -= dx * 0.002;
        this.y -= dy * 0.002;
      }
    }
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

// Initialize particles
function initParticles() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particlesArray = [];
  const numberOfParticles = Math.floor((canvas.width * canvas.height)/8000);
  for(let i=0;i<numberOfParticles;i++){
    let size = Math.random()*3 +1;
    let x = Math.random()*canvas.width;
    let y = Math.random()*canvas.height;
    let speedX = (Math.random()-0.5)*0.5;
    let speedY = (Math.random()-0.5)*0.5;
    let color = `rgba(155,89,182,${Math.random()})`;
    particlesArray.push(new Particle(x,y,size,speedX,speedY,color));
  }
}

// Draw connections
function connectParticles(){
  for(let a=0;a<particlesArray.length;a++){
    for(let b=a;b<particlesArray.length;b++){
      let dx = particlesArray[a].x - particlesArray[b].x;
      let dy = particlesArray[a].y - particlesArray[b].y;
      let dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < 120){
        ctx.beginPath();
        ctx.strokeStyle = `rgba(155,89,182,${1 - dist/120})`;
        ctx.lineWidth = 1;
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
        ctx.stroke();
      }
    }
  }
}

// Animate particles
function animateParticles() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particlesArray.forEach(p=>{
    p.update();
    p.draw();
  });
  connectParticles();
  requestAnimationFrame(animateParticles);
}

// Mouse move
canvas.addEventListener('mousemove', function(e){
  mouse.x = e.x;
  mouse.y = e.y;
});
canvas.addEventListener('mouseleave', function(){
  mouse.x = null;
  mouse.y = null;
});

// Window resize
window.addEventListener('resize', initParticles);

// Start
initParticles();
animateParticles();

const techItems = document.querySelectorAll('.tech-item');
const observerTech = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if(entry.isIntersecting){
      setTimeout(()=>{
        entry.target.classList.add('visible');
      }, index * 150); // stagger 0.15s
    }
  });
}, {threshold: 0.1});
techItems.forEach(item => observerTech.observe(item));
