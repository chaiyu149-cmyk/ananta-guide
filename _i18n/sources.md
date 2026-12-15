# ANANTA i18n source ledger

Last checked: 2026-12-15.

## Source priority

1. In-game text and official screenshots supplied by the site owner.
2. Official locale websites and platform stores: Steam, PlayStation Store, App Store, Google Play, official game site.
3. Official trailers, publisher press releases and verified official social accounts.
4. Localized community wikis only as cross-reference; never override an official source.

Every glossary row must keep one of these statuses:

- `official`: exact wording seen in an official locale source or launch client.
- `official-press`: wording used by publisher/distributor press coverage, but not yet verified in the localized game client.
- `community-draft`: community wiki, regional press, script conversion, or retained English draft used before the official localized client is available.
- `needs-official-locale`: English/source term is known, but no usable target-language draft has been selected.
- `translation-draft`: natural fan-site UI translation; not an official game term.
- `beta-reported-unverified`: beta/community-reported mechanics or numbers; not confirmed for launch.
- `fan-concept-tbd`: fan-made concept; must not be presented as an official system.

## Verified on 2026-12-15

### Japanese

- Steam: <https://store.steampowered.com/app/4814120/ANANTA/?l=japanese>
  - Local title: `無限大`
  - Brand presentation: `『無限大ANANTA』`
  - Cities: `新啓` and `重霄`
  - Chongxiao/Lingyun wording: `重霄` and `凌雲`
  - Global release line: `2027年1月15日、グローバルリリース。`

- PlayStation: <https://www.playstation.com/ja-jp/games/ananta/>
  - Confirms `新啓`, `重霄・凌雲`, release date, publisher and generic RPG feature copy.
  - Does not expose the four squad-builder character names in the fetched page body.

### Korean

- PlayStation: <https://www.playstation.com/ko-kr/games/ananta/>
  - Local title: `무한대 ANANTA`
  - Cities/regions: `신계`, `중소`, `능운`
  - Release date and publisher metadata confirmed.
  - Does not expose the four squad-builder character names in the fetched page body.

### Localized launch-window press for squad characters

The 2026-12-08 gameplay reveal was covered with localized character labels. These are stronger than generic community wikis but are still not launch-client UI dumps, so the glossary rows remain `community-draft` where other target locales are unverified.

- Japanese: `キャプテン`, `タフィー`, `リキ`, `セモア`.
  - <https://animeanime.jp/release/prtimes/20261208/332701.html>
  - <https://appmedia.jp/news/80638498>
- Korean: `캡틴`, `타피`, `리키`, `세이머`.
  - <https://kbench.com/?q=node%2F283980>
  - <https://www.ilovepcbang.com/news/articleView.html?idxno=204134>
- Simplified Chinese source names from the official site: `队长`, `塔菲`, `里希`, `赛默`, `时夜`, `魏璎珑`.
  - <https://ananta.163.com/?channel=wb>
- Community Traditional Chinese references use `隊長`, `塔菲`, `里希`, `賽默`, `時夜`, `魏瓔瓏`; treat these as script/community drafts until an official zh-Hant source is captured.
  - <https://nod.wiki/zh-cn/ananta/characters>

### Traditional Chinese

- The guessed PlayStation `zh-tw` URL returned a dead link during this check.
- Steam `tchinese` fetch returned a regional availability error.
- `新啟/重霄/凌雲` and the character forms above are not marked as official zh-Hant wording until an official zh-Hant page or screenshot is captured.

## Not yet verified for the first squad tool

The public store descriptions do not provide localized skill names, element names or squad-bonus names for Captain, Taffy, Richie or Seymour. Therefore:

- Character cells use the best available localized-press or community/script draft and are marked `community-draft`; they must be reconciled with the game client after launch.
- Element and bonus rows remain explicitly beta/community/fan concepts.
- Generic site chrome can use natural translations, but must not claim to reproduce in-game terminology.

## Recommended owner-supplied captures

For maximum accuracy before translating Tools and character pages, provide screenshots or text from each supported game language showing:

1. Character roster/cards for Captain, Taffy, Richie and Seymour.
2. Character detail/skill pages.
3. Faction/city/world map labels.
4. Squad/team and element screens if the launch client includes them.
5. Settings language list, to confirm `pt-BR` versus `pt-PT` and `zh-Hant` locale naming.

Files can be stored under `_i18n/source-shots/<locale>/` and referenced from this ledger.
