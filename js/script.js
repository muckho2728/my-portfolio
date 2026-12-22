/* ═══════════════════════════════════════════
   Haiha Portfolio — Main Script
   ═══════════════════════════════════════════ */

// ── Utilities ──
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const prefersReducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

// ── Year ──
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ═══════════════════════════════════════════
// MOBILE NAV
// ═══════════════════════════════════════════
const navToggle = $('#navToggle');
const nav = $('#nav');

navToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close nav on link click (mobile)
$$('.nav__link').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

// ═══════════════════════════════════════════
// SMOOTH SCROLL
// ═══════════════════════════════════════════
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ═══════════════════════════════════════════
// ACTIVE NAV HIGHLIGHT
// ═══════════════════════════════════════════
const navLinks = $$('.nav__link[href^="#"]');
const observedSections = navLinks
  .map((link) => $(link.getAttribute('href')))
  .filter(Boolean);

const setActiveNav = (sectionId) => {
  if (!sectionId) return;
  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${sectionId}`);
  });
};

if ('IntersectionObserver' in window && observedSections.length) {
  const io = new IntersectionObserver(
    (entries) => {
      const best = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (best?.target?.id) setActiveNav(best.target.id);
    },
    { root: null, threshold: [0.15, 0.3, 0.5], rootMargin: '-15% 0px -60% 0px' }
  );
  observedSections.forEach((s) => io.observe(s));
}

// Initial active state
if (observedSections.length) {
  const initial = observedSections.find((s) => s.getBoundingClientRect().top >= 0) || observedSections[0];
  if (initial?.id) setActiveNav(initial.id);
}

// ═══════════════════════════════════════════
// DARK MODE
// ═══════════════════════════════════════════
const themeToggle = $('#theme-toggle');
const themeIcon = $('#themeIcon');

const applyTheme = (mode) => {
  const isDark = mode === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  if (themeIcon) {
    themeIcon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
};

const getInitialTheme = () => {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

applyTheme(getInitialTheme());

themeToggle?.addEventListener('click', () => {
  const next = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme(next);
});

// ═══════════════════════════════════════════
// SCROLL PROGRESS + BACK TO TOP + HEADER
// ═══════════════════════════════════════════
const scrollProgressBar = $('#scrollProgressBar');
const backToTop = $('#backToTop');
const header = $('.site-header');

let scrollScheduled = false;
const updateOnScroll = () => {
  scrollScheduled = false;
  const doc = document.documentElement;
  const scrollTop = doc.scrollTop || document.body.scrollTop;
  const scrollHeight = doc.scrollHeight - doc.clientHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

  if (scrollProgressBar) scrollProgressBar.style.width = `${progress}%`;
  if (backToTop) backToTop.classList.toggle('is-visible', scrollTop > 420);
  if (header) header.classList.toggle('is-scrolled', scrollTop > 10);
};

window.addEventListener('scroll', () => {
  if (scrollScheduled) return;
  scrollScheduled = true;
  requestAnimationFrame(updateOnScroll);
}, { passive: true });

updateOnScroll();

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ═══════════════════════════════════════════
// CURSOR GLOW
// ═══════════════════════════════════════════
const cursorGlow = $('#cursorGlow');
if (cursorGlow && !prefersReducedMotion && window.innerWidth > 768) {
  let glowRaf = 0;
  let gx = 0, gy = 0;

  document.addEventListener('mousemove', (e) => {
    gx = e.clientX;
    gy = e.clientY;
    if (glowRaf) return;
    glowRaf = requestAnimationFrame(() => {
      cursorGlow.style.left = `${gx}px`;
      cursorGlow.style.top = `${gy}px`;
      cursorGlow.style.opacity = '1';
      glowRaf = 0;
    });
  });

  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
  });
}

// ═══════════════════════════════════════════
// TYPED.JS
// ═══════════════════════════════════════════
if (window.Typed && !prefersReducedMotion) {
  new Typed('#typed', {
    strings: [
      'QA/QC Engineer 🔍',
      'Full-Stack Developer 💻',
      'Automation Tester 🤖',
      'Người ham học hỏi 📚'
    ],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 2000,
    loop: true,
    showCursor: true,
    cursorChar: '|'
  });
} else {
  const typedEl = $('#typed');
  if (typedEl) typedEl.textContent = 'QA/QC Engineer • Full-Stack Developer';
}

// ═══════════════════════════════════════════
// AOS
// ═══════════════════════════════════════════
if (window.AOS && !prefersReducedMotion) {
  AOS.init({ duration: 800, once: true, offset: 80 });
}

// ═══════════════════════════════════════════
// CARD TILT EFFECT
// ═══════════════════════════════════════════
if (!prefersReducedMotion) {
  const tiltTargets = $$('.project-card, .skill-category, .cert-card, .stat-card');

  tiltTargets.forEach((el) => {
    let raf = 0;
    let mx = 0, my = 0;

    el.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = el.getBoundingClientRect();
        const px = (mx - rect.left) / rect.width;
        const py = (my - rect.top) / rect.height;
        const rotY = (px - 0.5) * 6;
        const rotX = (0.5 - py) * 6;
        el.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px)`;
      });
    });

    el.addEventListener('mouseleave', () => {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      el.style.transform = '';
    });
  });
}

// ═══════════════════════════════════════════
// PROJECT FILTERS + SEARCH
// ═══════════════════════════════════════════
const projectCards = $$('.project-grid .project-card');
const filterButtons = $$('.filter-btn');
const projectSearch = $('#projectSearch');
const projectsCount = $('#projectsCount');

let activeFilter = 'all';
let activeQuery = '';

const normalizeText = (s) => (s || '').toLowerCase();
const getTags = (card) => normalizeText(card.getAttribute('data-tags')).split(/\s+/).filter(Boolean);

const matchesFilter = (card) => {
  if (activeFilter === 'all') return true;
  return getTags(card).includes(activeFilter);
};

const matchesQuery = (card) => {
  if (!activeQuery) return true;
  const title = normalizeText(card.getAttribute('data-title'));
  const desc = normalizeText(card.getAttribute('data-description'));
  const tags = normalizeText(card.getAttribute('data-tags'));
  return title.includes(activeQuery) || desc.includes(activeQuery) || tags.includes(activeQuery);
};

const renderProjects = () => {
  let visible = 0;
  projectCards.forEach((card) => {
    const show = matchesFilter(card) && matchesQuery(card);
    card.classList.toggle('is-hidden', !show);
    if (show) visible++;
  });
  if (projectsCount) projectsCount.textContent = `${visible}/${projectCards.length}`;
};

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.getAttribute('data-filter') || 'all';
    filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    renderProjects();
  });
});

projectSearch?.addEventListener('input', () => {
  activeQuery = normalizeText(projectSearch.value).trim();
  renderProjects();
});

renderProjects();

// ═══════════════════════════════════════════
// PROJECT MODAL
// ═══════════════════════════════════════════
const modal = $('#projectModal');
const modalClose = $('#projectModalClose');
const modalTitle = $('#modalTitle');
const modalDescription = $('#modalDescription');
const modalActions = $('#modalActions');
const modalRole = $('#modalRole');
const modalStack = $('#modalStack');
const modalHighlights = $('#modalHighlights');
const modalHighlightsTitle = $('#modalHighlightsTitle');
let lastFocused = null;

const openProjectModal = (card) => {
  if (!modal) return;
  lastFocused = document.activeElement;

  const title = card.getAttribute('data-title') || card.querySelector('h3')?.textContent || 'Project';
  const description = card.getAttribute('data-description') || '';
  const github = card.getAttribute('data-github');
  const demo = card.getAttribute('data-demo');
  const role = card.getAttribute('data-role') || '';
  const stack = card.getAttribute('data-stack') || '';
  const highlightsRaw = card.getAttribute('data-highlights') || '';
  const highlights = highlightsRaw.split(';').map((s) => s.trim()).filter(Boolean);

  if (modalTitle) modalTitle.textContent = title;
  if (modalDescription) modalDescription.textContent = description;
  if (modalRole) modalRole.textContent = role || '—';
  if (modalStack) modalStack.textContent = stack || '—';

  if (modalHighlights) {
    modalHighlights.innerHTML = '';
    highlights.forEach((h) => {
      const li = document.createElement('li');
      li.textContent = h;
      modalHighlights.appendChild(li);
    });
  }
  if (modalHighlightsTitle) modalHighlightsTitle.style.display = highlights.length ? '' : 'none';
  if (modalHighlights) modalHighlights.style.display = highlights.length ? '' : 'none';

  if (modalActions) {
    modalActions.innerHTML = '';
    if (github) {
      const a = document.createElement('a');
      a.href = github;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = '🔗 GitHub';
      modalActions.appendChild(a);
    }
    if (demo) {
      const a = document.createElement('a');
      a.href = demo;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = '🌐 Live Demo';
      modalActions.appendChild(a);
    }
    const back = document.createElement('a');
    back.href = '#projects';
    back.textContent = '← Back';
    back.className = 'secondary';
    back.addEventListener('click', (e) => {
      e.preventDefault();
      closeProjectModal();
    });
    modalActions.appendChild(back);
  }

  modal.style.display = 'block';
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modalClose?.focus();
};

const closeProjectModal = () => {
  if (!modal) return;
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocused?.focus) lastFocused.focus();
  lastFocused = null;
};

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.project-details-btn');
  if (btn) {
    const card = btn.closest('.project-card');
    if (card) openProjectModal(card);
  }
});

modalClose?.addEventListener('click', closeProjectModal);
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal?.style.display === 'block') closeProjectModal();
});

// ═══════════════════════════════════════════
// CONTACT FORM
// ═══════════════════════════════════════════
const contactForm = $('#contactForm');
const formStatus = $('#formStatus');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = contactForm.elements.name?.value.trim();
  const email = contactForm.elements.email?.value.trim();
  const message = contactForm.elements.message?.value.trim();

  if (!name || !email || !message) {
    if (formStatus) formStatus.textContent = '⚠️ Vui lòng điền đầy đủ thông tin.';
    return;
  }

  if (formStatus) formStatus.textContent = '✅ Cảm ơn bạn! Tin nhắn đã được ghi nhận.';
  contactForm.reset();
});

// ═══════════════════════════════════════════
// HAND TRACKING (MediaPipe Hands)
// ═══════════════════════════════════════════
const handStartBtn = $('#handStart');
const handStopBtn = $('#handStop');
const handStatus = $('#handStatus');
const handGesture = $('#handGesture');
const handVideo = $('#handVideo');
const handCanvas = $('#handCanvas');
const heartScreen = $('#heartScreen');

let mpHands = null;
let mpCamera = null;
let lastUiActionGesture = '';
let lastUiActionAt = 0;
let heartWasActive = false;
let heartToastTimer = 0;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

const setGesture = (name) => {
  if (name) document.body.setAttribute('data-gesture', name);
  else document.body.removeAttribute('data-gesture');
  if (handGesture) handGesture.textContent = name ? `Gesture: ${name}` : '';
};

const setHandMotionVars = (x, y, rotDeg) => {
  document.body.style.setProperty('--hand-x', String(x));
  document.body.style.setProperty('--hand-y', String(y));
  document.body.style.setProperty('--hand-rot', rotDeg);
};

const hideHeartScreen = () => {
  if (!heartScreen) return;
  heartScreen.classList.remove('is-visible');
  heartScreen.setAttribute('hidden', '');
};

const showHeartScreen = () => {
  if (!heartScreen) return;
  if (heartToastTimer) clearTimeout(heartToastTimer);
  heartScreen.removeAttribute('hidden');
  requestAnimationFrame(() => heartScreen.classList.add('is-visible'));
  setGesture('Heart');
  heartToastTimer = setTimeout(() => {
    hideHeartScreen();
    if (document.body.getAttribute('data-gesture') === 'Heart') setGesture('');
    heartToastTimer = 0;
  }, 2200);
};

const fingerExtended = (lm, tip, pip) => lm?.[tip]?.y < lm?.[pip]?.y;
const thumbExtended = (lm, label) => {
  const tip = lm?.[4], ip = lm?.[3];
  if (!tip || !ip) return false;
  return label === 'Left' ? tip.x > ip.x : tip.x < ip.x;
};

const detectGesture = (lm, label) => {
  if (!lm || lm.length < 21) return '';
  const thumb = thumbExtended(lm, label);
  const index = fingerExtended(lm, 8, 6);
  const middle = fingerExtended(lm, 12, 10);
  const ring = fingerExtended(lm, 16, 14);
  const pinky = fingerExtended(lm, 20, 18);

  if (thumb && index && middle && ring && pinky) return 'Open Palm';
  if (!thumb && !index && !middle && !ring && !pinky) return 'Fist';
  if (index && !middle && !ring && !pinky) return 'Point';
  if (thumb && !index && !middle && !ring && !pinky) return 'Thumbs Up';
  return '';
};

const dist2D = (a, b) => Math.hypot((a?.x ?? 0) - (b?.x ?? 0), (a?.y ?? 0) - (b?.y ?? 0));

const isHeartPose = (lm1, lm2) => {
  if (!lm1 || !lm2) return false;
  const indexClose = dist2D(lm1[8], lm2[8]) < 0.085;
  const thumbClose = dist2D(lm1[4], lm2[4]) < 0.11;
  const thumbsBelow = ((lm1[4].y + lm2[4].y) / 2) > ((lm1[8].y + lm2[8].y) / 2);
  return indexClose && thumbClose && thumbsBelow;
};

const runUiAction = (gestureName) => {
  const now = Date.now();
  if (!gestureName) return;
  if (gestureName === lastUiActionGesture && now - lastUiActionAt < 1200) return;

  const mark = () => { lastUiActionGesture = gestureName; lastUiActionAt = now; };

  if (gestureName === 'Open Palm') {
    const next = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
    mark();
  } else if (gestureName === 'Thumbs Up') {
    $('#projects')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    mark();
  } else if (gestureName === 'Point') {
    const card = $('.project-card--featured') || $('.project-card');
    if (card) openProjectModal(card);
    mark();
  } else if (gestureName === 'Fist') {
    if (modal?.style.display === 'block') closeProjectModal();
    else $('#hand')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    mark();
  }
};

const resetHandUI = () => {
  setGesture('');
  setHandMotionVars(0, 0, '0deg');
  hideHeartScreen();
  if (handStatus) handStatus.textContent = 'Idle';
};

const stopHandTracking = () => {
  try { mpCamera?.stop?.(); } catch {}
  mpCamera = null;
  if (handVideo?.srcObject) {
    try { handVideo.srcObject.getTracks().forEach((t) => t.stop()); } catch {}
    handVideo.srcObject = null;
  }
  const ctx = handCanvas?.getContext?.('2d');
  if (ctx && handCanvas) ctx.clearRect(0, 0, handCanvas.width, handCanvas.height);
  if (handStartBtn) handStartBtn.disabled = false;
  if (handStopBtn) handStopBtn.disabled = true;
  resetHandUI();
};

const startHandTracking = () => {
  if (!handVideo || !handCanvas) {
    if (handStatus) handStatus.textContent = 'Hand section not found';
    return;
  }
  if (!(window.Hands && window.Camera && window.drawConnectors && window.drawLandmarks)) {
    if (handStatus) handStatus.textContent = 'MediaPipe not loaded';
    return;
  }
  if (handStartBtn) handStartBtn.disabled = true;
  if (handStopBtn) handStopBtn.disabled = false;
  if (handStatus) handStatus.textContent = 'Starting camera...';

  mpHands = mpHands || new Hands({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
  });

  mpHands.setOptions({
    selfieMode: true,
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.6,
    minTrackingConfidence: 0.5
  });

  mpHands.onResults((results) => {
    const ctx = handCanvas.getContext('2d');
    const w = handVideo.videoWidth || 1280;
    const h = handVideo.videoHeight || 720;
    if (handCanvas.width !== w) handCanvas.width = w;
    if (handCanvas.height !== h) handCanvas.height = h;

    ctx.save();
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w, 0);
    ctx.scale(-1, 1);

    const hands = results.multiHandLandmarks || [];
    if (hands.length) {
      if (handStatus) handStatus.textContent = 'Tracking';
      const isHeart = hands.length >= 2 && isHeartPose(hands[0], hands[1]);
      if (isHeart) {
        if (!heartWasActive) showHeartScreen();
        heartWasActive = true;
      } else {
        heartWasActive = false;
        const lm = hands[0];
        const label = results.multiHandedness?.[0]?.label || '';
        const gesture = detectGesture(lm, label);
        setGesture(gesture);
        runUiAction(gesture);
        const wrist = lm[0];
        const xVar = clamp((0.5 - wrist.x) * 2, -1, 1);
        const yVar = clamp((wrist.y - 0.5) * 2, -1, 1);
        setHandMotionVars(xVar.toFixed(3), yVar.toFixed(3), `${(xVar * 12).toFixed(2)}deg`);
      }
      hands.forEach((lm) => {
        drawConnectors(ctx, lm, HAND_CONNECTIONS, { color: '#6366f1', lineWidth: 3 });
        drawLandmarks(ctx, lm, { color: '#a855f7', lineWidth: 2, radius: 3 });
      });
    } else {
      if (handStatus) handStatus.textContent = 'No hand';
      setGesture('');
      setHandMotionVars(0, 0, '0deg');
      heartWasActive = false;
      hideHeartScreen();
    }
    ctx.restore();
  });

  mpCamera = new Camera(handVideo, {
    onFrame: async () => { await mpHands.send({ image: handVideo }); },
    width: 1280,
    height: 720
  });

  mpCamera.start().then(() => {
    if (handStatus) handStatus.textContent = 'Camera on';
  }).catch((err) => {
    if (handStatus) handStatus.textContent = 'Camera denied / error';
    stopHandTracking();
    console.error(err);
  });
};

handStartBtn?.addEventListener('click', startHandTracking);
handStopBtn?.addEventListener('click', stopHandTracking);
window.addEventListener('pagehide', stopHandTracking);
