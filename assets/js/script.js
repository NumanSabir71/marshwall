const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', window.scrollY > 30); }, { passive: true });
const navLinks = document.getElementById('navLinks');
const closeBtn = document.getElementById('closeMenu');
const menuToggle = document.getElementById('menuToggle');
const mobileQuery = window.matchMedia('(max-width: 991px)');

function syncMobileMenuState(isOpen) {
  if (!mobileQuery.matches) return;
  document.body.style.overflow = isOpen ? 'hidden' : '';
  if (menuToggle) menuToggle.setAttribute('aria-expanded', String(isOpen));
}

function openMenu() {
  if (!navLinks) return;
  navLinks.classList.add('show');
  syncMobileMenuState(true);
}

function closeMenu() {
  if (!navLinks) return;
  navLinks.classList.remove('show');
  syncMobileMenuState(false);
}

if (menuToggle) {
  menuToggle.addEventListener('click', (e) => {
    if (!mobileQuery.matches || !navLinks) return;
    e.preventDefault();
    const isOpen = navLinks.classList.contains('show');
    if (isOpen) closeMenu();
    else openMenu();
  });
}

if (closeBtn) {
  closeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    closeMenu();
  });
}

window.addEventListener('resize', () => {
  if (!mobileQuery.matches) {
    document.body.style.overflow = '';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  }
}, { passive: true });

document.querySelectorAll('#navLinks .nav-link').forEach(l => {
  l.addEventListener('click', () => {
    if (!navLinks) return;
    if (navLinks.classList.contains('show') && mobileQuery.matches) closeMenu();
  });
});
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.18 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
document.querySelectorAll('.reveal-group').forEach(el => revealObserver.observe(el));
const cObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, tgt = +el.dataset.target;
    const sfx = tgt >= 100 ? '+' : tgt === 98 ? '%' : '+';
    let c = 0; const steps = 55, inc = tgt / steps;
    const t = setInterval(() => { c += inc; if (c >= tgt) { c = tgt; clearInterval(t); } el.textContent = Math.floor(c).toLocaleString() + sfx; }, 1600 / steps);
    cObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.nc-n[data-target]').forEach(c => cObs.observe(c));

/* ── FAB toggle ── */
const fabWrap = document.getElementById('fabWrap');
const fabBtn  = document.getElementById('fabBtn');
fabBtn.addEventListener('click', e => {
  e.stopPropagation();
  const open = fabWrap.classList.toggle('is-open');
  fabBtn.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.fab-pill').forEach(p => {
  p.addEventListener('click', () => { fabWrap.classList.remove('is-open'); fabBtn.setAttribute('aria-expanded','false'); });
});
document.addEventListener('click', e => {
  if (!fabWrap.contains(e.target)) { fabWrap.classList.remove('is-open'); fabBtn.setAttribute('aria-expanded','false'); }
});

/* ── Back to top ── */
const bttBtn = document.getElementById('bttBtn');
window.addEventListener('scroll', () => { bttBtn.classList.toggle('btt-visible', window.scrollY > 400); }, { passive: true });
bttBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── Preloader ── */
function hidePreloader() { document.getElementById('preloader').classList.add('hidden'); }
window.addEventListener('load', function() { setTimeout(hidePreloader, 3200); });

/* ── Gallery carousel (mobile only) ── */
(function() {
  var track = document.getElementById('gcTrack');
  if (!track) return;
  var total = track.querySelectorAll('.gc-slide').length;
  var current = 0;
  var startX = 0;
  var timer;

  function goTo(idx) {
    if (idx < 0) idx = total - 1;
    if (idx >= total) idx = 0;
    current = idx;
    track.style.transform = 'translateX(-' + (idx * 100) + '%)';
  }

  function startAutoplay() { timer = setInterval(function() { goTo(current + 1); }, 3500); }
  function stopAutoplay()  { clearInterval(timer); }

  document.getElementById('gcPrev').addEventListener('click', function() { stopAutoplay(); goTo(current - 1); startAutoplay(); });
  document.getElementById('gcNext').addEventListener('click', function() { stopAutoplay(); goTo(current + 1); startAutoplay(); });

  track.addEventListener('touchstart', function(e) { startX = e.touches[0].clientX; stopAutoplay(); }, { passive: true });
  track.addEventListener('touchend', function(e) {
    var diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    startAutoplay();
  }, { passive: true });

  startAutoplay();
})();

/* ── Testimonial carousel (mobile only) ── */
(function() {
  var track = document.getElementById('tcTrack');
  if (!track) return;
  var total = track.querySelectorAll('.tc-slide').length;
  var current = 0;
  var startX = 0;
  var timer;

  function goTo(idx) {
    if (idx < 0) idx = total - 1;
    if (idx >= total) idx = 0;
    current = idx;
    track.style.transform = 'translateX(-' + (idx * 100) + '%)';
  }

  function startAutoplay() { timer = setInterval(function() { goTo(current + 1); }, 5000); }
  function stopAutoplay()  { clearInterval(timer); }

  document.getElementById('tcPrev').addEventListener('click', function() { stopAutoplay(); goTo(current - 1); startAutoplay(); });
  document.getElementById('tcNext').addEventListener('click', function() { stopAutoplay(); goTo(current + 1); startAutoplay(); });

  track.addEventListener('touchstart', function(e) { startX = e.touches[0].clientX; stopAutoplay(); }, { passive: true });
  track.addEventListener('touchend', function(e) {
    var diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    startAutoplay();
  }, { passive: true });

  startAutoplay();
})();

/* ── Trust strip carousel (mobile only) ── */
(function() {
  var track = document.getElementById('tsTrack');
  if (!track) return;
  var current = 0;
  var total   = 3;
  var startX  = 0;
  var timer;

  function goTo(idx) {
    if (idx < 0) idx = total - 1;
    if (idx >= total) idx = 0;
    current = idx;
    track.style.transform = 'translateX(-' + (idx * 100) + '%)';
  }

  function startAutoplay() { timer = setInterval(function() { goTo(current + 1); }, 5000); }
  function stopAutoplay()  { clearInterval(timer); }

  document.getElementById('tsPrev').addEventListener('click', function() { stopAutoplay(); goTo(current - 1); startAutoplay(); });
  document.getElementById('tsNext').addEventListener('click', function() { stopAutoplay(); goTo(current + 1); startAutoplay(); });

  track.addEventListener('touchstart', function(e) { startX = e.touches[0].clientX; stopAutoplay(); }, { passive: true });
  track.addEventListener('touchend', function(e) {
    var diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    startAutoplay();
  }, { passive: true });

  startAutoplay();
})();