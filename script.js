/* ═══════════════════════════════════════════════
   JGA PORTFOLIO — PREMIUM LOGIC & ANIMATION 2025
   ═══════════════════════════════════════════════ */

/* ══ Lucide Icons ══ */
lucide.createIcons();

/* ══ Inject SVG Gradient Defs for Skill Rings ══ */
(function injectSvgDefs() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  svg.innerHTML = `
    <defs>
      <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#8250ff"/>
        <stop offset="100%" stop-color="#00f5d4"/>
      </linearGradient>
    </defs>`;
  document.body.prepend(svg);
})();

/* ══ Cosmic Dust Particle Click Burst ══ */
document.addEventListener('click', e => {
  const colors = ['#00f5d4', '#8250ff', '#ff4eb8', '#b094ff', '#ffd449'];
  for (let i = 0; i < 10; i++) {
    const sp = document.createElement('span');
    sp.className = 'sparkle';
    const color = colors[Math.floor(Math.random() * colors.length)];
    sp.style.cssText = `background:${color};box-shadow:0 0 8px ${color};left:${e.clientX}px;top:${e.clientY}px;width:${Math.random()*4+3}px;height:${Math.random()*4+3}px`;
    document.body.appendChild(sp);
    const angle = Math.random() * Math.PI * 2;
    const dist  = Math.random() * 65 + 20;
    const tx    = Math.cos(angle) * dist;
    const ty    = Math.sin(angle) * dist;
    requestAnimationFrame(() => {
      sp.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0)`;
      sp.style.opacity   = '0';
    });
    setTimeout(() => sp.remove(), 900);
  }
});

/* ══ Custom Cursor ══ */
const cur  = document.getElementById('cur');
const ring = document.getElementById('curRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
  cur.classList.remove('hidden');
  ring.classList.remove('hidden');
});
document.addEventListener('mouseleave', () => {
  cur.classList.add('hidden');
  ring.classList.add('hidden');
});
(function animLoop() {
  rx += (mx - rx) * 0.14;
  ry += (my - ry) * 0.14;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animLoop);
})();

document.querySelectorAll('a, button, .pj, .skc, .ct-row, .edu-card, .stab').forEach(el => {
  el.addEventListener('mouseenter', () => { cur.classList.add('big'); ring.classList.add('big'); });
  el.addEventListener('mouseleave', () => { cur.classList.remove('big'); ring.classList.remove('big'); });
});

/* ══ Cursor Trail ══ */
const TRAIL = 12;
const trailDots = [];
const trailX = new Array(TRAIL).fill(0);
const trailY = new Array(TRAIL).fill(0);
const container = document.getElementById('trailContainer');

for (let i = 0; i < TRAIL; i++) {
  const d = document.createElement('div');
  const alpha = (1 - i / TRAIL) * 0.45;
  const size  = Math.max(2, 8 - i * 0.5);
  d.className = 'trail-dot';
  d.style.cssText = `width:${size}px;height:${size}px;background:rgba(130,80,255,${alpha});`;
  container.appendChild(d);
  trailDots.push(d);
}

let trailVisible = false;
document.addEventListener('mousemove', () => { trailVisible = true; });

(function trailLoop() {
  trailX[0] = mx;
  trailY[0] = my;
  for (let i = TRAIL - 1; i > 0; i--) {
    trailX[i] += (trailX[i-1] - trailX[i]) * 0.35;
    trailY[i] += (trailY[i-1] - trailY[i]) * 0.35;
    trailDots[i].style.left    = trailX[i] + 'px';
    trailDots[i].style.top     = trailY[i] + 'px';
    trailDots[i].style.opacity = trailVisible ? String((1 - i / TRAIL) * 0.5) : '0';
  }
  requestAnimationFrame(trailLoop);
})();

/* ══ Text Scramble on Hero Name ══ */
function scrambleText(el) {
  const chars   = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#@$%&!?';
  const target  = el.dataset.text || el.textContent;
  const total   = 22;
  let frame     = 0;

  const interval = setInterval(() => {
    el.textContent = target.split('').map((char, i) => {
      if (char === ' ') return ' ';
      const revealed = i < Math.floor((frame / total) * target.length);
      return revealed ? char : chars[Math.floor(Math.random() * chars.length)];
    }).join('');
    frame++;
    if (frame > total) clearInterval(interval);
  }, 55);
}

window.addEventListener('load', () => {
  document.querySelectorAll('.scramble').forEach(el => {
    setTimeout(() => scrambleText(el), 400);
  });
});

/* ══ Count-Up Animation for Hero Stats ══ */
function countUp(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const start    = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.count-up').forEach(el => countUp(el));
      statsObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ══ Navigation Scroll Blur ══ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scroll', window.scrollY > 40);
}, { passive: true });

/* ══ Mobile Burger ══ */
const burger = document.getElementById('nburger');
const menu   = document.getElementById('nmenu');
burger.addEventListener('click', () => {
  menu.classList.toggle('open');
  const [s1, s2, s3] = burger.querySelectorAll('span');
  const open = menu.classList.contains('open');
  s1.style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
  s2.style.opacity   = open ? '0' : '1';
  s3.style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

/* ══ Active Nav Links ══ */
const sections = [...document.querySelectorAll('section[id]')];
const navLinks = [...document.querySelectorAll('.nmenu a')];
new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const al = document.querySelector(`.nmenu a[href="#${e.target.id}"]`);
      if (al) al.classList.add('active');
    }
  });
}, { threshold: 0.35 }).observe;
sections.forEach(s => {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const al = document.querySelector(`.nmenu a[href="#${s.id}"]`);
      if (al) al.classList.add('active');
    }
  }, { threshold: 0.35 }).observe(s);
});

/* ══ Typewriter ══ */
const roles = ['Full-Stack Developer','CS Student @ BINUS','Flutter Enthusiast','Creative Problem Solver','Code Craftsman'];
let ri = 0, ci = 0, del = false;
const tw = document.getElementById('tw');
function type() {
  const word = roles[ri];
  tw.textContent = del ? word.slice(0, --ci) : word.slice(0, ++ci);
  if (!del && ci === word.length) { del = true; setTimeout(type, 2000); return; }
  if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; }
  setTimeout(type, del ? 38 : 80);
}
if (tw) type();

/* ══ Stars Canvas ══ */
const canvas = document.getElementById('starsCanvas');
if (canvas) {
  const ctx   = canvas.getContext('2d');
  let stars   = [];

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    stars = [];
    const n = Math.floor((canvas.width * canvas.height) / 6500);
    for (let i = 0; i < n; i++) {
      stars.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, r: Math.random()*1.8+.3, op: Math.random(), spd: Math.random()*.007+.002, dir: Math.random()>.5?1:-1 });
    }
  }
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const px = (mx - window.innerWidth/2) * .018;
    const py = (my - window.innerHeight/2) * .018;
    stars.forEach(s => {
      s.op += s.spd * s.dir;
      if (s.op >= 1 || s.op <= 0) s.dir *= -1;
      ctx.beginPath();
      ctx.arc(s.x + px, s.y + py, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(240,240,255,${s.op*.7})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  new ResizeObserver(resize).observe(canvas);
  resize();
  draw();
}

/* ══ Nebula Mouse Parallax ══ */
document.addEventListener('mousemove', e => {
  const dx = e.clientX/window.innerWidth - 0.5;
  const dy = e.clientY/window.innerHeight - 0.5;
  document.querySelectorAll('.nebula').forEach((n, i) => {
    const f = (i + 1) * 22;
    n.style.transform = `translate(${dx*f}px,${dy*f}px)`;
  });
});

/* ══ Scroll Events (progress bar + parallax + back-to-top) ══ */
const btnTop   = document.getElementById('btnTop');
const progBar  = document.getElementById('scrollProgress');
let scrollTick = false;

window.addEventListener('scroll', () => {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(() => {
    const sy  = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progBar) progBar.style.width = (max > 0 ? sy / max * 100 : 0) + '%';
    if (btnTop)  btnTop.classList.toggle('show', sy > 500);

    document.querySelectorAll('.about-orb, .proj-orb, .contact-orb').forEach(orb => {
      const rect     = orb.parentElement.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      orb.style.transform = `translateY(${(progress - .5) * 80}px)`;
    });
    scrollTick = false;
  });
}, { passive: true });

btnTop && btnTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ══ Scroll Reveal ══ */
new IntersectionObserver((entries, obs) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), i * 70);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.07 }).observe;

document.querySelectorAll('.rv,.rv2').forEach(el => {
  new IntersectionObserver(([e], obs) => {
    if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
  }, { threshold: 0.07 }).observe(el);
});

/* ══ Skill Ring Animation ══ */
const CIRCUM = 2 * Math.PI * 26; // 163.36

function animateRings(section) {
  section.querySelectorAll('.skc').forEach(card => {
    const pct    = parseInt(card.dataset.pct, 10) || 0;
    const offset = CIRCUM - (pct / 100) * CIRCUM;
    card.style.setProperty('--dash-offset', offset);
    card.classList.add('animated');
  });
}

new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) animateRings(e.target);
  });
}, { threshold: 0.1 }).observe(document.getElementById('skills') || document.body);

document.querySelectorAll('.stab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.stab').forEach(b => b.classList.remove('on'));
    document.querySelectorAll('.sk-panel').forEach(p => p.classList.remove('on'));
    btn.classList.add('on');
    const panel = document.getElementById('sk-' + btn.dataset.t);
    if (panel) { panel.classList.add('on'); animateRings(panel); }
  });
});

/* ══ Education Accordion (one at a time) ══ */
document.querySelectorAll('.edu-card').forEach(card => {
  card.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const wasExpanded = card.classList.contains('expanded');
    document.querySelectorAll('.edu-card').forEach(c => {
      c.classList.remove('expanded');
      const t = c.querySelector('.tgl-text');
      if (t) t.textContent = 'View academic details & achievements';
    });
    if (!wasExpanded) {
      card.classList.add('expanded');
      const t = card.querySelector('.tgl-text');
      if (t) t.textContent = 'Collapse details';
      lucide.createIcons();
      setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 380);
    }
  });
});

/* ══ 3D Tilt & Spotlight Border ══ */
document.querySelectorAll('.pj, .edu-card').forEach(el => {
  el.addEventListener('mousemove', e => {
    const rect  = el.getBoundingClientRect();
    const x     = e.clientX - rect.left;
    const y     = e.clientY - rect.top;
    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);
    const glow = el.querySelector('.card-glow');
    if (glow) { glow.style.left = `${x}px`; glow.style.top = `${y}px`; }
    const ax = -(y - rect.height/2) / (rect.height/14);
    const ay =  (x - rect.width/2)  / (rect.width/14);
    el.style.transform = `perspective(1000px) rotateX(${ax}deg) rotateY(${ay}deg) translateY(-4px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
  });
});

/* ══ Logo Fallbacks ══ */
function tryLogos(id, urls) {
  const box = document.getElementById(id); if (!box) return;
  const img = box.querySelector('img');    if (!img) return;
  let i = 0;
  img.src = urls[i];
  img.onerror = function() {
    i++;
    if (i < urls.length) { this.src = urls[i]; }
    else {
      this.style.display = 'none';
      const fb = box.querySelector('.logo-fb');
      if (fb) fb.style.display = 'flex';
    }
  };
}

window.addEventListener('load', () => {
  tryLogos('logo-binus', ['./image.png','image.png','https://logo.clearbit.com/binus.ac.id']);
  tryLogos('logo-smk',   ['./note_0521_222825735.png','note_0521_222825735.png','https://smkn2mgl.sch.id/assets/img/logo.png']);
});

/* ══ Contact Form ══ */
const ctForm    = document.getElementById('ctForm');
const formOk    = document.getElementById('formOk');
const submitBtn = document.getElementById('submitBtn');
if (ctForm) {
  ctForm.addEventListener('submit', e => {
    e.preventDefault();
    submitBtn.disabled = true;
    const txt = submitBtn.querySelector('span');
    const orig = txt.textContent;
    txt.textContent = 'Sending…';
    setTimeout(() => {
      ctForm.reset();
      formOk.style.display = 'flex';
      txt.textContent = orig;
      submitBtn.disabled = false;
      setTimeout(() => formOk.style.display = 'none', 5000);
    }, 1500);
  });
}
