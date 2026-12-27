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
