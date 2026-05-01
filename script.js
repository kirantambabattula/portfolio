/* =====================================================================
   PORTFOLIO — script.js
   Randomly selects theme, background pattern, and animation style
   on every page load, then wires up all interactive behaviours.
   ===================================================================== */

const THEMES     = ['theme-dark', 'theme-blue-tech', 'theme-warm', 'theme-green'];
const PATTERNS   = ['pattern-dots', 'pattern-geometric', 'pattern-gradient', 'pattern-solid'];
const ANIMATIONS = ['anim-fade', 'anim-slide', 'anim-scale', 'anim-typewriter'];

function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

document.addEventListener('DOMContentLoaded', () => {
    const theme     = pick(THEMES);
    const pattern   = pick(PATTERNS);
    const animation = pick(ANIMATIONS);

    document.body.classList.add(theme, pattern, animation);

    initScrollAnimations();
    initNavbar();
    initMobileMenu();
    initCounters();

    if (animation === 'anim-typewriter') {
        initTypewriter();
    }
});

/* ---- Scroll-triggered .animate-on-scroll → .animated ---- */
function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    if (!('IntersectionObserver' in window)) {
        elements.forEach(el => el.classList.add('animated'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
}

/* ---- Navbar: scroll backdrop + active link tracking ---- */
function initNavbar() {
    const navbar   = document.getElementById('navbar');
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navLinks = document.querySelectorAll('.nav-links a');

    function onScroll() {
        navbar.classList.toggle('scrolled', window.scrollY > 20);

        let current = sections[0]?.id || '';
        for (const sec of sections) {
            if (window.scrollY >= sec.offsetTop - 90) current = sec.id;
        }

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            document.body.classList.remove('menu-open');
            document.getElementById('nav-toggle').setAttribute('aria-expanded', 'false');
        });
    });
}

/* ---- Mobile hamburger toggle ---- */
function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    toggle.addEventListener('click', () => {
        const open = document.body.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', String(open));
    });
}

/* ---- Count-up animation for hero stats ---- */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');

    if (!('IntersectionObserver' in window)) {
        counters.forEach(el => { el.textContent = el.dataset.target; });
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
}

function countUp(el) {
    const end      = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const step     = 16;
    const inc      = end / (duration / step);
    let   current  = 0;

    const timer = setInterval(() => {
        current += inc;
        if (current >= end) {
            el.textContent = end;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current);
        }
    }, step);
}

/* ---- Typewriter effect for hero title ---- */
function initTypewriter() {
    const el = document.getElementById('typewriter-target');
    if (!el) return;

    const fullText = el.textContent.trim();
    el.textContent = '';
    el.style.opacity = '1';

    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    cursor.textContent = '|';
    el.after(cursor);

    let i = 0;

    function type() {
        if (i < fullText.length) {
            el.textContent += fullText.charAt(i++);
            setTimeout(type, 55 + Math.random() * 35);
        } else {
            setTimeout(() => {
                cursor.style.animation = 'none';
                cursor.style.opacity   = '0';
            }, 2500);
        }
    }

    setTimeout(type, 750);
}
