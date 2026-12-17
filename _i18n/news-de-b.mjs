export default {
  'dlss-4-5.html': {
    seoTitle: 'ANANTA DLSS 4.5: Upscaling, Frame Generation und PC-Fragen',
    metaDescription: 'Offizielle Hinweise zu DLSS 4.5, Super Resolution, Dynamic Multi Frame Generation und Ray Tracing sowie nicht bestätigten PC-Spezifikationen.',
    h1: 'ANANTA und DLSS 4.5: Was die Ankündigung bedeutet',
    lede: 'Die offizielle Meldung vom 27. August 2026 und NVIDIA-Dokumente im Faktencheck.',
    updatedLabel: 'Veröffentlicht: 27.08.2026 · Guide aktualisiert: 17.12.2026',
    toc: [{id:'answer',label:'Kurzfassung'},{id:'features',label:'Funktionen'},{id:'hardware',label:'Hardware'},{id:'settings',label:'Einstellungen'},{id:'sources',label:'Quellen'}],
    body: `
<figure class="figure"><img src="../assets/news-dlss-street.jpg" alt="ANANTA-Straßenszene aus der DLSS-Ankündigung" loading="lazy"><figcaption>Dichte Straßenszenen mit Verkehr, Figuren und Reflexionen sind ein typischer Anwendungsfall für Upscaling.</figcaption></figure>
<h2 id="answer">Kurzfassung</h2>
<p>Die offizielle ANANTA-Website teilte am <strong>27. August 2026</strong> mit, dass die PC-Version von zuvor genanntem DLSS 4 auf <strong>DLSS 4.5</strong> aktualisiert werde. Genannt werden <strong>Super Resolution</strong> und <strong>Dynamic Multi Frame Generation</strong>; zudem ist von einer Welt mit Ray Tracing die Rede. ANANTA-spezifische FPS-Zahlen, GPU-Benchmarks und finale Systemanforderungen fehlen jedoch.</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>Punkt</th><th>Stand</th><th>Offen</th></tr></thead><tbody>
<tr><td><b>DLSS-Version</b></td><td>4.5 statt 4.</td><td>Finale Implementierung im Release-Build.</td></tr>
<tr><td><b>Super Resolution</b></td><td>Bestätigt genannt.</td><td>Qualitätsmodi und interne Auflösung.</td></tr>
<tr><td><b>Frame Generation</b></td><td>Dynamic Multi Frame Generation genannt.</td><td>GPU-Bereich, Multiplikatoren und Schalter im Spiel.</td></tr>
<tr><td><b>Ray Tracing</b></td><td>Ray-Tracing-Effekte beschrieben.</td><td>Einzelne Effekte und Presets.</td></tr></tbody></table></div>
<figure class="figure"><img src="../assets/news-dlss-skyline.jpg" alt="ANANTA-Skyline aus der DLSS-Meldung" loading="lazy"><figcaption>Die Skyline zeigt hohe geometrische Dichte und komplexe Lichtverhältnisse.</figcaption></figure>
<h2 id="features">Unterschied der Techniken</h2>
<h3>Super Resolution</h3><p>Das Bild wird intern mit niedrigerer Auflösung berechnet und per KI auf die Ausgabauflösung rekonstruiert. Das kann die GPU in einer dichten Stadt entlasten, hängt aber stark vom Qualitätsmodus und der Spielimplementierung ab.</p>
<h3>Dynamic Multi Frame Generation</h3><p>Zwischen normal gerenderten Bildern werden zusätzliche Frames erzeugt, wobei die Multiplikation dynamisch angepasst werden kann. Eine höhere angezeigte FPS-Zahl bedeutet nicht automatisch weniger Eingabeverzögerung oder bessere Bildstabilität bei schnellen Kameraschwenks.</p>
<h3>Ray Tracing</h3><p>Realistischere Reflexionen, Schatten oder Lichtberechnungen kosten GPU-Leistung. Welche Effekte ANANTA anbietet, wurde nicht detailliert.</p>
<h2 id="hardware">Hardware und PC-Anforderungen</h2>
<p>NVIDIA beschreibt DLSS Super Resolution als RTX-Funktion. Das Dynamic-MFG-Override in der NVIDIA App wird für RTX-50-Karten beschrieben. Ob die native ANANTA-Implementierung denselben Hardwarebereich und dieselben Multiplikatoren bietet, ist nicht bestätigt. CPU, RAM, Speicher und Streaming der Stadt bleiben unabhängige Engpässe. Siehe <a href="../guides/pc-requirements.html">PC-Guide</a>.</p>
<h2 id="settings">Vorbereitung für den Release</h2>
<ol><li>Nicht allein wegen dieser Ankündigung eine neue GPU kaufen.</li><li>Im Release FPS, 1%-Low-Werte und Frame Times ohne Frame Generation messen.</li><li>Auflösung, DLSS-Modus, Ray-Tracing-Stufe, Publikumsdichte und Frame Generation einzeln vergleichen.</li><li>Eingabeverzögerung und Bildstabilität subjektiv mitprüfen.</li><li>Treiber und NVIDIA-App auf dem aktuellen Stand halten.</li></ol>
<p>Termine und Plattformen stehen im <a href="../guides/release-date-platforms.html">Release-Guide</a>, die Vorregistrierung im <a href="../guides/pre-registration.html">Pre-Registration-Guide</a>.</p>
<h2 id="sources">Quellen</h2>
<ul><li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">ANANTA offiziell zu DLSS 4.5</a></li><li><a href="https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/" target="_blank" rel="noopener noreferrer">NVIDIA Gamescom 2026</a></li><li><a href="https://www.nvidia.com/en-us/geforce/news/nvidia-app-dlss-4-5-dynamic-multi-frame-generation-available-now/" target="_blank" rel="noopener noreferrer">NVIDIA zu Dynamic MFG</a></li><li><a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam</a></li></ul>
`,
    faqTitle: 'FAQ zu DLSS 4.5',
    faqSubtitle: 'Was offiziell bekannt ist und was nicht aus allgemeinen NVIDIA-Angaben abgeleitet werden darf.',
    faqs: [
      {q:'Unterstützt ANANTA DLSS 4.5?',a:'Die offizielle Meldung vom 27. August 2026 nennt DLSS 4.5 mit Super Resolution und Dynamic Multi Frame Generation.'},
      {q:'Wie viel FPS gewinnt man?',a:'Dazu gibt es keine ANANTA-spezifischen Werte; Ergebnis hängt von GPU, Auflösung, DLSS-Modus, Ray Tracing und CPU ab.'},
      {q:'Welche GPUs unterstützen Dynamic MFG?',a:'Das NVIDIA-App-Override wird für RTX 50 beschrieben. Der Umfang der nativen Spielfunktion bleibt offen.'},
      {q:'Gibt es Ray Tracing?',a:'Die Meldung beschreibt eine Welt mit Ray-Tracing-Effekten, nennt aber keine einzelnen Effekte oder Presets.'},
      {q:'Sind PC-Spezifikationen von Drittseiten offiziell?',a:'Nein. Endgültige Angaben von Steam oder dem offiziellen Client haben Vorrang.'}
    ]
  },
  'official-character-roster.html': {
    seoTitle: 'Gibt es in ANANTA Charakter-Gacha? Freischaltung und Bezahlmodell',
    metaDescription: 'Ein Producer-Interview erklärt, warum spielbare Charaktere nicht hinter Gacha-Zufall liegen sollen. Dazu Skins, mögliche In-Game-Käufe und offene Fragen.',
    h1: 'ANANTA: Gibt es Charakter-Gacha?',
    lede: 'Einordnung der Interviewaussagen von Producer Ash zu Freischaltung, kosmetischen Käufen und Spekulationen.',
    updatedLabel: 'Guide aktualisiert: 17.12.2026 · Interviewberichte: September 2025',
    toc: [{id:'answer',label:'Kernaussage'},{id:'why',label:'Warum kein Gacha?'},{id:'shop',label:'Mögliche Käufe'},{id:'cast',label:'Charaktere'},{id:'open',label:'Offene Fragen'},{id:'sources',label:'Quellen'}],
    body: `
<figure class="figure"><img src="../assets/guide-gacha.webp" alt="Guide-Bild zu Gacha und Monetarisierung" loading="lazy"><figcaption>Charakterfreischaltung und kosmetische Käufe sollten getrennt betrachtet werden.</figcaption></figure>
<h2 id="answer">Charaktere sollen nicht im Gacha festgehalten werden</h2>
<p>Producer Ash sagte in Interviews im September 2025, dass spielbare Charaktere nicht hinter einem zufälligen Gacha-System liegen sollen. ANANTA setze darauf, das Leben verschiedener Figuren in der Stadt zu erleben und frei zwischen ihnen zu wechseln. Das widerspreche dem Modell, wichtige Figuren nur über Zufallsziehungen zugänglich zu machen.</p>
<p>Das ist eine Entwicklungsaussage vor Release und keine Garantie für alle zukünftigen Jahre des Live-Betriebs. Konkrete Freischaltquests oder spätere Modelle können sich ändern.</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>Thema</th><th>Interviewangabe</th><th>Im Release prüfen</th></tr></thead><tbody>
<tr><td><b>Charaktere</b></td><td>Alternative Wege statt Zufallsgacha, etwa über Story und Charakterleben.</td><td>Quests, Ruf, Bindung oder Nebentätigkeiten.</td></tr>
<tr><td><b>Spielzugang</b></td><td>Grundlegendes Gameplay kostenlos.</td><td>Store-Anzeigen und regionale Regeln.</td></tr>
<tr><td><b>Kosmetik</b></td><td>Skins und zeitlich begrenzte Inhalte als mögliche Käufe.</td><td>Preise, Bündel und Laufzeiten.</td></tr>
<tr><td><b>Wohnen/Fahrzeuge</b></td><td>Normale Anpassung über In-Game-Währung, besondere Inhalte separat.</td><td>Nicht alles ist automatisch kostenlos.</td></tr></tbody></table></div>
<h2 id="why">Warum das zum Spielkonzept passt</h2>
<p>Ash verglich das Spiel mit der Möglichkeit, mehrere Leben statt nur eines Lebens zu führen. Medienberichte heben Berufe, Perspektivwechsel, Stadtaktivitäten und charakterbezogene Geschichten hervor. Ein Zufallssystem würde diese Freiheit aus Entwicklersicht einschränken.</p>
<p>„Kein Gacha“ bedeutet aber nicht, dass alle Figuren sofort verfügbar sind. Story-Fortschritt, Nebenquests, Fraktionsruf oder Bindungssysteme können weiterhin als Bedingungen dienen. Siehe auch den <a href="../guides/gacha-monetization.html">Monetarisierungs-Guide</a>.</p>
<h2 id="shop">Welche Käufe genannt wurden</h2>
<ul><li><strong>Charakter-Skins:</strong> explizit als kosmetische Kaufoption genannt.</li><li><strong>Limitierte Outfits:</strong> möglich, auch mit Kooperationen; konkrete Partner waren nicht bestätigt.</li><li><strong>Wohnungen und Fahrzeuge:</strong> normale Anpassung über Spielwährung, besondere Versionen möglicherweise kostenpflichtig.</li><li><strong>Waffen-Gacha oder Battle Pass:</strong> in den vorliegenden Interviews nicht bestätigt.</li></ul>
<div class="note warn"><span class="ntitle">Spekulationen trennen</span>Aus dem Hinweis auf Skins folgen nicht automatisch Waffen-Gacha, Fahrzeug-Gacha, handelbare Items oder Pay-to-Win-Aufwertungen. Solche Systeme bleiben bis zu offiziellen Shop-Dokumenten unbestätigt.</div>
<h2 id="cast">Bereits vorhandene Charakterseiten</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>Figur</th><th>Bekannte Rolle</th><th>Seite</th></tr></thead><tbody>
<tr><td><img src="../assets/captain.webp" alt="" loading="lazy" width="56" height="56"> <b>Captain</b></td><td>Zentrale Figur des ACD, männliche und weibliche Darstellung.</td><td><a href="../characters/captain.html">Captain</a> · <a href="../characters/captain-female.html">weiblich</a></td></tr>
<tr><td><img src="../assets/taffy.webp" alt="" loading="lazy" width="56" height="56"> <b>Taffy</b></td><td>Lieferfahrten für Cat Express.</td><td><a href="../characters/taffy.html">Taffy</a></td></tr>
<tr><td><img src="../assets/richie.webp" alt="" loading="lazy" width="56" height="56"> <b>Richie</b></td><td>Polizeiliche Ermittlungen und Festnahmen.</td><td><a href="../characters/richie.html">Richie</a></td></tr>
<tr><td><img src="../assets/seymour.webp" alt="" loading="lazy" width="56" height="56"> <b>Seymour</b></td><td>Überwachung und Informationszugriff.</td><td><a href="../characters/seymour.html">Seymour</a></td></tr>
</tbody></table></div>
<p>Alle Figuren findest du in der <a href="../characters.html">Datenbank</a>. Der fan erstellte <a href="../tools.html">Squad Builder</a> ist kein offizielles Gacha- oder Tierlisten-Werkzeug.</p>
<h2 id="open">Offene Fragen</h2>
<ul><li>Freischaltreihenfolge und Pflichtquests.</li><li>Rolle von Bindung, Nebenstories und Ruf.</li><li>Preise für Skins, Bündel und eventuelle Pässe.</li><li>Erwerbswege späterer Post-Release-Charaktere.</li></ul>
<h2 id="sources">Quellen</h2>
<ul><li><a href="https://automaton-media.com/en/news/locking-characters-behind-gacha-would-have-clashed-with-anantas-intended-playstyle-and-high-degree-of-freedom-producer-explains/" target="_blank" rel="noopener noreferrer">Automaton West</a></li><li><a href="https://www.famitsu.com/article/202509/54007" target="_blank" rel="noopener noreferrer">Famitsu-Interview</a></li><li><a href="https://www.4gamer.net/games/731/G073164/20250927042/" target="_blank" rel="noopener noreferrer">4Gamer-Interview</a></li><li><a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">Offizielle Website</a></li></ul>
`,
    faqTitle: 'FAQ zu Gacha und Freischaltung',
    faqSubtitle: 'Einordnung von Producer-Aussagen ohne Garantie für die finale Shop-Version.',
    faqs: [
      {q:'Gibt es Charakter-Gacha in ANANTA?',a:'Der Producer erklärte, Charaktere nicht über Zufallsgacha zu blockieren, sondern alternative Freischaltwege vorzusehen.'},
      {q:'Wie werden Charaktere freigeschaltet?',a:'Thematisch über Story und Charakterleben; genaue Quests oder Bindungsbedingungen sind noch nicht bekannt.'},
      {q:'Ist das Spiel kostenlos?',a:'Das grundlegende Gameplay wurde als kostenlos beschrieben; Kosmetik und begrenzte Inhalte können verkauft werden.'},
      {q:'Was kann gekauft werden?',a:'Genannt wurden Charakter-Skins, limitierte Outfits sowie besondere Wohn- oder Fahrzeuginhalte.'},
      {q:'Sind Waffen- oder Fahrzeug-Gacha bestätigt?',a:'Nein. In den zitierten Interviews wurden sie nicht bestätigt.'}
    ]
  },
  'key-visual-city.html': {
    seoTitle: 'ANANTA Städte: Nova, Chongxiao und das Key Visual erklärt',
    metaDescription: 'Was das Key Visual zeigt und was nicht: Nova als moderne Küstenstadt, Chongxiao als zweite Großstadt sowie Berufe, Fahrzeuge und Karten-Tools.',
    h1: 'Nova, Chongxiao und das ANANTA-Key Visual',
    lede: 'Eine Einordnung der offiziellen Stadtmotive als Weltbild- und Werbematerial, nicht als exakte Karte.',
    updatedLabel: 'Guide aktualisiert: 17.12.2026 · Offizielle Stadtmaterialien aus 2026',
    toc: [{id:'visual',label:'Key Visual'},{id:'cities',label:'Städte'},{id:'activities',label:'Aktivitäten'},{id:'tools',label:'Tools'},{id:'sources',label:'Quellen'}],
    body: `
<figure class="figure"><img src="../assets/kv.webp" alt="ANANTA-Key Visual mit Charakteren und Stadt" loading="lazy"><figcaption>Das Key Visual ist Werbe- und Weltbildmaterial, keine exakte Kartenübersicht mit Sammlerstücken.</figcaption></figure>
<h2 id="visual">Was das Bild zeigt</h2>
<p>Das Key Visual bündelt Hauptfiguren, moderne Architektur, Fahrzeuge, alltägliche Stadtaktivitäten und übernatürliche Bedrohungen. Es eignet sich zur Einordnung der visuellen Richtung, beweist aber nicht, dass jedes Gebäude betretbar ist, und stellt keine Tierliste oder genaue Stadtgrenze dar.</p>
<h2 id="cities">Nova und Chongxiao</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>Stadt</th><th>Offizieller Eindruck</th><th>Offen</th></tr></thead><tbody>
<tr><td><b>Nova</b></td><td>Moderne Küstenmetropole aus frühen Videos mit Innenstadt, Verkehr, Geschäften und ACD-Handlung.</td><td>Anzahl der Distrikte, Kartengröße, betretbare Gebäude.</td></tr>
<tr><td><b>Chongxiao</b></td><td>Zweite große Stadt mit chinesisch inspirierter Architektur, alten Straßen und naturnahen oder teebergartigen Bereichen.</td><td>Distriktnamen, Freischaltreihenfolge, Ladegrenzen.</td></tr></tbody></table></div>
<figure class="figure"><img src="../assets/city-nova.webp" alt="Stadtmotiv von Nova" loading="lazy"><figcaption>Nova steht für dichten Verkehr, Hochhäuser und moderne Stadtinfrastruktur.</figcaption></figure>
<figure class="figure"><img src="../assets/city-chongxiao-wide.webp" alt="Weites Motiv von Chongxiao" loading="lazy"><figcaption>Chongxiao ergänzt das Spiel um historische und naturnahe Landschaften.</figcaption></figure>
<p>Die offizielle DLSS-Meldung beschreibt Wege von Chongxiao nach Nova, durch belebte Straßen, versteckte Gassen, alte Stadtviertel und teebergartige Landschaften. Eine vollständige Distriktliste lässt sich aus einem einzelnen Bild aber nicht ablesen.</p>
<h2 id="activities">Berufe, Fahrzeuge und Erkundung</h2>
<ul><li>Liefermissionen mit Taffy und dem Motorrad.</li><li>Polizeiarbeit mit Richie, einschließlich Kontrollen und Verfolgungen.</li><li>Überwachung und Datenzugriffe mit Seymour.</li><li>Fahrzeuge und schnelle Fortbewegung in der Stadt.</li></ul>
<p>Systemdetails stehen im <a href="../guides/gameplay-systems.html">Gameplay-Guide</a>, die Dezember-Präsentation im <a href="overview-trailer.html">Trailer-Artikel</a>.</p>
<h2 id="tools">Karte, Fahrzeuge und Squad Builder</h2>
<p>Die <a href="../map.html">interaktive Karte</a> soll nach und nach verifizierte Marker für Missionen, Geschäfte und Sammlerstücke erhalten. Die <a href="../vehicles.html">Fahrzeugdatenbank</a>, <a href="../characters.html">Charakterseiten</a> und der lokal speichernde <a href="../tools.html">Squad Builder</a> ergänzen die Planung. Dessen Elementregeln sind ein Fan-Konzept und keine offiziellen Kampfdaten.</p>
<h2 id="sources">Quellen</h2>
<ul><li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">Offizielle DLSS-Meldung mit Stadtbeschreibung</a></li><li><a href="https://www.gamespress.com/en-GB/ANANTA-the-Highly-Anticipated-Urban-Open-World-RPG-Announces-January-1" target="_blank" rel="noopener noreferrer">Games Press zu Chongxiao</a></li><li><a href="https://blog.playstation.com/2026/12/07/ananta-launches-on-ps5-january-15-2027-new-gameplay-revealed/" target="_blank" rel="noopener noreferrer">PlayStation.Blog zu Stadtaktivitäten</a></li></ul>
`,
    faqTitle: 'FAQ zu Städten und Key Visual',
    faqSubtitle: 'Nova, Chongxiao und die Grenzen von Werbebildern.',
    faqs: [
      {q:'Welche Städte sind im Key Visual zu sehen?',a:'Die offiziellen Materialien konzentrieren sich auf Nova als moderne Küstenmetropole und Chongxiao als zweite große Stadt.'},
      {q:'Ist das Key Visual eine Karte?',a:'Nein. Es ist Werbe- und Weltbildmaterial ohne genaue Distriktgrenzen oder Sammlerpositionen.'},
      {q:'Was kann man in den Städten tun?',a:'Lieferungen, Polizeiarbeit, Überwachung, Fahrzeugfahrten, Story-Missionen und Kämpfe wurden im Gameplay gezeigt.'},
      {q:'Ist Chongxiao nur ein altes Viertel?',a:'Nein, es wird als große Stadt mit alten Straßen, Architektur und naturnahen Bereichen beschrieben.'},
      {q:'Wo finde ich genaue Kartenpositionen?',a:'Auf der interaktiven Karte dieser Seite, abgeglichen mit offiziellen Angaben. Ungeprüfte Community-Marker bleiben Hinweise.'}
    ]
  }
};
