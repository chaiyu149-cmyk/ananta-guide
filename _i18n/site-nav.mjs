function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function detectNavPrefix(navHtml) {
  const match = String(navHtml).match(/href="([^"]*?)guides(?:\.html)?(?:[?#"][^"]*)?"/i);
  return match ? match[1] : '';
}

function navLink(prefix, href, label) {
  return `<a href="${prefix}${href}">${escapeHtml(label)}</a>`;
}

function navMenu(prefix, id, href, label, caretLabel, items) {
  const links = items
    .map(([itemHref, itemLabel]) => navLink(prefix, itemHref, itemLabel))
    .join('');

  return `<div class="nav-menu" id="${id}">
      <div class="nav-menu-head">
        <a class="nav-menu-title" href="${prefix}${href}">${escapeHtml(label)}</a>
        <button class="nav-caret" type="button" aria-label="${escapeHtml(caretLabel)}" aria-expanded="false" aria-controls="${id}-panel">⌄</button>
      </div>
      <div class="nav-menu-panel" id="${id}-panel">
        <div class="nav-simple-grid">${links}</div>
      </div>
    </div>`;
}

export function buildSiteNav(t = {}, prefix = '') {
  const p = prefix || '';
  const labels = {
    guides: t['nav.guides'] || 'Guides',
    map: t['nav.world'] || 'Interactive Map',
    database: t['nav.database'] || 'Database',
    tools: t['nav.tools'] || 'Tools',
    codes: t['nav.codes'] || 'Codes',
    news: t['nav.news'] || 'News',
    characters: t['nav.characters'] || 'Characters & Factions',
    vehicles: t['nav.vehicles'] || 'Vehicles',
    weapons: t['nav.weapons'] || 'Weapons',
    locations: t['nav.locations'] || 'Locations',
    jobs: t['nav.jobs'] || 'Jobs and professions',
    items: t['nav.items'] || 'Items and materials',
    activities: t['nav.activities'] || 'Activities and minigames',
    residents: t['nav.residents'] || 'Residents and NPCs',
    quests: t['nav.quests'] || 'Quests and job scenes',
    squad: t['nav.squadBuilder'] || t['hub.squad.title'] || 'Squad Builder',
    evidence: t['nav.evidenceBoard'] || t['hub.tier.title'] || 'Character Evidence Board'
  };

  return `<nav id="nav" aria-label="Primary">
      ${navLink(p, 'guides.html', labels.guides)}
      ${navLink(p, 'map.html', labels.map)}
      ${navMenu(p, 'navDatabase', 'database.html', labels.database, labels.database, [
        ['characters.html', labels.characters],
        ['vehicles.html', labels.vehicles],
        ['weapons.html', labels.weapons],
        ['locations.html', labels.locations],
        ['jobs.html', labels.jobs],
        ['items.html', labels.items],
        ['activities.html', labels.activities],
        ['residents.html', labels.residents],
        ['quests.html', labels.quests]
      ])}
      ${navMenu(p, 'navTools', 'tools.html', labels.tools, labels.tools, [
        ['team-builder.html', labels.squad],
        ['tier-list.html', labels.evidence]
      ])}
      ${navLink(p, 'codes.html', labels.codes)}
      ${navLink(p, 'news.html', labels.news)}
    </nav>`;
}

export function replaceSiteNav(html, t = {}) {
  return String(html).replace(/<nav\b[^>]*\bid="nav"[^>]*>[\s\S]*?<\/nav>/i, (navHtml) => {
    return buildSiteNav(t, detectNavPrefix(navHtml));
  });
}
