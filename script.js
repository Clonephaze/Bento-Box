/* ========================================
   THEME SWITCHER
   ======================================== */
const themeSwitcher = document.querySelector('.theme-switcher');
const swatches = document.querySelectorAll('.theme-swatch');

function getInitialTheme() {
  const saved = localStorage.getItem('bentoTheme');
  if (saved) return saved;
  return 'light';
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('bentoTheme', theme);

  swatches.forEach(s => {
    const isActive = s.dataset.theme === theme;
    s.classList.toggle('active', isActive);
    s.setAttribute('aria-checked', String(isActive));
  });
}

// Initialise saved / system theme
setTheme(getInitialTheme());

// Click
swatches.forEach(swatch => {
  swatch.addEventListener('click', () => setTheme(swatch.dataset.theme));
});

// Keyboard arrow navigation within radiogroup
themeSwitcher.addEventListener('keydown', (e) => {
  const arr = [...swatches];
  const cur = arr.findIndex(s => s.classList.contains('active'));
  let next;

  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    e.preventDefault();
    next = (cur + 1) % arr.length;
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault();
    next = (cur - 1 + arr.length) % arr.length;
  }

  if (next !== undefined) {
    setTheme(arr[next].dataset.theme);
    arr[next].focus();
  }
});

/* ========================================
   ENTRANCE ANIMATIONS
   ======================================== */
const cards = document.querySelectorAll('.card');

const entranceObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const i = parseInt(getComputedStyle(card).getPropertyValue('--i')) || 0;
      setTimeout(() => card.classList.add('card--visible'), i * 100);
      entranceObserver.unobserve(card);
    });
  },
  { threshold: 0.1, rootMargin: '50px' }
);

cards.forEach(card => entranceObserver.observe(card));

/* ========================================
   COUNT-UP ANIMATION (>56%)
   ======================================== */
function animateCountUp(el) {
  const target = parseInt(el.dataset.target, 10);
  if (isNaN(target)) return;

  const duration = 1400;
  const start = performance.now();
  const stat = el.closest('.card__stat');
  if (stat) stat.classList.add('card__stat--animating');

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      if (stat) stat.classList.remove('card__stat--animating');
    }
  }

  requestAnimationFrame(tick);
}

const countUpEl = document.querySelector('.count-up');
if (countUpEl) {
  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const card = entry.target.closest('.card');
        const i = card ? parseInt(getComputedStyle(card).getPropertyValue('--i')) || 0 : 0;
        setTimeout(() => animateCountUp(entry.target), i * 100 + 350);
        countObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );
  countObserver.observe(countUpEl);
}
