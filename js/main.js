/* ============================================================
   AI TIRUVIZHA 2026 — MAIN JAVASCRIPT
   ============================================================ */

'use strict';

/* ─── NAVBAR ─────────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    });
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  // Mark active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ─── SCROLL ANIMATIONS ──────────────────────────────────────── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, entry.target.dataset.delay || 0);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.fade-up, .fade-in, .slide-left, .slide-right').forEach((el, i) => {
    if (!el.dataset.delay) {
      const siblings = Array.from(el.parentElement?.children || []);
      const index = siblings.indexOf(el);
      el.dataset.delay = Math.min(index * 80, 400);
    }
    observer.observe(el);
  });
}

/* ─── COUNTER ANIMATION ──────────────────────────────────────── */
function animateCounter(el, target, duration = 2000, suffix = '') {
  const start = performance.now();
  const startVal = 0;
  el.textContent = startVal + suffix;

  function update(timestamp) {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4); // ease-out-quart
    const current = Math.floor(startVal + (target - startVal) * eased);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const duration = parseInt(el.dataset.duration, 10) || 2000;
        animateCounter(el, target, duration, suffix);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => observer.observe(el));
}

/* ─── TOAST NOTIFICATION ─────────────────────────────────────── */
window.showToast = function(message, type = 'info', duration = 4000) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${message}</span>`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, duration);
};

/* ─── COUNTDOWN TIMER ────────────────────────────────────────── */
function initCountdown() {
  // Check for [data-cd] elements (days/hours/minutes/seconds slots)
  const cdDays    = document.querySelectorAll('[data-cd="days"]');
  const cdHours   = document.querySelectorAll('[data-cd="hours"]');
  const cdMins    = document.querySelectorAll('[data-cd="minutes"]');
  const cdSecs    = document.querySelectorAll('[data-cd="seconds"]');

  // Nothing to update — exit silently
  if (!cdDays.length && !cdHours.length && !cdMins.length && !cdSecs.length) return;

  // Event: 04 June 2026, 09:00 AM IST (UTC+5:30)
  const eventDate = new Date('2026-06-04T09:00:00+05:30');

  function update() {
    const now  = new Date();
    const diff = eventDate - now;

    if (diff <= 0) {
      // Event is live — show a live message in every slot
      [cdDays, cdHours, cdMins, cdSecs].forEach(els =>
        els.forEach(el => { el.textContent = '🎉'; })
      );
      // Also update the cd-title if present
      document.querySelectorAll('.cd-title').forEach(el => {
        el.textContent = '🎉 Event is LIVE Now!';
      });
      return;
    }

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    cdDays.forEach(el  => { el.textContent = String(days).padStart(2, '0'); });
    cdHours.forEach(el => { el.textContent = String(hours).padStart(2, '0'); });
    cdMins.forEach(el  => { el.textContent = String(minutes).padStart(2, '0'); });
    cdSecs.forEach(el  => { el.textContent = String(seconds).padStart(2, '0'); });
  }

  update();                        // run immediately
  setInterval(update, 1000);       // then every second
}

/* ─── SMOOTH SCROLL ──────────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ─── PARTICLE CANVAS ────────────────────────────────────────── */
function initParticles(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.5 + 0.2,
      color: Math.random() > 0.5
        ? `rgba(0,212,255,${(Math.random() * 0.5 + 0.2).toFixed(2)})`
        : `rgba(123,47,247,${(Math.random() * 0.4 + 0.1).toFixed(2)})`
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: 80 }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(31,111,235,${(1 - dist / 100) * 0.2})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
}

/* ─── TYPED TEXT EFFECT ──────────────────────────────────────── */
function initTyped(selector, texts, speed = 80, pause = 2000) {
  const el = document.querySelector(selector);
  if (!el) return;

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = texts[textIndex];
    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? speed / 2 : speed;

    if (!isDeleting && charIndex === current.length) {
      delay = pause;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
}

/* ─── REGISTRATION LIVE COUNT ────────────────────────────────── */
function initLiveCount() {
  const el = document.getElementById('liveRegCount');
  if (!el) return;

  // Simulated live count (replace with actual API call)
  let count = parseInt(localStorage.getItem('regCount') || '312');
  el.textContent = count;

  setInterval(() => {
    if (Math.random() > 0.6) {
      count += Math.floor(Math.random() * 3) + 1;
      localStorage.setItem('regCount', count);
      el.style.transform = 'scale(1.2)';
      el.style.color = 'var(--cyan)';
      setTimeout(() => {
        el.textContent = count;
        el.style.transform = 'scale(1)';
        el.style.color = '';
      }, 300);
    }
  }, 5000);
}

/* ─── QR CODE GENERATOR ──────────────────────────────────────── */
function generateQR(text, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const size = 180;
  const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}&bgcolor=080f20&color=00D4FF&margin=2`;
  const img = document.createElement('img');
  img.src = url;
  img.alt = 'QR Code';
  img.style.cssText = 'border-radius:12px;width:100%;max-width:180px;';
  container.appendChild(img);
}

/* ─── TABS ───────────────────────────────────────────────────── */
function initTabs() {
  document.querySelectorAll('.tab-nav').forEach(nav => {
    const tabs = nav.querySelectorAll('.tab-btn');
    const panels = nav.closest('.tab-container')?.querySelectorAll('.tab-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach(t => t.classList.remove('active'));
        panels?.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(target)?.classList.add('active');
      });
    });
  });
}

/* ─── ACCORDION ──────────────────────────────────────────────── */
function initAccordion() {
  document.querySelectorAll('.accordion-item').forEach(item => {
    const header = item.querySelector('.accordion-header');
    header?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ─── IDEA BANK FILTER ───────────────────────────────────────── */
function initIdeaFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.idea-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const dept = card.dataset.dept;
        const show = filter === 'all' || dept === filter;
        card.style.opacity = show ? '1' : '0.2';
        card.style.pointerEvents = show ? 'all' : 'none';
        card.style.transform = show ? 'scale(1)' : 'scale(0.95)';
      });
    });
  });
}

/* ─── COPY TO CLIPBOARD ──────────────────────────────────────── */
window.copyToClipboard = function(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied to clipboard!', 'success', 2000);
  }).catch(() => {
    showToast('Copy failed. Please copy manually.', 'error');
  });
};

/* ─── THEME TOGGLE (Light/Dark) ──────────────────────────────── */
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.dataset.theme = saved;
  btn.textContent = saved === 'dark' ? '☀️' : '🌙';

  btn.addEventListener('click', () => {
    const current = document.documentElement.dataset.theme;
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
    btn.textContent = next === 'dark' ? '☀️' : '🌙';
  });
}

/* ─── BACK TO TOP ────────────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── FORM VALIDATION HELPERS ────────────────────────────────── */
window.FormHelper = {
  required: (val) => val.trim().length > 0,
  email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
  phone: (val) => /^[6-9]\d{9}$/.test(val.replace(/\s/g, '')),
  regNumber: (val) => val.trim().length >= 5,

  validate(fields) {
    let valid = true;
    fields.forEach(({ id, rule, message }) => {
      const input = document.getElementById(id);
      const error = input?.parentElement.querySelector('.form-error');
      if (!input) return;

      const ok = rule(input.value);
      if (!ok) {
        valid = false;
        input.style.borderColor = '#ff6b6b';
        if (error) { error.style.display = 'block'; error.textContent = message; }
      } else {
        input.style.borderColor = 'rgba(0,200,100,0.5)';
        if (error) error.style.display = 'none';
      }
    });
    return valid;
  },

  reset(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.reset();
    form.querySelectorAll('.form-control').forEach(el => {
      el.style.borderColor = '';
    });
    form.querySelectorAll('.form-error').forEach(el => {
      el.style.display = 'none';
    });
  }
};

/* ─── LOCAL STORAGE UTILS ────────────────────────────────────── */
window.Storage = {
  set: (key, data) => localStorage.setItem(`ait2026_${key}`, JSON.stringify(data)),
  get: (key) => { try { return JSON.parse(localStorage.getItem(`ait2026_${key}`)); } catch { return null; } },
  remove: (key) => localStorage.removeItem(`ait2026_${key}`)
};

/* ─── INIT ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();
  initCounters();
  initCountdown();
  initSmoothScroll();
  initTyped('#typed-text', [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Neural Networks',
    'Computer Vision',
    'Natural Language Processing',
    'Generative AI'
  ]);
  initLiveCount();
  initTabs();
  initAccordion();
  initIdeaFilter();
  initBackToTop();
  initThemeToggle();

  // Init particles on pages that have the canvas
  initParticles('heroCanvas');
  generateQR('https://aitiruvizha.rathinam.in/register', 'qrContainer');
});
