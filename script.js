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
