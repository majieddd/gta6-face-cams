// Show one person's lines at a time.
document.querySelector('nav').addEventListener('click', ev => {
  const b = ev.target.closest('[data-show]'); if (!b) return;
  document.querySelectorAll('[data-show]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  document.querySelectorAll('.line').forEach(l => { l.hidden = b.dataset.show !== 'all' && l.dataset.who !== b.dataset.show; if (l.hidden) l.querySelectorAll('video').forEach(v => v.pause()); });
});
