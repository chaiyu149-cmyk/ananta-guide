# ANANTA internationalization workflow

## URL structure

English remains at the site root. Localized static pages live under:

- `/ja/`
- `/ko/`
- `/de/`
- `/fr/`
- `/es/`
- `/pt-br/`
- `/zh-hant/`

Example: `characters/taffy.html` becomes `ja/characters/taffy.html`.

The URL folder is `zh-hant`; hreflang annotations use validator-supported region codes such as `zh-TW`, with `zh-HK` allowed as an additional annotation for the same generic Traditional Chinese page if validation passes.

## Translation rules

1. Add or verify terms in `glossary.csv` before translating body copy.
2. Preserve all links, IDs, `data-*` hooks, image paths, numbers and HTML tags.
3. Use official localized names when a source URL or owner screenshot proves them.
4. Use `official` only for verified locale pages/client text; use `official-press` for publisher/distributor press wording and `community-draft` for wikis, script conversion, retained English callsigns, or other pre-launch placeholders.
5. Keep unverified skill/system names and Squad Builder beta values explicitly separate from confirmed game data.
6. Do not add hreflang entries for pages that do not exist. Untranslated inner pages remain English and are not part of a partial language cluster.
7. Every localized page needs a self-referencing canonical, localized metadata, `html lang`, and reciprocal hreflang tags only when the corresponding localized cluster exists.
8. Community drafts are allowed for pre-launch page generation, but the glossary `status` and page methodology note must preserve that state until launch-client text is checked.

## Tools page build

The Tools/Squad Builder cluster uses:

- Template: `_i18n/templates/tools.html`
- Copy dictionary: `_i18n/translations/tools.json`
- Generator: `_i18n/build-tools.mjs`
- Browser dictionary output: `js/i18n/tools.<locale>.js`

Do not edit generated `tools.html` files directly. Edit the template or dictionary, then run:

```powershell
node _i18n/build-tools.mjs
```

The generator writes the English root page and `ja/`, `ko/`, `de/`, `fr/`, `es/`, `pt-br/`, and `zh-hant/` copies, including canonical URLs, the reciprocal hreflang cluster, localized metadata, language switcher links, relative asset prefixes, and Squad Builder runtime dictionaries.

## Homepage build

The homepage cluster uses:

- Template: `_i18n/templates/index.html`
- Metadata: `_i18n/translations/home-meta.json`
- Runtime UI strings: `_i18n/translations/home-runtime.json`
- Body copy rows: `_i18n/translations/home-rows-1.json` through `home-rows-5.json`
- Generator: `_i18n/build-home.mjs`
- Browser dictionary output: `js/i18n/home.<locale>.js`

Run:

```powershell
node _i18n/build-home.mjs
```

The generator writes the English root `index.html` and `ja/`, `ko/`, `de/`, `fr/`, `es/`, `pt-br/`, and `zh-hant/index.html` copies. It localizes metadata, JSON-LD, navigation/footer, body rows, language switcher links, canonical/hreflang URLs, relative asset prefixes, and localized search/video runtime labels.

Homepage links to completed localized guide, tools and hub pages stay inside the current language directory; links to untranslated pages intentionally fall back to the English root. Search result data remains English until `js/search-index.js` is localized; only search chrome and type labels are translated.

## Nested inner-page build

Guide, character, city and other nested pages use:

- Source templates: `_i18n/templates/<section>/<page>.html`
- Page dictionaries: `_i18n/translations/pages/<page>.json`
- Generator: `_i18n/build-inner.mjs`

Each page dictionary declares its source path, localized metadata/JSON-LD and literal body replacement rows. The generator writes the English source path plus the same relative path under each locale directory, and computes `../../` asset/link prefixes for two-level nested output. Shared navigation, footer, search and theme strings are reused from `tools.json`; runtime search labels reuse `js/i18n/home.<locale>.js`.

Run:

```powershell
node _i18n/build-inner.mjs
node _i18n/build-sitemap.mjs
```

Completed guide clusters: `guides` hub plus `release-date-platforms`, `pre-registration`, `beta-tests`, `crossplay-cross-save`, `gameplay-systems`, `pc-requirements`, and `beginner-guide`. Shared breadcrumb, card-label, date and common guide strings live in `translations/pages/_shared.json`. The builders keep links to completed localized pages in the current language; links to not-yet-localized inner pages intentionally fall back to their canonical English root URLs. hreflang clusters are emitted only for pages generated in all eight language variants.

The PC requirements page uses the TapTap listing captured on 2026-08-25 as provisional reference specs because global Steam fields were still incomplete; the page explicitly states that these are not final global requirements and must be corrected from official launch/client information.

`build-sitemap.mjs` scans indexable canonical HTML, excludes `noindex` pages such as `404.html`, preserves prior `lastmod` values for unchanged English-only URLs, and emits `xhtml:link` annotations for completed hreflang clusters.

## Validation

Run:

```powershell
node _i18n/validate-i18n.mjs
node --check _i18n/build-inner.mjs
node --check js/squad-builder.js
node --check js/main.js
node --check js/search.js
```

The validator checks absolute alternate URLs, existing target files, self-canonicals, duplicate entries, allowed language codes, target `lang` attributes and reciprocal return links.

## Current phase

- `locales.json`: approved locale and URL configuration.
- `glossary.csv`: first-batch terminology skeleton.
- `sources.md`: official-source verification ledger.
- `validate-i18n.mjs`: static hreflang/canonical checker.
- Character terminology: first community/press drafts recorded for ja, ko and zh-Hant; Latin-script locales currently retain English callsigns pending stronger sources.
- Tools/Squad Builder: English root plus 7 localized static pages and runtime dictionaries are generated. Browser smoke checks covered empty slots, picker names, image paths, selection/reset, language switching and hreflang output.
- Homepage: English root plus 7 localized static pages and runtime dictionaries are generated. Browser smoke checks covered metadata/hreflang, navigation, countdown, localized search chrome, tool CTA links, asset/script prefixes and zh-Hant content.
- Guide cluster: the hub and seven high-intent guides are generated in all 8 variants. Static validation reports 0 warnings, localized HTML local-target scanning found no missing files, and `sitemap.xml` is updated incrementally with completed clusters.
- Next: browser spot-check the newest PC/beginner/hub layouts if needed, then localize character/city database pages, news/legal pages, and `js/search-index.js` content.
