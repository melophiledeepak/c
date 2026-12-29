// "Show me the code" replies
const lines = [
  "403: the code is busy earning money.",
  "Asked the AI. It also refused.",
  "git push --force? Absolutely not.",
  "It works on production. Please don’t look at it.",
  "Fine. Hire me and I’ll show you."
];
let n = 0;
document.getElementById('peek').onclick = () => {
  document.getElementById('reply').textContent = lines[n++ % lines.length];
};

// Shake and hover spin
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const offset = () => `${Math.random() * 8 - 4}px ${Math.random() * 8 - 4}px`;

document.querySelectorAll('img, h1, h2, h3, p, li, a, .btn').forEach(el => {
  if (!calm && !el.closest('#contactForm')) {
    el.animate(
      { translate: ['0px 0px', offset(), offset(), offset(), '0px 0px'] },
      { duration: 400 + Math.random() * 500, delay: -Math.random() * 900, iterations: Infinity }
    );
  }
  el.addEventListener('pointerenter', () => {
    if (el.getAnimations().some(a => a.id === 'spin')) return;
    el.animate({ rotate: ['0deg', '720deg'] }, { duration: 900, easing: 'ease-in-out', id: 'spin' });
  });
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;
  const out = document.getElementById('result');
  out.textContent = 'Sending...';
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form) });
    if (!res.ok) throw new Error();
    out.textContent = 'Message sent!';
    form.reset();
  } catch {
    out.textContent = 'Could not send. Please try again.';
  }
});
