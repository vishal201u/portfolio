// ----- mobile nav -----
const burger = document.getElementById('burgerBtn');
const panel = document.getElementById('mobilePanel');
burger.addEventListener('click', () => panel.classList.toggle('open'));
panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => panel.classList.remove('open')));

// ----- feature detection -----
const fine = window.matchMedia('(pointer:fine)').matches;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ----- custom cursor -----
if (fine && !reduced) {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
  gsap.ticker.add(() => {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
  });
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => ring.style.transform = 'translate(-50%,-50%) scale(1.8)');
    el.addEventListener('mouseleave', () => ring.style.transform = 'translate(-50%,-50%) scale(1)');
  });
} else {
  document.body.classList.add('no-cursor');
}

// ----- magnetic buttons -----
if (fine && !reduced) {
  document.querySelectorAll('[data-magnetic]').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(btn, { x: x * 0.28, y: y * 0.5, duration: 0.4, ease: 'power3.out' });
    });
    btn.addEventListener('mouseleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' }));
  });
}

// ----- hero headline reveal -----
gsap.set('#heroTitle .line span', { y: '110%' });
gsap.to('#heroTitle .line span', { y: 0, duration: 1, ease: 'power4.out', stagger: 0.1, delay: 0.2 });

// ----- scroll reveals -----
gsap.registerPlugin(ScrollTrigger);
document.querySelectorAll('.reveal').forEach(el => {
  gsap.to(el, {
    opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 85%' }
  });
});

// ----- project reel progress -----
const reel = document.getElementById('reel');
const segs = document.querySelectorAll('#reelProgress .seg');
reel.addEventListener('scroll', () => {
  const cardWidth = reel.scrollWidth / segs.length;
  const idx = Math.min(segs.length - 1, Math.round(reel.scrollLeft / cardWidth));
  segs.forEach((s, i) => s.classList.toggle('active', i === idx));
}, { passive: true });
