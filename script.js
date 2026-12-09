const navToggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#navigation');

function setMenuExpanded(expanded) {
  navToggle.setAttribute('aria-expanded', String(expanded));
  navToggle.textContent = expanded ? 'Close' : 'Menu';
}

navToggle.hidden = false;
navToggle.addEventListener('click', () => {
  setMenuExpanded(navToggle.getAttribute('aria-expanded') === 'false');
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuExpanded(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setMenuExpanded(false);
    navToggle.focus();
  }
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const details of document.querySelectorAll('.journey details')) {
  const summary = details.querySelector('summary');
  let animation;
  let opening;

  summary.addEventListener('click', (event) => {
    if (event.defaultPrevented || typeof details.animate !== 'function') return;

    event.preventDefault();
    const shouldOpen = animation ? !opening : !details.open;
    const startHeight = details.getBoundingClientRect().height;
    animation?.cancel();
    opening = shouldOpen;

    if (reducedMotion.matches) {
      animation = undefined;
      details.open = opening;
      details.classList.remove('is-animating');
      return;
    }

    // Keep the native content visible until the closing animation finishes.
    details.open = true;
    const endHeight = opening
      ? details.getBoundingClientRect().height
      : summary.getBoundingClientRect().height + details.clientTop;

    details.classList.add('is-animating');
    animation = details.animate(
      [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
      { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'forwards' },
    );

    animation.onfinish = () => {
      details.open = opening;
      animation.cancel();
      animation = undefined;
      details.classList.remove('is-animating');
    };
  });
}
