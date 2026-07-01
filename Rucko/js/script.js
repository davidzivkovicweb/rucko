// Burger menu
const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');
if (burgerBtn && mainNav) {
  burgerBtn.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    burgerBtn.classList.toggle('active', open);
    burgerBtn.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', (e) => {
    if (!burgerBtn.contains(e.target) && !mainNav.contains(e.target)) {
      mainNav.classList.remove('open');
      burgerBtn.classList.remove('active');
    }
  });
}

// Reviews slider
(function () {
  const track = document.getElementById('reviewsTrack');
  const prevBtn = document.getElementById('reviewPrev');
  const nextBtn = document.getElementById('reviewNext');
  const dotsWrap = document.getElementById('reviewDots');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.review-card'));
  let current = 0;

  function getVisible() {
    const w = track.offsetWidth;
    if (w < 520) return 1;
    if (w < 820) return 2;
    return 3;
  }

  function totalPages() { return Math.ceil(cards.length / getVisible()); }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    for (let i = 0; i < totalPages(); i++) {
      const d = document.createElement('button');
      d.className = 'dot' + (i === current ? ' active' : '');
      d.setAttribute('aria-label', 'Stranica ' + (i + 1));
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    }
  }

  function goTo(idx) {
    const total = totalPages();
    current = Math.max(0, Math.min(idx, total - 1));
    const vis = getVisible();
    const cw = track.offsetWidth / vis;
    track.scrollTo({ left: current * vis * cw, behavior: 'smooth' });
    buildDots();
  }

  prevBtn && prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn && nextBtn.addEventListener('click', () => goTo(current + 1));
  window.addEventListener('resize', () => { current = 0; buildDots(); });
  buildDots();
})();

// Menu tabs (menu.html)
(function () {
  const tabs = document.querySelectorAll('.tab');
  const sections = document.querySelectorAll('.menu-section');
  if (!tabs.length || !sections.length) return;

  function showCat(cat) {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.cat === cat));
    sections.forEach(s => {
      s.style.display = (cat === 'all' || s.dataset.section === cat) ? '' : 'none';
    });
  }

  tabs.forEach(tab => tab.addEventListener('click', () => showCat(tab.dataset.cat)));

  // Read URL param
  const param = new URLSearchParams(window.location.search).get('cat');
  showCat(param || 'pice');
})();
