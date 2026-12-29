/* =========================================================
   Neha weds Rahul — Exact Video Animations & Interactions
   ========================================================= */

const WEDDING_CONFIG = {
  bride: 'Neha',
  groom: 'Rahul',
  // Target: Saturday, 20 February 2027, 7:00 PM IST
  targetDateISO: '2027-02-20T19:00:00+05:30',
  // Update with your own WhatsApp number (country code + number, digits only)
  whatsappNumber: '919876543210',
};

document.addEventListener('DOMContentLoaded', () => {
  buildFloralWreaths();
  initScrollReveals();
  initHeroScrollReveal();
  initBloomsParrotReveal();
  initTimelineStringDraw();
  initPolaroidLightbox();
  initRSVPForm();
  initCountdown();
  initPetalsCanvas();
  initFireworksCanvas();
  initBaraatParallax();
});

/* ---------------------------------------------------------
   1. Lush Circular Floral Wreaths (REAL Watercolor Rose Sprays!)
   --------------------------------------------------------- */
function buildFloralWreaths() {
  const containers = document.querySelectorAll('.floral-wreath');
  containers.forEach((box, idx) => {
    // Delicate antique gold inner hairline ring
    const ring = document.createElement('span');
    ring.className = 'wreath-gold-ring';
    box.appendChild(ring);

    // Arrange 8 real hand-painted watercolor floral sprays tightly hugging the portrait circle!
    // Center of circular portrait is (50%, 50%) — place each spray at radius ~36% from center
    const count = 8;
    for (let i = 0; i < count; i++) {
      const img = document.createElement('img');
      img.src = 'assets/floral-spray.png';
      img.alt = '';
      img.className = 'wreath-spray';
      const angleDeg = i * (360 / count) + idx * 12;
      const rad = (angleDeg * Math.PI) / 180;
      const rPct = 36;
      const cx = 50 + Math.cos(rad) * rPct;
      const cy = 50 + Math.sin(rad) * rPct;
      const tangentDeg = angleDeg + 90;
      const flip = i % 2 === 0 ? 1 : -1;
      img.style.left = `${cx}%`;
      img.style.top = `${cy}%`;
      img.style.transform = `translate(-50%, -50%) rotate(${tangentDeg}deg) scaleX(${flip})`;
      box.appendChild(img);
    }
  });
}

/* ---------------------------------------------------------
   3. Intersection Observer Reveals
   --------------------------------------------------------- */
function initScrollReveals() {
  const els = document.querySelectorAll('.reveal-up, .reveal-row, .reveal-polaroid');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.classList.contains('reveal-polaroid')) {
          const angle = el.dataset.angle || '0';
          el.style.setProperty('--angle', `${angle}deg`);
        }
        el.classList.add('in-view');
        io.unobserve(el);
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 80px 0px' }
  );
  els.forEach((el) => io.observe(el));

  // Sequential reveal inside invitation card
  const seqEls = document.querySelectorAll('.reveal-seq');
  const seqIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          seqEls.forEach((node, idx) => {
            setTimeout(() => node.classList.add('in-view'), idx * 120);
          });
          seqIo.disconnect();
        }
      });
    },
    { threshold: 0.12 }
  );
  const inviteSection = document.getElementById('invitation');
  if (inviteSection) seqIo.observe(inviteSection);
}

/* ---------------------------------------------------------
   4. Hero Carved Arch & Palace Scroll-Scrubbed Reveal
   --------------------------------------------------------- */
function initHeroScrollReveal() {
  const hero = document.getElementById('hero');
  const leftArch = document.getElementById('hero-arch-left');
  const rightArch = document.getElementById('hero-arch-right');
  const palace = document.getElementById('hero-palace');
  const copy = document.getElementById('hero-copy');
  const scrollBtn = document.getElementById('scroll-enter-btn');

  if (!hero || !leftArch || !rightArch || !palace) return;

  scrollBtn?.addEventListener('click', () => {
    const targetY = hero.offsetHeight * 0.52;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  });

  // Gentle initial settle so even at scroll=0 the arches tease magically
  let tick = false;
  const update = () => {
    const rect = hero.getBoundingClientRect();
    const totalScroll = Math.max(1, hero.offsetHeight - window.innerHeight);
    const raw = Math.min(1, Math.max(0, -rect.top / totalScroll));
    // Ease out cubic
    const p = 1 - Math.pow(1 - raw, 2.2);

    // Arches rise smoothly from lower corners (40vh) up into the full-height frame (-4vh flush top)
    const archY = (1 - p) * 44 - 4;
    const archX = (1 - p) * 12;
    const archScale = 0.96 + p * 0.05;
    leftArch.style.transform = `translate3d(-${archX}%, ${archY}vh, 0) scale(${archScale})`;
    rightArch.style.transform = `translate3d(${archX}%, ${archY}vh, 0) scale(${archScale})`;

    // Palace vista rises gently from behind clouds
    const palaceY = (1 - p) * 14;
    const palaceOpacity = 0.48 + p * 0.52;
    palace.style.transform = `translateY(${palaceY}%) scale(${1.04 - p * 0.04})`;
    palace.style.opacity = palaceOpacity.toFixed(3);

    // Title stays comfortably in the open sky above the central palace dome
    if (copy) {
      copy.style.transform = `translateY(${-18 - p * 5}%) scale(${1 - p * 0.06})`;
    }

    // Parallax elements in Journey section (gentle so text never collides)
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || '0');
      const r = el.getBoundingClientRect();
      const clamped = Math.max(-220, Math.min(220, window.innerHeight * 0.5 - (r.top + r.height * 0.5)));
      const offset = clamped * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });

    tick = false;
  };

  window.addEventListener('scroll', () => {
    if (!tick) {
      requestAnimationFrame(update);
      tick = true;
    }
  }, { passive: true });
  update();
}

/* ---------------------------------------------------------
   5. Mango Canopy & Two Green Parrots Fade-In
   --------------------------------------------------------- */
function initBloomsParrotReveal() {
  const section = document.getElementById('blooms');
  const left = document.getElementById('parrot-left');
  const right = document.getElementById('parrot-right');
  const heading = document.getElementById('blooms-heading');
  if (!section || !left || !right) return;

  const update = () => {
    const rect = section.getBoundingClientRect();
    const total = Math.max(1, section.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / total));

    // Parrots fade from translucent mist (0.14) to crisp vivid emerald (1.0)
    const parrotAlpha = Math.min(1, 0.14 + p * 1.15);
    const settle = (1 - Math.min(1, p * 1.3));
    left.style.opacity = parrotAlpha.toFixed(3);
    left.style.transform = `translate3d(${-14 * settle}px, ${10 * settle}px, 0) scale(${0.95 + (1 - settle) * 0.05})`;

    right.style.opacity = parrotAlpha.toFixed(3);
    right.style.transform = `translate3d(${14 * settle}px, ${10 * settle}px, 0) scaleX(-1) scale(${0.95 + (1 - settle) * 0.05})`;

    if (heading) {
      heading.style.transform = `translateY(${p * -24}px)`;
      heading.style.opacity = (1 - Math.max(0, p - 0.65) * 1.5).toFixed(3);
    }
  };

  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  update();
}

/* ---------------------------------------------------------
   6. Central Winding Red-and-Gold Timeline String Draw
   --------------------------------------------------------- */
function initTimelineStringDraw() {
  const timeline = document.getElementById('timeline');
  const path = document.getElementById('timeline-path-draw');
  const beadsGroup = document.getElementById('timeline-beads-group');
  if (!timeline || !path || !beadsGroup) return;

  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length}`;
  path.style.strokeDashoffset = `${length}`;

  // Place beads as SVG circles directly on the exact path coordinates!
  const ns = 'http://www.w3.org/2000/svg';
  const beadCount = 26;
  const beadData = [];
  for (let i = 1; i < beadCount; i++) {
    const t = i / beadCount;
    const pt = path.getPointAtLength(length * t);
    const circle = document.createElementNS(ns, 'circle');
    const isGold = i % 3 === 0;
    const isRose = i % 2 === 0;
    circle.setAttribute('cx', pt.x.toFixed(1));
    circle.setAttribute('cy', pt.y.toFixed(1));
    circle.setAttribute('r', isGold ? '3.4' : isRose ? '4.4' : '2.8');
    circle.setAttribute('fill', isGold ? '#d69c3c' : isRose ? '#a91c3a' : '#e46c4e');
    circle.classList.add('timeline-bead');
    beadsGroup.appendChild(circle);
    beadData.push({ el: circle, t });
  }

  const update = () => {
    const rect = timeline.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh * 0.78 - rect.top) / (rect.height + vh * 0.1)));
    path.style.strokeDashoffset = `${length * (1 - progress)}`;
    beadData.forEach((b) => {
      if (progress >= b.t) b.el.classList.add('visible');
      else b.el.classList.remove('visible');
    });
  };

  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  update();
}

/* ---------------------------------------------------------
   7. Polaroid Lightbox Modal
   --------------------------------------------------------- */
function initPolaroidLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  if (!lightbox || !lbImg || !lbCaption) return;

  const open = (imgSrc, alt, caption) => {
    lbImg.src = imgSrc;
    lbImg.alt = alt;
    lbCaption.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  };

  const close = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.polaroid').forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      if (img) open(img.src, img.alt, card.dataset.caption);
    });
  });

  closeBtn?.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/* ---------------------------------------------------------
   8. Functional WhatsApp RSVP Form
   --------------------------------------------------------- */
function initRSVPForm() {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const attendBtns = form.querySelectorAll('.pill-btn');
  const chipBtns = form.querySelectorAll('.chip-btn');
  const feedback = document.getElementById('rsvp-feedback');
  let attendStatus = 'Joyfully Accepts';

  attendBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      attendBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      attendStatus = btn.dataset.attend;
    });
  });

  chipBtns.forEach((chip) => {
    chip.addEventListener('click', () => {
      const isActive = chip.classList.toggle('active');
      chip.setAttribute('aria-pressed', String(isActive));
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('rsvp-name').value.trim();
    const contact = document.getElementById('rsvp-contact').value.trim();
    const guests = document.getElementById('rsvp-guests').value;
    const note = document.getElementById('rsvp-note').value.trim();
    const events = Array.from(form.querySelectorAll('.chip-btn.active')).map((c) => c.dataset.event);

    if (!name) {
      feedback.textContent = 'Please enter your name before sending.';
      document.getElementById('rsvp-name').focus();
      return;
    }

    const lines = [
      `Namaste! RSVP for ${WEDDING_CONFIG.bride} & ${WEDDING_CONFIG.groom}'s Wedding`,
      `Name: ${name}`,
      contact ? `Contact: ${contact}` : null,
      `Response: ${attendStatus}`,
      attendStatus === 'Joyfully Accepts' ? `Number of Guests: ${guests}` : null,
      events.length && attendStatus === 'Joyfully Accepts' ? `Events: ${events.join(', ')}` : null,
      note ? `Note: ${note}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${WEDDING_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    feedback.textContent = 'Opening WhatsApp with your RSVP ready to send...';
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

/* ---------------------------------------------------------
   9. Live Countdown Timer
   --------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const target = new Date(WEDDING_CONFIG.targetDateISO).getTime();
  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  };

  tick();
  setInterval(tick, 1000);
}

/* ---------------------------------------------------------
   10. Ambient Floating Rose Petals Canvas
   --------------------------------------------------------- */
function initPetalsCanvas() {
  const canvas = document.getElementById('petals-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const colors = ['rgba(218, 72, 102, 0.42)', 'rgba(232, 128, 146, 0.40)', 'rgba(182, 34, 68, 0.34)', 'rgba(245, 166, 98, 0.36)'];
  const petals = Array.from({ length: 18 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 4 + Math.random() * 5.5,
    vx: 0.35 + Math.random() * 0.55,
    vy: 0.55 + Math.random() * 0.85,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.025,
    sway: Math.random() * Math.PI * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    petals.forEach((p) => {
      p.sway += 0.018;
      p.x += p.vx + Math.sin(p.sway) * 0.45;
      p.y += p.vy;
      p.rot += p.vrot;

      if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
      if (p.x > w + 20) { p.x = -20; }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(draw);
  };
  draw();
}

/* ---------------------------------------------------------
   11. Golden & Coral Royal Fireworks Engine (Night Footer)
   --------------------------------------------------------- */
function initFireworksCanvas() {
  const canvas = document.getElementById('fireworks-canvas');
  const footer = document.getElementById('celebration-footer');
  if (!canvas || !footer) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;

  const resize = () => {
    w = canvas.width = footer.offsetWidth;
    h = canvas.height = footer.offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const palettes = [
    ['#fff0be', '#ffc35a', '#ff8c42'],
    ['#ffd6a8', '#ff9468', '#f24b78'],
    ['#fff5cc', '#f9cf60', '#e87644'],
    ['#ffe396', '#ffa94d', '#e05078'],
  ];

  // Twinkling background stars
  const stars = Array.from({ length: 68 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.74,
    r: 0.7 + Math.random() * 1.5,
    phase: Math.random() * Math.PI * 2,
  }));

  const bursts = [];
  const spawnBurst = (bx, by, scale = 1) => {
    const pal = palettes[Math.floor(Math.random() * palettes.length)];
    const count = Math.floor((68 + Math.random() * 34) * scale);
    const particles = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
      const spd = (1.8 + Math.random() * 3.6) * scale;
      particles.push({
        x: bx, y: by,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        alpha: 1,
        decay: 0.006 + Math.random() * 0.006,
        size: (1.4 + Math.random() * 1.8) * Math.max(0.9, scale),
        color: pal[i % pal.length],
        trail: [],
      });
    }
    bursts.push(particles);
  };

  // Seed grand initial bursts spanning the full horizon (exact video feel!)
  const seed = () => {
    if (!w || !h) return;
    spawnBurst(w * 0.14, h * 0.60, 1.0);
    spawnBurst(w * 0.31, h * 0.52, 0.85);
    spawnBurst(w * 0.49, h * 0.44, 1.18);
    spawnBurst(w * 0.68, h * 0.55, 0.92);
    spawnBurst(w * 0.86, h * 0.58, 1.05);
  };
  seed();

  let timer = 0;
  const loop = () => {
    ctx.clearRect(0, 0, w, h);

    // Draw twinkling stars
    stars.forEach((s) => {
      s.phase += 0.025;
      ctx.fillStyle = `rgba(255, 240, 214, ${(0.24 + 0.52 * (Math.sin(s.phase) * 0.5 + 0.5)).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    timer++;
    if (timer % 46 === 0 && bursts.length < 9) {
      spawnBurst(w * (0.08 + Math.random() * 0.84), h * (0.36 + Math.random() * 0.3), 0.85 + Math.random() * 0.35);
    }

    for (let bi = bursts.length - 1; bi >= 0; bi--) {
      const pts = bursts[bi];
      let alive = false;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 13) p.trail.shift();

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.022;
        p.alpha -= p.decay;

        if (p.alpha > 0.02) {
          alive = true;
          ctx.beginPath();
          if (p.trail.length > 1) {
            ctx.moveTo(p.trail[0].x, p.trail[0].y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = p.alpha * 0.7;
            ctx.lineWidth = p.size * 0.95;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          // Glowing golden spark tip
          ctx.globalAlpha = Math.min(1, p.alpha * 1.15);
          ctx.fillStyle = '#fff9df';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      if (!alive) bursts.splice(bi, 1);
    }

    requestAnimationFrame(loop);
  };
  loop();
}

/* ---------------------------------------------------------
   12. Royal Baraat Procession Gentle Scroll Glide
   --------------------------------------------------------- */
function initBaraatParallax() {
  const footer = document.getElementById('celebration-footer');
  const baraat = document.getElementById('baraat-procession');
  if (!footer || !baraat) return;

  const update = () => {
    const rect = footer.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height * 0.4)));
    baraat.style.transform = `translate3d(${(p - 0.5) * 46}px, 0, 0)`;
  };
  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  update();
}
