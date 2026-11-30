// Leaves: show one person's answers or everyone's, open a question from the link, open all.
(function () {
  const chips = Array.from(document.querySelectorAll('.chip'));
  const qs = Array.from(document.querySelectorAll('.leaf-index details'));
  const dates = Array.from(document.querySelectorAll('.leaf-date'));
  function show(who) {
    chips.forEach(c => { const on = c.dataset.who === who; c.classList.toggle('on', on); c.setAttribute('aria-pressed', on); });
    qs.forEach(d => {
      const has = who === 'all' || d.dataset.who.split(' ').includes(who);
      d.parentElement.hidden = !has;
      d.querySelectorAll('.answer').forEach(a => { a.hidden = !(who === 'all' || a.dataset.who === who); });
    });
    // hide a date label when nothing under it is showing
    dates.forEach(dt => {
      let n = dt.nextElementSibling, any = false;
      while (n && !n.classList.contains('leaf-date')) { if (!n.hidden) any = true; n = n.nextElementSibling; }
      dt.hidden = !any;
    });
  }
  chips.forEach(c => c.addEventListener('click', () => show(c.dataset.who)));
  const all = document.querySelector('.open-all');
  if (all) all.addEventListener('click', () => {
    const open = all.getAttribute('aria-pressed') !== 'true';
    qs.forEach(d => { if (!d.parentElement.hidden) d.open = open; });
    all.setAttribute('aria-pressed', open); all.textContent = open ? 'Close all' : 'Open all';
  });
  function fromHash() {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView({ block: 'start' }); }
  }
  addEventListener('hashchange', fromHash); fromHash();
})();
