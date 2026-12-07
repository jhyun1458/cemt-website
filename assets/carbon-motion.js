const carbonMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-carbon-motion]').forEach(container => {
  const image = container.querySelector('img');
  const button = container.querySelector('button');
  if (!image || !button) return;
  let paused = carbonMotionPreference.matches;
  function render() {
    image.src = (paused || carbonMotionPreference.matches) ? image.dataset.stillSrc : image.dataset.animatedSrc;
    button.textContent = paused ? '움직임 재생' : '움직임 멈추기';
    button.setAttribute('aria-pressed', String(paused));
    button.hidden = carbonMotionPreference.matches;
  }
  button.addEventListener('click', () => { paused = !paused; render(); });
  const onPreferenceChange = () => { paused = carbonMotionPreference.matches; render(); };
  if (carbonMotionPreference.addEventListener) carbonMotionPreference.addEventListener('change', onPreferenceChange);
  render();
});
