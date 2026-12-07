// Native details elements also work when JavaScript is unavailable.
const navigationGroups = [...document.querySelectorAll('.nav-group')];
navigationGroups.forEach(group => group.addEventListener('toggle', () => {
  if (group.open) navigationGroups.forEach(other => { if (other !== group) other.open = false; });
}));
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-group')) navigationGroups.forEach(group => { group.open = false; });
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const active = navigationGroups.find(group => group.open && group.contains(document.activeElement));
    navigationGroups.forEach(group => { group.open = false; });
    if (active) active.querySelector('summary').focus();
  }
});
document.querySelectorAll('[data-catalog]').forEach(catalog => {
  const input = catalog.querySelector('[data-catalog-search]');
  if (!input) return;
  const records = [...catalog.querySelectorAll('[data-catalog-record]')];
  const status = catalog.querySelector('[data-catalog-status]');
  const empty = catalog.querySelector('[data-catalog-empty]');
  input.addEventListener('input', () => {
    const terms = input.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let matches = 0;
    records.forEach(record => {
      record.hidden = !terms.every(term => record.textContent.toLocaleLowerCase().includes(term));
      if (!record.hidden) matches++;
    });
    status.textContent = terms.length ? `${matches}개 항목을 찾았습니다.` : '';
    empty.hidden = matches !== 0;
  });
});
const publicationInput = document.querySelector('#publication-search');
const keyword = new URLSearchParams(window.location.search).get('q');
if (publicationInput && keyword) {
  publicationInput.value = keyword;
  publicationInput.dispatchEvent(new Event('input', {bubbles: true}));
}
