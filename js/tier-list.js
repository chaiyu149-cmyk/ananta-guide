(() => {
  const table = document.querySelector('[data-tier-table]');
  if (!table) return;

  const filter = document.querySelector('#tierFilter');
  const sort = document.querySelector('#tierSort');
  const body = table.querySelector('tbody');
  const rows = Array.from(body.querySelectorAll('tr[data-tier]'));

  const tierRank = (value) => {
    const rank = Number.parseInt(String(value).replace(/^T/i, ''), 10);
    return Number.isFinite(rank) ? rank : 99;
  };

  function apply() {
    const tier = filter?.value || 'all';
    const mode = sort?.value || 'tier';
    const visible = [];

    for (const row of rows) {
      const show = tier === 'all' || row.dataset.tier === tier;
      row.hidden = !show;
      if (show) visible.push(row);
    }

    visible.sort((a, b) => {
      if (mode === 'name') {
        return (a.dataset.name || '').localeCompare(b.dataset.name || '');
      }
      if (mode === 'difficulty') {
        return Number(b.dataset.difficulty || 0) - Number(a.dataset.difficulty || 0)
          || tierRank(a.dataset.tier) - tierRank(b.dataset.tier);
      }
      return tierRank(a.dataset.tier) - tierRank(b.dataset.tier)
        || Number(b.dataset.difficulty || 0) - Number(a.dataset.difficulty || 0)
        || (a.dataset.name || '').localeCompare(b.dataset.name || '');
    });

    for (const row of visible) body.appendChild(row);
  }

  filter?.addEventListener('change', apply);
  sort?.addEventListener('change', apply);
  apply();
})();
