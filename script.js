/* ============================================================ */
/* CLINIC IA — script.js                                         */
/* Animations, Interactions & Micro-UX                          */
/* ============================================================ */

'use strict';

// ─── DOM Ready ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initFlipCards();
    initCounters();
    initSkillBars();
    initDashboardBars();
    initSmoothScroll();
    initFormHandler();
});

/* ===========================================================
   1. PARTICLE SYSTEM (50 partículas)
   =========================================================== */
function initParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;

    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Random size between 2px and 5px
        const size = 2 + Math.random() * 3;
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float-particle ${15 + Math.random() * 15}s infinite ease-in-out;
            animation-delay: ${Math.random() * -20}s;
            opacity: ${0.2 + Math.random() * 0.5};
        `;

        container.appendChild(particle);
    }
}

/* ===========================================================
   2. NAVBAR — scroll behaviour
   =========================================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const handleScroll = debounce(() => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, 10);

    window.addEventListener('scroll', handleScroll, { passive: true });
}

/* ===========================================================
   3. MOBILE MENU
   =========================================================== */
function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');
    const links = document.querySelectorAll('.mobile-nav-link');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        toggle.classList.toggle('active', isOpen);
        toggle.setAttribute('aria-expanded', isOpen);
    });

    // Close on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
            toggle.classList.remove('active');
        });
    });
}

/* ===========================================================
   4. SCROLL REVEAL — Intersection Observer
   =========================================================== */
function initScrollReveal() {
    const elements = document.querySelectorAll('.scroll-reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger effect for grid items
                const delay = Array.from(elements).indexOf(entry.target) % 6 * 80;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

/* ===========================================================
   5. FLIP CARDS — Mobile tap support
   =========================================================== */
function initFlipCards() {
    const cards = document.querySelectorAll('.service-card-flip');
    if (!cards.length) return;

    // On mobile, toggle flip on tap
    if (window.matchMedia('(hover: none)').matches || window.innerWidth < 768) {
        cards.forEach(card => {
            card.addEventListener('click', () => {
                // Unflip others
                cards.forEach(c => {
                    if (c !== card) c.classList.remove('flipped');
                });
                card.classList.toggle('flipped');
            });
        });
    }
}

/* ===========================================================
   6. ANIMATED COUNTERS
   =========================================================== */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

/**
 * Animate a number counter from 0 to target value
 * @param {HTMLElement} el - Element with data-target attribute
 * @param {number} duration - Animation duration in ms
 */
function animateCounter(el, duration = 2200) {
    const target = parseFloat(el.dataset.target);
    const isDecimal = target % 1 !== 0;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            el.textContent = isDecimal ? target.toFixed(1) : Math.round(target).toLocaleString('es-ES');
            clearInterval(timer);
        } else {
            el.textContent = isDecimal ? current.toFixed(1) : Math.round(current).toLocaleString('es-ES');
        }
    }, 16);
}

/* ===========================================================
   7. SKILL BARS
   =========================================================== */
function initSkillBars() {
    const bars = document.querySelectorAll('.skill-fill[data-width]');
    if (!bars.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target.dataset.width;
                setTimeout(() => {
                    entry.target.style.width = target + '%';
                }, 200);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    bars.forEach(bar => observer.observe(bar));
}

/* ===========================================================
   8. DASHBOARD METRIC BARS
   =========================================================== */
function initDashboardBars() {
    const bars = document.querySelectorAll('.dm-fill');
    if (!bars.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = targetWidth;
                }, 300);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    bars.forEach(bar => observer.observe(bar));
}

/* ===========================================================
   9. SMOOTH SCROLL
   =========================================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

/* ===========================================================
   10. FORM HANDLER — Envío real a webhook n8n
   =========================================================== */

/** URL del webhook de n8n donde se reciben los datos del formulario */
const WEBHOOK_URL = 'https://rvillagomez.app.n8n.cloud/webhook/0aaccf20-f97a-41dd-9c1d-867f73fe24fa';

function initFormHandler() {
    const form = document.getElementById('contact-form');
    const btn = document.getElementById('form-submit');
    if (!form || !btn) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // ── 1. Recoger todos los campos del formulario ──────────
        const nombre = document.getElementById('nombre')?.value.trim() || '';
        const telefono = document.getElementById('telefono')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const servicio = document.getElementById('servicio')?.value || '';
        const mensaje = document.getElementById('mensaje')?.value.trim() || '';

        /** Payload JSON completo que se envía al webhook */
        const payload = {
            nombre,
            telefono,
            email,
            servicio,
            mensaje,
            // Metadatos útiles para n8n
            origen: 'Clinic IA – Formulario Web',
            fecha: new Date().toLocaleDateString('es-ES'),
            hora: new Date().toLocaleTimeString('es-ES'),
            timestamp: new Date().toISOString(),
            url: window.location.href,
            userAgent: navigator.userAgent
        };

        // ── 2. Feedback visual: estado "Enviando…" ──────────────
        const originalHTML = btn.innerHTML;
        btn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                 style="animation: spin 1s linear infinite; flex-shrink:0;">
                <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
                <path d="M12 2a10 10 0 0 1 10 10" />
            </svg>
            Enviando...
        `;
        btn.disabled = true;

        try {
            // ── 3. Envío al webhook de n8n ──────────────────────
            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            // ── 4. Éxito ────────────────────────────────────────
            console.log('✅ Formulario enviado a n8n:', payload);

            btn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
                ¡Mensaje enviado! Te contactamos pronto 🦷
            `;
            btn.style.background = 'linear-gradient(135deg, #059669, #10B981)';
            form.reset();

        } catch (error) {
            // ── 5. Error: mostrar mensaje y restaurar botón ─────
            console.error('❌ Error al enviar al webhook:', error);

            btn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                Error al enviar. Intenta de nuevo.
            `;
            btn.style.background = 'linear-gradient(135deg, #dc2626, #ef4444)';
            btn.disabled = false;

            // Restaurar botón original tras 4 s en caso de error
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
            }, 4000);
            return; // No continuar con el flujo de éxito
        }

        // ── 6. Restaurar botón tras mostrar el éxito ────────────
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.disabled = false;
        }, 5000);
    });
}

/* ===========================================================
   UTILITIES
   =========================================================== */

/**
 * Debounce function
 */
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

/**
 * Sleep (async delay)
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/* ===========================================================
   EXTRA: Nav active link on scroll
   =========================================================== */
(function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active-link');
                    if (link.getAttribute('href') === `#${entry.target.id}`) {
                        link.classList.add('active-link');
                    }
                });
            }
        });
    }, {
        threshold: 0.4,
        rootMargin: '-80px 0px 0px 0px'
    });

    sections.forEach(section => observer.observe(section));
})();

/* ===========================================================
   EXTRA: Parallax on hero bg elements
   =========================================================== */
(function initParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            const particles = document.querySelector('.particles-container');
            if (particles) {
                particles.style.transform = `translateY(${scrolled * 0.25}px)`;
            }
        }
    }, { passive: true });
})();
