document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open');
    }
  });
}
const search = document.querySelector('#publication-search');
if (search) {
  const items = [...document.querySelectorAll('[data-search-item]')];
  const status = document.querySelector('#search-status');
  search.addEventListener('input', () => {
    const terms = search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let count = 0;
    items.forEach(item => {
      const text = item.textContent.toLocaleLowerCase();
      item.hidden = !terms.every(term => text.includes(term));
      if (!item.hidden) count++;
    });
    status.textContent = terms.length ? `${count}개 항목을 찾았습니다.` : '';
    document.querySelectorAll('.year-group').forEach(group => {
      group.hidden = ![...group.querySelectorAll('[data-search-item]')].some(item => !item.hidden);
    });
  });
}
