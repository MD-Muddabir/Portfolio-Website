document.documentElement.classList.remove('no-js');

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// Theme toggle
const themeToggle = $('#themeToggle');
const userTheme = localStorage.getItem('theme');
if (userTheme === 'light') document.documentElement.classList.add('light');
themeToggle?.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const isLight = document.documentElement.classList.contains('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    themeToggle.textContent = isLight ? '☀️' : '🌙';
});
themeToggle && (themeToggle.textContent = document.documentElement.classList.contains('light') ? '☀️' : '🌙');

// Mobile nav toggle
const navToggle = $('#navToggle');
const navList = $('#primaryMenu');
navToggle?.addEventListener('click', () => {
    const open = navList?.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(Boolean(open)));
});
$$('.nav-link').forEach(link => link.addEventListener('click', () => navList?.classList.remove('open')));

// Smooth scroll
$$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId.length <= 1) return;
        const el = document.querySelector(targetId);
        if (!el) return;
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', targetId);
    });
});

// Back to top
const backToTop = $('#backToTop');
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 400;
    backToTop?.classList.toggle('show', scrolled);
});
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Loader
window.addEventListener('load', () => {
    $('#loader')?.classList.add('hidden');
});

// Year
$('#year').textContent = new Date().getFullYear();

// Typewriter
(function typewriterEffect() {
    const el = $('#typewriter');
    if (!el) return;
    const phrases = ['Frontend Developer', 'Full Stack Developer', 'UI Engineer'];
    let i = 0, j = 0, deleting = false;
    const tick = () => {
        const current = phrases[i];
        j += deleting ? -1 : 1;
        el.textContent = current.slice(0, j);
        if (!deleting && j === current.length) {
            deleting = true; setTimeout(tick, 1200); return;
        }
        if (deleting && j === 0) { deleting = false; i = (i + 1) % phrases.length; }
        setTimeout(tick, deleting ? 50 : 90);
    };
    tick();
})();

// Progress bars on scroll
const progressBars = $$('.progress');
const onProgressInView = entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const percent = Number(el.getAttribute('data-percent') || '0');
            el.style.setProperty('--p', percent + '%');
            el.style.position = 'relative';
            el.style.setProperty('--width', percent + '%');
            el.style.setProperty('--width-internal', percent + '%');
            el.style.setProperty('--color', 'var(--color-primary)');
            el.style.setProperty('--bg', '#303038');
            el.style.setProperty('--transition', 'width 1.2s ease');
            el.style.setProperty('--shadow', 'none');
            el.style.setProperty('--radius', '999px');
            el.style.setProperty('--border', '1px solid var(--color-border)');
            el.style.setProperty('--height', '12px');
            // animate by setting ::after width via inline style on child
            el.querySelector('.value')?.insertAdjacentHTML('afterbegin', '');
            el.style.setProperty('--animated-width', percent + '%');
            el.style.setProperty('overflow', 'hidden');
            el.style.setProperty('borderRadius', '999px');
            el.style.setProperty('border', '1px solid var(--color-border)');
            el.style.setProperty('background', '#25252b');
            el.style.setProperty('animation', 'none');
            el.style.setProperty('transition', 'none');
            el.style.setProperty('contain', 'paint');
            el.style.setProperty('isolation', 'isolate');
            el.classList.add('animated');
            // set width via inline style on pseudo via additional element
            const bar = document.createElement('div');
            bar.className = 'bar-fill';
            bar.style.position = 'absolute';
            bar.style.inset = '0';
            bar.style.width = '0%';
            bar.style.background = 'linear-gradient(90deg, var(--color-primary), #9f58e9)';
            bar.style.transition = 'width 1.2s ease';
            el.appendChild(bar);
            requestAnimationFrame(() => { bar.style.width = percent + '%'; });
            observer.unobserve(el);
        }
    });
};
const observer = new IntersectionObserver(onProgressInView, { threshold: 0.4 });
progressBars.forEach(pb => observer.observe(pb));

// Circular skills
$$('.circle-skill').forEach(item => {
    const pct = Number(item.getAttribute('data-percent') || '0');
    const circle = $('.circle', item);
    const deg = Math.round(360 * (pct / 100));
    circle.style.background = `conic-gradient(var(--color-primary) ${deg}deg, #303038 ${deg}deg)`;
});

// Contact form validation (client-only)
const form = $('#contactForm');
const statusEl = $('#formStatus');
const submitBtn = $('#submitBtn');

function setError(id, message) {
    const el = $('#error-' + id);
    if (el) el.textContent = message || '';
}

function validateEmail(value) {
    return /.+@.+\..+/.test(value);
}

form?.addEventListener('submit', async e => {
    e.preventDefault();
    setError('name'); setError('email'); setError('subject'); setError('message');
    statusEl.textContent = '';

    const data = {
        name: $('#name').value.trim(),
        email: $('#email').value.trim(),
        subject: $('#subject').value.trim(),
        message: $('#message').value.trim()
    };

    let valid = true;
    if (data.name.length < 2) { setError('name', 'Please enter your full name.'); valid = false; }
    if (!validateEmail(data.email)) { setError('email', 'Enter a valid email address.'); valid = false; }
    if (data.subject.length < 3) { setError('subject', 'Subject is too short.'); valid = false; }
    if (data.message.length < 10) { setError('message', 'Message should be at least 10 characters.'); valid = false; }
    if (!valid) return;

    submitBtn.classList.add('is-loading');
    try {
        // Simulate async submission
        await new Promise(res => setTimeout(res, 900));
        statusEl.textContent = 'Thanks! Your message has been sent.';
        form.reset();
    } catch (err) {
        statusEl.textContent = 'Something went wrong. Please try again later.';
    } finally {
        submitBtn.classList.remove('is-loading');
    }
});



