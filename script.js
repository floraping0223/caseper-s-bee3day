// ====== NAV SCROLL EFFECT ======
const nav = document.getElementById('nav');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  nav.classList.toggle('scrolled', scrollY > 80);
  backToTop.classList.toggle('visible', scrollY > 600);
});

// ====== MOBILE MENU ======
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuClose = document.getElementById('mobileMenuClose');

hamburgerBtn.addEventListener('click', () => {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

mobileMenuClose.addEventListener('click', closeMobileMenu);

// ====== BACK TO TOP ======
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ====== SCROLL REVEAL (Intersection Observer) ======
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ====== COUNT UP ANIMATION ======
const countElements = document.querySelectorAll('.count-up');
let countStarted = false;

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countStarted) {
        countStarted = true;
        countElements.forEach((el) => {
          const target = parseInt(el.getAttribute('data-target'), 10);
          const duration = 2000;
          const start = performance.now();

          function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target;
          }

          requestAnimationFrame(update);
        });
      }
    });
  },
  { threshold: 0.5 }
);

const statsSection = document.querySelector('.stats');
if (statsSection) countObserver.observe(statsSection);

// ====== SUBSCRIBE FORM ======
const subscribeForm = document.getElementById('subscribeForm');

subscribeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const emailInput = document.getElementById('emailInput');
  const email = emailInput.value;

  // Simple visual feedback
  const btn = subscribeForm.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = '已訂閱 ✓';
  btn.style.background = '#2D5016';
  emailInput.value = '';

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
  }, 3000);
});

// ====== SMOOTH ANCHOR SCROLL ======
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      const offset = 80;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ====== PARALLAX HERO ======
const heroBg = document.querySelector('.hero-bg img');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.15}px)`;
    }
  });
}
