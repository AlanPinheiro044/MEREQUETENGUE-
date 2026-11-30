const root = document.documentElement;
const panel = document.getElementById('accessPanel');
const toggle = document.getElementById('accessBtn');
let scale = 1;
if (toggle && panel) {
  toggle.addEventListener('click', () => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    toggle.setAttribute('aria-expanded', String(opening));
  });
  document.getElementById('fontUp').addEventListener('click', () => { scale = Math.min(1.25, scale + .05); root.style.setProperty('--scale', scale); });
  document.getElementById('fontDown').addEventListener('click', () => { scale = Math.max(.9, scale - .05); root.style.setProperty('--scale', scale); });
  document.getElementById('contrastBtn').addEventListener('click', () => document.body.classList.toggle('contrast'));
  document.getElementById('resetAccess').addEventListener('click', () => { scale = 1; root.style.setProperty('--scale', 1); document.body.classList.remove('contrast'); });
}
