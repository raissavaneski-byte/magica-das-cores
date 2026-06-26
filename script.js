// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    
    if (body.classList.contains('dark')) {
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌗';
    }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href').length > 1) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Parallax / Scroll Effect (simple rainbow intensity)
window.addEventListener('scroll', () => {
    const drop = document.querySelector('.rainbow-drop');
    if (drop) {
        const scrollY = window.scrollY;
        drop.style.opacity = Math.max(0.3, 0.8 - scrollY / 800);
    }
});

// Quiz Button Glow
setInterval(() => {
    const cta = document.querySelector('.cta-button');
    if (cta) {
        cta.style.boxShadow = '0 15px 40px rgba(78, 205, 196, 0.6)';
        setTimeout(() => {
            cta.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
        }, 600);
    }
}, 3000);