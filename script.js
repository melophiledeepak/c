const lines = [
  "403: the code is busy earning money.",
  "Asked the AI. It also refused.",
  "git push --force? Absolutely not.",
  "It works on production. Please don’t look at it.",
  "Fine. Hire me and I’ll show you."
];
let n = 0;
document.getElementById("peek").onclick = () => {
  document.getElementById("reply").textContent = lines[n++ % lines.length];
};
// Hover or touch: 5 full spins in 0.9 seconds
document.querySelectorAll('img, h1, h2, h3, p, li, a, .btn').forEach(el => {
  el.addEventListener('pointerenter', () => {
  if (el.getAnimations().some(a => a.id === 'hoverSpin')) return;
     [{ rotate: '0deg' }, { rotate: '720deg' }],
      { duration: 900, easing: 'ease-in-out' }
    { duration: 900, easing: 'ease-in-out', id: 'hoverSpin' }
  });
});
// Shake every element separately
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const random = (min, max) => Math.random() * (max - min) + min;

  document.querySelectorAll('img, h1, h2, h3, p, li, a, button, .btn').forEach(el => {
    if (getComputedStyle(el).display === 'inline') el.style.display = 'inline-block';

    const move = () => `${random(-4, 4)}px ${random(-4, 4)}px`;

    el.animate(
      { translate: ['0px 0px', move(), move(), move(), '0px 0px'] },
      {
        duration: random(400, 900),
        delay: -random(0, 900),
        iterations: Infinity
      }
    );
  });
}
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
