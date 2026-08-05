document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loading');
    const celebrationScreen = document.getElementById('celebration-screen');
    const canvas = document.getElementById('particles-canvas');
    const galleryContainer = document.querySelector('.gallery-container');
    const ctx = canvas.getContext('2d');

    let w, h;
    let particles = [];
    let mouse = { x: -1000, y: -1000 };

    // Wait for loading animation to finish then switch screens
    setTimeout(() => {
        loadingScreen.classList.remove('active');
        celebrationScreen.classList.add('active');
        initParticles();
        animate();
    }, 4500);

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        
        // Soft parallax for the entire gallery container
        if (galleryContainer) {
            let dx = (mouse.x - w/2) * 0.02;
            let dy = (mouse.y - h/2) * 0.02;
            galleryContainer.style.transform = `translate(${-dx}px, ${-dy}px)`;
        }
    });
    
    window.addEventListener('touchmove', (e) => {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
    });

    const colors = ['#d4af37', '#f3e5ab', '#b76e79', '#ffffff']; // Gold, light gold, rose gold, white

    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * h; // Initial random y
        }
        
        reset() {
            this.x = Math.random() * w;
            this.y = h + Math.random() * 100;
            this.size = Math.random() * 2.5 + 0.5;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.speedY = -(Math.random() * 0.5 + 0.1); // Slow float up
            this.speedX = (Math.random() - 0.5) * 0.4; // Gentle horizontal drift
            this.opacity = Math.random() * 0.5 + 0.2;
            this.glow = Math.random() * 15 + 5;
            this.angle = Math.random() * Math.PI * 2;
            this.spin = (Math.random() - 0.5) * 0.01;
            this.twinkleSpeed = (Math.random() - 0.5) * 0.02;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.angle) * 0.3;
            this.angle += this.spin;

            // Twinkle effect
            this.opacity += this.twinkleSpeed;
            if(this.opacity < 0.1 || this.opacity > 0.8) {
                this.twinkleSpeed = -this.twinkleSpeed;
            }

            // Soft interactive parallax with mouse for particles
            let dx = mouse.x - w/2;
            let dy = mouse.y - h/2;
            
            let targetX = this.x - dx * 0.005;
            let targetY = this.y - dy * 0.005;

            // Reset when out of bounds at top
            if (this.y < -10) {
                this.reset();
                this.y = h + 10;
            }
            if (this.x > w + 20) this.x = -20;
            if (this.x < -20) this.x = w + 20;
            
            return { x: targetX, y: targetY };
        }

        draw(pos) {
            ctx.save();
            ctx.translate(pos.x, pos.y);
            ctx.rotate(this.angle);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.shadowBlur = this.glow;
            ctx.shadowColor = this.color;
            
            // Draw a magical 4-point star/sparkle instead of a circle
            ctx.beginPath();
            const s = this.size;
            ctx.moveTo(0, -s * 2);
            ctx.quadraticCurveTo(0, 0, s * 2, 0);
            ctx.quadraticCurveTo(0, 0, 0, s * 2);
            ctx.quadraticCurveTo(0, 0, -s * 2, 0);
            ctx.quadraticCurveTo(0, 0, 0, -s * 2);
            ctx.fill();
            
            // Inner core for extra glow
            ctx.globalAlpha = this.opacity + 0.2;
            ctx.beginPath();
            ctx.arc(0, 0, this.size * 0.3, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();

            ctx.restore();
        }
    }

    function initParticles() {
        const numParticles = window.innerWidth > 768 ? 120 : 60; // slightly less since stars are bigger
        for(let i = 0; i < numParticles; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, w, h);

        particles.forEach(p => {
            let pos = p.update();
            p.draw(pos);
        });

        requestAnimationFrame(animate);
    }
});
