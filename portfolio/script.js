/* =========================
   Portfolio JS
   ========================= */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// Year
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Theme toggle
const themeToggle = $('#themeToggle');
const getTheme = () => document.documentElement.getAttribute('data-theme') || 'light';

function applyTheme(theme){
  if (theme === 'dark') document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.removeAttribute('data-theme');

  const icon = themeToggle?.querySelector('i');
  if (icon){
    icon.classList.remove('fa-moon','fa-sun');
    icon.classList.add(theme === 'dark' ? 'fa-sun' : 'fa-moon');
  }
}

try{
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') applyTheme('dark');
  else if (saved === 'light') applyTheme('light');
  else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }
}catch{ applyTheme('light'); }

themeToggle?.addEventListener('click', () => {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try{ localStorage.setItem('theme', next); }catch{}
});

// Mobile menu (simple approach: toggle nav-link visibility)
const hamburger = $('#hamburger');
const navLinks = $('#navLinks');

function setMobileOpen(open){
  if (!navLinks) return;
  navLinks.style.display = open ? 'flex' : '';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.right = '20px';
  navLinks.style.top = '72px';
  navLinks.style.padding = '14px 14px';
  navLinks.style.border = '1px solid var(--border)';
  navLinks.style.borderRadius = '16px';
  navLinks.style.background = 'color-mix(in oklab, var(--bg) 78%, transparent)';
  navLinks.style.backdropFilter = 'blur(10px)';
  navLinks.style.zIndex = '60';
  navLinks.style.gap = '6px';
  navLinks.style.width = 'max-content';
}


hamburger?.addEventListener('click', () => {
  const expanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', String(!expanded));
  setMobileOpen(!expanded);
});

// Close mobile menu on link click
$$('.nav-link', document).forEach(a => {
  a.addEventListener('click', () => {
    if (window.innerWidth <= 768){
      hamburger?.setAttribute('aria-expanded','false');
      if (navLinks){ navLinks.style.display=''; }
    }
  });
});

// Active navigation highlight + smooth scroll
const nav = document.querySelector('.nav');
const navAnchorEls = $$('.nav-link');

const sections = navAnchorEls
  .map(a => $(a.getAttribute('href')))
  .filter(Boolean);

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navAnchorEls.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    });
  },
  { root: null, threshold: 0.3 }
);

sections.forEach(sec => observer.observe(sec));

// Typing effect
const typingTextEl = $('#typingText');
const typingWords = ['Tech Enthusiast', 'UI/UX  Designer', 'frontend Developer', 'GEN AI Learner'];

if (typingTextEl){
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;
  const typeDelay = 90;
  const deleteDelay = 45;
  const pauseDelay = 900;

  function tick(){
    const current = typingWords[wordIndex];

    if (!deleting){
      charIndex++;
      typingTextEl.textContent = current.slice(0, charIndex);

      if (charIndex === current.length){
        deleting = true;
        setTimeout(tick, pauseDelay);
        return;
      }

      setTimeout(tick, typeDelay);
    } else {
      charIndex--;
      typingTextEl.textContent = current.slice(0, Math.max(0,charIndex));

      if (charIndex <= 0){
        deleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
      }
      setTimeout(tick, deleteDelay);
    }
  }

  setTimeout(tick, 600);
}

// Scroll reveal
const revealEls = $$('[data-reveal]');
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting){
        e.target.classList.add('revealed');
        revealObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach(el => revealObs.observe(el));

// Progress bar animation
const progressBars = $$('.bar span');
const progressObs = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const pct = el.style.getPropertyValue('--w') || '';
      if (!el.dataset.animated && pct){
        el.style.width = pct;
        el.dataset.animated = 'true';
      }
      progressObs.unobserve(el);
    });
  },
  { threshold: 0.35 }
);
progressBars.forEach(b => progressObs.observe(b));

// Testimonials slider
const track = $('#testimonialTrack');
const prevBtn = $('#prevTestimonial');
const nextBtn = $('#nextTestimonial');
const dotsWrap = $('#testimonialDots');

if (track && prevBtn && nextBtn && dotsWrap){
  const items = $$('.testimonial', track);
  let index = 0;

  function renderDots(){
    dotsWrap.innerHTML = '';
    items.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (i === index ? ' active' : '');
      dot.setAttribute('aria-label', `Go to testimonial ${i+1}`);
      dot.addEventListener('click', () => setIndex(i));
      dotsWrap.appendChild(dot);
    });
  }

  function setIndex(i){
    index = (i + items.length) % items.length;
    items.forEach((it, idx) => it.classList.toggle('active', idx === index));
    $$('.dot', dotsWrap).forEach((d, idx) => d.classList.toggle('active', idx === index));
  }

  prevBtn.addEventListener('click', () => setIndex(index - 1));
  nextBtn.addEventListener('click', () => setIndex(index + 1));

  items.forEach((it, i) => it.classList.toggle('active', i === 0));
  renderDots();
  setInterval(() => setIndex(index + 1), 6500);
}

// Contact form validation
const form = $('#contactForm');
if (form){
  const getVal = (id) => (document.getElementById(id)?.value || '').trim();
  const setErr = (id, msg) => {
    const err = document.getElementById(id+'Error');
    if (!err) return;
    err.textContent = msg;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = getVal('name');
    const email = getVal('email');
    const subject = getVal('subject');
    const message = getVal('message');

    setErr('name','');
    setErr('email','');
    setErr('subject','');
    setErr('message','');

    let ok = true;

    if (name.length < 2){ setErr('name','Please enter your name (min 2 chars).'); ok=false; }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk){ setErr('email','Please enter a valid email.'); ok=false; }

    if (subject.length < 3){ setErr('subject','Subject should be at least 3 characters.'); ok=false; }

    if (message.length < 10){ setErr('message','Message should be at least 10 characters.'); ok=false; }

    const note = $('#formNote');
    if (ok){
      if (note) note.textContent = 'Message sent! (Demo form — connect backend to enable sending).';
      form.reset();
    } else {
      if (note) note.textContent = '';
    }
  });
}

// To top
const toTopBtn = $('#toTop');
const onScroll = () => {
  if (!toTopBtn) return;
  toTopBtn.style.display = window.scrollY > 600 ? 'grid' : 'none';
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

