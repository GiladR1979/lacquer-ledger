// Illustrative pairs scored with the iPhone app's findSimilarShades function.
// The percent describes color only. Finishes are shown separately.
const examples = {
  berry: ['#7a162e', '#7e1a33', 95, 'Burgundy · Thermal vs. jelly'],
  sage:  ['#6f8f63', '#7b9971', 88, 'Sage · Crème vs. shimmer'],
  rose:  ['#c88486', '#ce8683', 91, 'Rose · Both crème'],
  plum:  ['#472044', '#4d264b', 93, 'Plum · Magnetic vs. glitter'],
};
const el = selector => document.querySelector(selector);
const choices = document.querySelectorAll('[data-shade]');
for (const choice of choices) {
  choice.addEventListener('click', () => {
    const [candidate, match, score, detail] = examples[choice.dataset.shade];
    for (const option of choices) option.setAttribute('aria-pressed', String(option === choice));
    el('#candidate').style.setProperty('--shade', candidate);
    el('#match').style.setProperty('--shade', match);
    el('#score').textContent = `${score}% color similarity`;
    el('#detail').textContent = detail;
  });
}
el('.swatches').hidden = false;

const descriptions = {
  shelf: 'A sample shelf filtered to owned polishes with ILNP Bitten and its jelly finish',
  entry: 'Add a bottle with a photo, brand, shade name and list',
  compare: 'Pro preview comparing a sample thermal with a similar jelly. Example US price shown.',
};
const steps = document.querySelectorAll('[data-screen]');
const screenImage = el('.phone img');
for (const step of steps) {
  step.addEventListener('click', () => {
    for (const option of steps) option.setAttribute('aria-pressed', String(option === step));
    const key = step.dataset.screen;
    screenImage.src = `assets/${key}-view.webp`;
    screenImage.alt = descriptions[key];
    if (matchMedia('(max-width: 780px)').matches) {
      el('.stage').scrollIntoView({block: 'center'});
    }
  });
}

if (typeof el('dialog').showModal === 'function') {
  el('.scan').hidden = false;
  el('.scan').addEventListener('click', () => el('dialog').showModal());
  el('dialog').addEventListener('click', event => {
    const dialog = el('dialog');
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
}
