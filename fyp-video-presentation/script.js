// ========== CONFIGURATION ==========
const SLIDE_TIMINGS = [
    { id: 'slide1', duration: 10000 },  // Intro: 10s
    { id: 'slide2', duration: 12000 },  // Problem: 12s
    { id: 'slide3', duration: 12000 },  // Solution: 12s
    { id: 'slide4', duration: 12000 },  // Detection: 12s
    { id: 'slide5', duration: 10000 },  // Architecture: 10s
    { id: 'slide6', duration: 10000 },  // Alerts: 10s
    { id: 'slide7', duration: 8000 },   // Tech Stack: 8s
    { id: 'slide8', duration: 10000 },  // Metrics: 10s
    { id: 'slide9', duration: 12000 },  // Closing: 12s
];
// Total: ~96 seconds (~1 min 36s)

let currentSlide = 0;
let totalDuration = SLIDE_TIMINGS.reduce((sum, s) => sum + s.duration, 0);
let elapsedTime = 0;

// ========== PARTICLES ==========
function createParticles(containerId, count) {
    const container = document.getElementById(containerId);
    if (!container) return;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 4 + 1;
        particle.style.cssText = `
            width: ${size}px; height: ${size}px;
            left: ${Math.random() * 100}%;
            animation-duration: ${Math.random() * 8 + 6}s;
            animation-delay: ${Math.random() * 5}s;
        `;
        container.appendChild(particle);
    }
}

// ========== COUNTER ANIMATION ==========
function animateCounters() {
    document.querySelectorAll('.metric-value[data-target]').forEach(el => {
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const start = performance.now();
        function update(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased).toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

// ========== SLIDE NAVIGATION ==========
function showSlide(index) {
    document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
    const slide = document.getElementById(SLIDE_TIMINGS[index].id);
    if (slide) {
        slide.classList.add('active');
        // Trigger counter animation on metrics slide
        if (SLIDE_TIMINGS[index].id === 'slide8') {
            setTimeout(animateCounters, 800);
        }
    }
}

function updateProgress() {
    const fill = document.getElementById('progressFill');
    if (fill) {
        fill.style.width = (elapsedTime / totalDuration * 100) + '%';
    }
}

function autoPlay() {
    showSlide(currentSlide);
    updateProgress();

    const timer = setInterval(() => {
        elapsedTime += 100;
        updateProgress();
    }, 100);

    setTimeout(() => {
        clearInterval(timer);
        currentSlide++;
        if (currentSlide < SLIDE_TIMINGS.length) {
            autoPlay();
        }
    }, SLIDE_TIMINGS[currentSlide].duration);
}

// ========== KEYBOARD CONTROLS ==========
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        if (currentSlide < SLIDE_TIMINGS.length - 1) {
            currentSlide++;
            showSlide(currentSlide);
        }
    } else if (e.key === 'ArrowLeft') {
        if (currentSlide > 0) {
            currentSlide--;
            showSlide(currentSlide);
        }
    }
});

// ========== INIT ==========
window.addEventListener('DOMContentLoaded', () => {
    createParticles('particles1', 50);
    createParticles('particles2', 50);

    // Start auto-play after a brief delay
    setTimeout(autoPlay, 500);
});
