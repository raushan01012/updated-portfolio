'use strict';

// ── DOM refs ──────────────────────────────────────────────────────────
const loader      = document.getElementById('loader');
const loaderFill  = document.getElementById('loaderFill');
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const navbar      = document.getElementById('navbar');
const navMenu     = document.getElementById('navMenu');
const menuToggle  = document.getElementById('menuToggle');
const navLinks    = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scrollTop');
const typingTextEl = document.getElementById('typingText');
const revealItems  = document.querySelectorAll('.reveal');
const sections     = document.querySelectorAll('header[id], section[id]');
const filterBtns   = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const skillFills   = document.querySelectorAll('.skill-bar-fill');
const contactForm  = document.getElementById('contactForm');
const formStatus   = document.getElementById('formStatus');

// ── Page Loader ───────────────────────────────────────────────────────
let loadProgress = 0;

const loaderInterval = setInterval(() => {
  loadProgress += Math.random() * 18 + 8;
  if (loadProgress >= 100) {
    loadProgress = 100;
    clearInterval(loaderInterval);
    if (loaderFill) loaderFill.style.width = '100%';
    setTimeout(() => {
      loader?.classList.add('hide');
      document.body.style.overflow = '';
    }, 400);
  }
  if (loaderFill) loaderFill.style.width = Math.min(loadProgress, 100) + '%';
}, 80);

document.body.style.overflow = 'hidden';

window.addEventListener('load', () => {
  loadProgress = 100;
  if (loaderFill) loaderFill.style.width = '100%';
  clearInterval(loaderInterval);
  setTimeout(() => {
    loader?.classList.add('hide');
    document.body.style.overflow = '';
  }, 300);
}, { once: true });

// Safety fallback
setTimeout(() => {
  loader?.classList.add('hide');
  document.body.style.overflow = '';
}, 3000);

// ── Custom Cursor ─────────────────────────────────────────────────────
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  }
});

function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  if (cursorTrail) {
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top  = trailY + 'px';
  }
  requestAnimationFrame(animateTrail);
}
animateTrail();

// Hide cursor on mobile
if ('ontouchstart' in window) {
  cursor?.remove();
  cursorTrail?.remove();
}

// ── Theme Toggle ──────────────────────────────────────────────────────
const html = document.documentElement;
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle?.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  if (!themeIcon) return;
  themeIcon.className = theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
}

// ── Navbar ────────────────────────────────────────────────────────────
menuToggle?.addEventListener('click', () => {
  navMenu?.classList.toggle('show');
});

document.addEventListener('click', (e) => {
  if (!navMenu || !menuToggle) return;
  if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
    navMenu.classList.remove('show');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') navMenu?.classList.remove('show');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => navMenu?.classList.remove('show'));
});

// ── Scroll Effects ────────────────────────────────────────────────────
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(handleScroll);
    ticking = true;
  }
}, { passive: true });

function handleScroll() {
  const scrollY = window.scrollY;

  // Navbar
  navbar?.classList.toggle('scrolled', scrollY > 40);

  // Scroll top button
  scrollTopBtn?.classList.toggle('show', scrollY > 300);

  ticking = false;
}

scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Reveal on Scroll ──────────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealItems.forEach(item => revealObserver.observe(item));

// ── Active Nav Link on Scroll ──────────────────────────────────────────
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Typing Effect ─────────────────────────────────────────────────────
if (typingTextEl) {
  const words = ['digital experiences', 'clean interfaces', 'responsive websites', 'modern UI designs'];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    typingTextEl.textContent = word.substring(0, ci);

    if (!deleting) {
      ci++;
      if (ci > word.length) { deleting = true; setTimeout(type, 1200); return; }
    } else {
      ci--;
      if (ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; }
    }
    setTimeout(type, deleting ? 40 : 80);
  }
  type();
}

// ── Project Filters ───────────────────────────────────────────────────
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const tags = card.getAttribute('data-tags') || '';
      const show = filter === 'all' || tags.includes(filter);
      card.classList.toggle('hidden', !show);
    });
  });
});

// ── Skill Bars Animation ──────────────────────────────────────────────
const skillObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const width = fill.getAttribute('data-width');
      setTimeout(() => { fill.style.width = width + '%'; }, 150);
      obs.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

// ── Contact Form ──────────────────────────────────────────────────────
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('fname')?.value.trim();
  const email   = document.getElementById('femail')?.value.trim();
  const subject = document.getElementById('fsubject')?.value.trim();
  const msg     = document.getElementById('fmsg')?.value.trim();

  if (!name || !email || !msg) {
    showStatus('Please fill in all required fields.', 'error');
    return;
  }

  const submitBtn = contactForm.querySelector('.form-submit');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }

  // Open mail client with pre-filled data
  const mailBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`;
  const mailLink = `mailto:raushankumar.portfolio@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent(mailBody)}`;
  window.location.href = mailLink;

  setTimeout(() => {
    showStatus('✓ Opening your mail app... Thanks for reaching out!', 'success');
    contactForm.reset();
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send Message <i class="ri-send-plane-line"></i>';
    }
  }, 600);
});

function showStatus(msg, type) {
  if (!formStatus) return;
  formStatus.textContent = msg;
  formStatus.style.color = type === 'success' ? 'var(--accent)' : '#f87171';
  setTimeout(() => { formStatus.textContent = ''; }, 5000);
}

// ── Smooth scroll for anchor links ───────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Init ──────────────────────────────────────────────────────────────
handleScroll();
