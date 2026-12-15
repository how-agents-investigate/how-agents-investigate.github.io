(() => {
  // Enables the scroll-reveal styles; without this class all content stays visible.
  document.documentElement.classList.add('js');

  const header = document.getElementById('header');
  const toggle = document.querySelector('.nav-toggle');
  const links = [...document.querySelectorAll('.nav-menu a')];
  const toTop = document.querySelector('.back-to-top');

  // Header background + back-to-top visibility on scroll
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 60);
    toTop.classList.toggle('show', y > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? '✕' : '☰';
  });
  links.forEach(a => a.addEventListener('click', () => {
    header.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }));

  // Highlight the nav link of the section in view
  const byId = Object.fromEntries(links.map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && byId[e.target.id]) {
        links.forEach(a => a.classList.remove('active'));
        byId[e.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(byId).forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });

  // Reveal-on-scroll
  const rev = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); rev.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => rev.observe(el));

  // Hero: a slowly drifting evidence graph (nodes = clues, edges = links)
  const canvas = document.getElementById('hero-canvas');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  let W, H, nodes, raf, visible = true;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, (W * H) / 16000));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
      hot: Math.random() < .12
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const R = 150;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
        if (d < R) {
          ctx.strokeStyle = (a.hot && b.hot) ? `rgba(248,34,73,${1 - d / R})` : `rgba(160,180,255,${.35 * (1 - d / R)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    nodes.forEach(p => {
      ctx.fillStyle = p.hot ? '#f82249' : 'rgba(210,220,255,.8)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.hot ? 2.6 : 1.6, 0, Math.PI * 2); ctx.fill();
      if (!reduce) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
    });
    if (!reduce && visible) raf = requestAnimationFrame(draw);
  };
  resize(); draw();
  window.addEventListener('resize', () => { cancelAnimationFrame(raf); resize(); draw(); });
  // Stop animating once the hero has scrolled out of view; resume when it comes back.
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    canvas.parentElement.classList.toggle('paused', !visible); // also pauses the photo pan
    cancelAnimationFrame(raf);
    if (visible) draw();
  }).observe(canvas);
})();
