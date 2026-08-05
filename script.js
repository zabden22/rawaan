document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    createParticles();
    createParallaxBg();
    initScrollAnimations();
    initSecretLetter();
    initSparkles();
    initParallax();
    initTilt3D();
});

// =============================================
// FEATURE 1: Cinematic Loader
// =============================================
function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;
    setTimeout(() => {
        loader.classList.add('hide');
        setTimeout(() => loader.remove(), 1100);
    }, 3000);
}

// =============================================
// Floating Particles
// =============================================
function createParticles() {
    const container = document.getElementById('particles-js');
    if (!container) return;
    const elements = ['✨', '🤍', '🌸', '🕊️', '💮'];
    for (let i = 0; i < 45; i++) {
        const p = document.createElement('div');
        const size = Math.random() * 14 + 8;
        const left = Math.random() * 100;
        const dur = Math.random() * 22 + 15;
        const delay = Math.random() * 15;
        const opT = Math.random() * 0.35 + 0.08;
        p.innerHTML = elements[Math.floor(Math.random() * elements.length)];
        Object.assign(p.style, {
            position: 'absolute',
            left: `${left}%`,
            bottom: '-50px',
            fontSize: `${size}px`,
            opacity: '0',
            animation: `floatUp ${dur}s linear ${delay}s infinite`,
            zIndex: '1',
            pointerEvents: 'none'
        });
        p.style.setProperty('--opacity-target', opT);
        container.appendChild(p);
    }
    if (!document.getElementById('particle-styles')) {
        const s = document.createElement('style');
        s.id = 'particle-styles';
        s.innerHTML = `@keyframes floatUp {
            0%   { transform: translateY(0) rotate(0deg) scale(1); opacity: 0; }
            15%  { opacity: var(--opacity-target); }
            85%  { opacity: var(--opacity-target); }
            100% { transform: translateY(-115vh) rotate(360deg) scale(0.5); opacity: 0; }
        }`;
        document.head.appendChild(s);
    }
}

// =============================================
// FEATURE 3: Parallax Background
// =============================================
function createParallaxBg() {
    const bg = document.getElementById('parallax-bg');
    if (!bg) return;
    const symbols = ['🌹', '🌸', '✨', '🌿', '🌷', '💮', '🍃', '🌺', '🌼'];
    for (let i = 0; i < 28; i++) {
        const rose = document.createElement('div');
        rose.classList.add('parallax-rose');
        rose.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
        rose.style.left = `${Math.random() * 100}%`;
        rose.style.top = `${Math.random() * 300}%`;
        rose.style.fontSize = `${Math.random() * 2 + 1.5}rem`;
        rose.dataset.speed = (Math.random() * 0.12 + 0.04).toFixed(3);
        bg.appendChild(rose);
    }
}

function initParallax() {
    const roses = document.querySelectorAll('.parallax-rose');
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                roses.forEach(r => {
                    r.style.transform = `translateY(${scrollY * parseFloat(r.dataset.speed) * -1}px)`;
                });
                ticking = false;
            });
            ticking = true;
        }
    });
}

// =============================================
// Scroll Reveal Animations
// =============================================
function initScrollAnimations() {
    const els = document.querySelectorAll('.fade-in-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => observer.observe(el));
}

// =============================================
// FEATURE 2: Interactive Sparkles on Click/Touch
// =============================================
function initSparkles() {
    const emojis = ['✨', '💖', '🌸', '⭐', '💫', '🌟', '❤️', '🤍', '🌷'];
    function spawn(x, y) {
        for (let i = 0; i < 7; i++) {
            const s = document.createElement('div');
            s.classList.add('sparkle');
            s.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            s.style.left = `${x}px`;
            s.style.top  = `${y}px`;
            const angle = (i / 7) * Math.PI * 2;
            const dist  = Math.random() * 65 + 30;
            s.style.setProperty('--sx', `${Math.cos(angle) * dist}px`);
            s.style.setProperty('--sy', `${Math.sin(angle) * dist}px`);
            s.style.fontSize = `${Math.random() * 14 + 9}px`;
            s.style.animationDuration = `${Math.random() * 0.4 + 0.55}s`;
            document.body.appendChild(s);
            setTimeout(() => s.remove(), 900);
        }
    }
    document.addEventListener('click', e => spawn(e.clientX, e.clientY));
    document.addEventListener('touchstart', e => {
        const t = e.touches[0];
        spawn(t.clientX, t.clientY);
    }, { passive: true });
}

// =============================================
// FEATURE 7: Tilt 3D Effect on Images
// =============================================
function initTilt3D() {
    const cards = document.querySelectorAll('.tilt-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rotX = ((y - cy) / cy) * -10; // tilt X
            const rotY = ((x - cx) / cx) * 10;  // tilt Y
            card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.04)`;
        });
        card.addEventListener('mouseleave', () => {
            // Restore original rotation from CSS
            card.style.transform = '';
            // Re-trigger float animation
            card.style.animation = 'none';
            requestAnimationFrame(() => {
                card.style.animation = '';
            });
        });
    });
}

// =============================================
// Secret Letter Modal
// =============================================
function initSecretLetter() {
    const btn   = document.getElementById('envelope-btn');
    const modal = document.getElementById('secret-modal');
    const close = document.getElementById('close-modal');
    if (!btn) return;

    btn.addEventListener('click', () => {
        modal.classList.add('active');
        confettiBurst(btn.getBoundingClientRect());
    });
    close.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active'); });
}

function confettiBurst(rect) {
    const hearts = ['❤️', '💖', '💘', '✨', '🌸', '💫', '🌟'];
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    for (let i = 0; i < 28; i++) {
        const h = document.createElement('div');
        h.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        Object.assign(h.style, {
            position: 'fixed', left: `${cx}px`, top: `${cy}px`,
            fontSize: `${Math.random() * 22 + 10}px`,
            pointerEvents: 'none', zIndex: '1001',
            animation: 'dustFall 1.5s ease-out forwards'
        });
        const angle = Math.random() * Math.PI * 2;
        const v     = Math.random() * 130 + 70;
        h.style.setProperty('--drift-x', `${Math.cos(angle) * v}px`);
        h.style.setProperty('--drift-y', `${Math.sin(angle) * v - 70}px`);
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 1600);
    }
}
