export default {
  seo: {
    'release-date-platforms': {
      title: 'Heure de sortie, pré-téléchargement et taille d’ANANTA — ANANTA Guide Hub',
      description: 'ANANTA sort le 15 janvier 2027. Heure affichée sur les boutiques, préchargement, espace requis, infos PC/PS5/mobile et FAQ.',
      ogTitle: 'Heure de sortie, préchargement et taille d’ANANTA',
      ogDescription: 'Date du 15 janvier, conversion de l’heure boutique, préchargement et poids non confirmés, statut des plateformes.'
    },
    'pc-requirements': {
      title: 'Configuration PC, réglages et Steam Deck d’ANANTA — ANANTA Guide Hub',
      description: 'Configurations de référence issues de TapTap et des tests, champs Steam en attente, DLSS 4.5, manettes et Steam Deck.',
      ogTitle: 'Configuration PC, réglages et compatibilité d’ANANTA',
      ogDescription: 'Config de référence, données Steam manquantes, DLSS 4.5, support manette et Steam Deck.'
    },
    'crossplay-cross-save': {
      title: 'Cross-save, crossplay et comptes ANANTA — ANANTA Guide Hub',
      description: 'Ce qui est confirmé ou inconnu pour la progression croisée, le jeu multiplateforme, les comptes et les achats PS5/PC/mobile.',
      ogTitle: 'Suivi cross-save, crossplay et comptes ANANTA',
      ogDescription: 'Distinction entre tag Steam de multijoueur et sauvegarde partagée, liaison PSN et achats.'
    },
    codes: {
      title: 'Codes ANANTA : récompenses de lancement et échange — ANANTA Guide Hub',
      description: 'Suivi des codes ANANTA, récompenses de préinscription et méthode d’échange. Avant l’ouverture du système en jeu, les codes ne sont pas vérifiables.',
      ogTitle: 'Codes et récompenses de lancement ANANTA',
      ogDescription: 'Codes classés par statut de vérification, préinscription et étapes d’échange.'
    }
  },
  toc: {
    releaseTime: 'Heure et préchargement',
    releaseFaq: 'FAQ sortie',
    evidence: 'Preuves et statut',
    crossFaq: 'FAQ crossplay',
    verification: 'Politique de vérification'
  },
  watchPc: 'Configurations PC Steam finales et détails de préchargement ; voir aussi le <a href="pc-requirements.html">guide de configuration PC</a>.',
  codeUnverified: 'Non vérifié',
  codeNote: 'Code signalé par des canaux tiers. Sans système d’échange actif dans le jeu, il ne peut pas être testé avant le lancement et ne doit pas être considéré comme un code officiel confirmé.',
  prereg: 'Le tableau ci-dessous reprend les objectifs de campagne précédemment signalés. Le total mondial, les récompenses et les dates peuvent varier selon la région ; vérifiez la page officielle de préinscription.',
  release: `
<section class="catblock launch-refresh" data-launch-refresh="release-time">
  <div class="wrap"><div class="prose">
    <h2 id="launch-time">Heure de sortie, préchargement et espace d’installation</h2>
    <div class="note warn"><span class="ntitle">L’heure de la boutique n’est pas forcément l’ouverture des serveurs</span>Lors de notre vérification du 19 décembre 2026, la page PlayStation Store affichait le 15 janvier 2027 à 02:00 UTC. D’autres boutiques ou pages régionales peuvent afficher une heure locale différente, et l’ouverture finale des serveurs n’a pas été confirmée. Le tableau ci-dessous convertit l’affichage PlayStation actuel, sans constituer une annonce de déverrouillage garantie.</div>
    <div class="tblwrap"><table class="dt">
      <thead><tr><th>Fuseau</th><th>Conversion de 02:00 UTC</th></tr></thead>
      <tbody>
        <tr><td><strong>Los Angeles</strong></td><td>14 janv., 18:00 PST</td></tr>
        <tr><td><strong>New York</strong></td><td>14 janv., 21:00 EST</td></tr>
        <tr><td><strong>Londres</strong></td><td>15 janv., 02:00 GMT</td></tr>
        <tr><td><strong>Berlin/Paris</strong></td><td>15 janv., 03:00 CET</td></tr>
        <tr><td><strong>Pékin</strong></td><td>15 janv., 10:00 CST</td></tr>
        <tr><td><strong>Tokyo/Séoul</strong></td><td>15 janv., 11:00 JST/KST</td></tr>
        <tr><td><strong>Sydney</strong></td><td>15 janv., 13:00 AEDT</td></tr>
      </tbody>
    </table></div>
    <h3 id="preload">Préchargement et taille d’installation</h3>
    <div class="tblwrap"><table class="dt">
      <thead><tr><th>Plateforme</th><th>Préchargement</th><th>Téléchargement/espace</th></tr></thead>
      <tbody>
        <tr><td><strong>Steam/lanceur PC officiel</strong></td><td>Aucune date de préchargement sur la page Steam consultée.</td><td>Les champs CPU et GPU Steam restent en TBD. Des sources tiers/TapTap indiquent à titre de référence 40 Go minimum et 100 Go recommandés ; prévoyez de l’espace pour le patch du jour un.</td></tr>
        <tr><td><strong>PS5</strong></td><td>Aucune heure de préchargement sur la page PlayStation.</td><td>Le jeu de base est gratuit et le pack de ravitaillement est optionnel. La page indique une amélioration PS5 Pro et une connexion obligatoire, mais pas la taille finale.</td></tr>
        <tr><td><strong>iPhone/iPad</strong></td><td>Les précommandes App Store peuvent varier selon les régions.</td><td>La taille affichée sur l’App Store peut correspondre au package initial ; les ressources téléchargées au premier lancement et les mises à jour peuvent augmenter la taille finale. Aucune taille iOS finale n’a été confirmée officiellement.</td></tr>
        <tr><td><strong>Android</strong></td><td>La préinscription est possible dans les régions prises en charge ; le préchargement reste inconnu.</td><td>Configuration finale, version Android et taille de téléchargement non publiées.</td></tr>
      </tbody>
    </table></div>
    <p>Matériel et réglages : <a href="pc-requirements.html">configuration PC</a> ; compte et sauvegarde : <a href="crossplay-cross-save.html">suivi cross-save</a> ; récompenses : <a href="../codes.html">codes</a>.</p>
    <p class="launch-sources"><strong>Sources principales :</strong> <a href="https://store.playstation.com/en-us/product/HP7588-PPSA18051_00-0779737801174498" target="_blank" rel="noopener noreferrer">PlayStation Store</a> · <a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam</a> · <a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">Site officiel</a></p>
  </div></div>
</section>
<section id="faq-preview" class="catblock seo-faq" data-launch-refresh="faq">
  <div class="wrap"><div class="sec-head rv"><div><h2>FAQ heure de sortie et préchargement</h2><p>Distinguer heure boutique, annonce serveur et prédictions de préchargement non confirmées.</p></div></div>
    <div class="answers">
      <div class="ans rv"><h3>À quelle heure ANANTA sera-t-il débloqué ?</h3><p>La page PlayStation consultée affiche le 15 janvier 2027 à 02:00 UTC, mais l’ouverture finale des serveurs n’a pas été confirmée. Steam et les boutiques mobiles peuvent afficher d’autres heures régionales.</p></div>
      <div class="ans rv"><h3>Quand le préchargement commence-t-il ?</h3><p>Aucune date officielle n’est disponible. Les prédictions fondées sur d’autres jeux NetEase ne constituent pas une annonce pour ce titre.</p></div>
      <div class="ans rv"><h3>Quelle est la taille du téléchargement ?</h3><p>Les tailles finales PC, PS5 et Android sont inconnues. Le chiffre iOS correspond au package initial ; les repères PC indiquent 40–100 Go, hors éventuelle mise à jour du premier jour.</p></div>
      <div class="ans rv"><h3>La sortie est-elle simultanée le 15 janvier ?</h3><p>Les documents officiels indiquent le 15 janvier sur PC, PS5, iOS et Android, mais les fuseaux peuvent afficher le 14 janvier sur certaines boutiques américaines.</p></div>
      <div class="ans rv"><h3>Le pack de précommande PS5 est-il obligatoire ?</h3><p>Non. Le jeu de base est gratuit ; les packs payants et achats intégrés sont optionnels et n’accordent pas l’accès au jeu ni le déblocage de personnages.</p></div>
    </div>
  </div>
</section>`,
  pc: `
<section class="catblock launch-refresh" data-launch-refresh="pc-launch-checklist">
  <div class="wrap"><div class="prose">
    <h2 id="launch-week-check">Vérifications de compatibilité pour la semaine de lancement</h2>
    <p>Le tableau de configurations reste une référence, pas un benchmark final. Avant d’acheter du matériel ou de conclure sur Steam Deck, vérifiez les statuts suivants.</p>
    <div class="tblwrap"><table class="dt">
      <thead><tr><th>Question</th><th>Statut au 19 décembre 2026</th><th>À revérifier au lancement</th></tr></thead>
      <tbody>
        <tr><td><strong>Config Steam finale</strong></td><td>Steam indique Windows 10/11 64 bits, mais CPU et GPU restent TBD.</td><td>Configuration Steam, notes de pilotes et taille réelle du patch.</td></tr>
        <tr><td><strong>Données TapTap/tests</strong></td><td>Des tiers citent GTX 1060/16 Go/40 Go en minimum et RTX 3080/32 Go/100 Go en recommandé.</td><td>Correspondance avec la version globale et mention explicite d’un SSD.</td></tr>
        <tr><td><strong>DLSS et ray tracing</strong></td><td>Les informations gamescom officielles évoquaient DLSS 4.5 et des images en ray tracing.</td><td>GPU pris en charge, modes de génération d’images et réglages NVIDIA App nécessaires.</td></tr>
        <tr><td><strong>Manettes</strong></td><td>Steam indique un support partiel, les manettes Xbox et DualShock/DualSense en USB.</td><td>Sans fil, affichage des touches, vibrations, gâchettes adaptatives et manettes mobiles.</td></tr>
        <tr><td><strong>Steam Deck/Linux</strong></td><td>Aucune évaluation Steam Deck ni version Linux native confirmée.</td><td>Proton, anti-triche, espace disque et classement Valve.</td></tr>
      </tbody>
    </table></div>
    <p>Sortie et préchargement : <a href="release-date-platforms.html">suivi de sortie</a> ; transfert de compte : <a href="crossplay-cross-save.html">guide cross-save</a>.</p>
    <p class="launch-sources"><strong>Sources principales :</strong> <a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam</a> · <a href="https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/" target="_blank" rel="noopener noreferrer">Annonce NVIDIA DLSS 4.5</a></p>
  </div></div>
</section>
<section id="faq-preview" class="catblock seo-faq" data-launch-refresh="faq">
  <div class="wrap"><div class="sec-head rv"><div><h2>FAQ configuration PC</h2><p>Questions fréquentes sur le matériel, DLSS, manettes et Steam Deck avant le lancement.</p></div></div>
    <div class="answers">
      <div class="ans rv"><h3>Ces configurations sont-elles finales ?</h3><p>Non. Les champs Steam sont incomplets et les valeurs TapTap/tests sont des repères. Le patch du premier jour, les pilotes et les réglages peuvent modifier les performances.</p></div>
      <div class="ans rv"><h3>Un SSD est-il obligatoire ?</h3><p>Les listes de référence consultées ne précisent pas SSD/HDD. Un SSD est recommandé pour le streaming urbain, mais sans mention officielle, il ne faut pas le présenter comme obligatoire.</p></div>
      <div class="ans rv"><h3>Le DLSS 4.5 fonctionne-t-il sur GTX 1060 ?</h3><p>NVIDIA présente DLSS Super Resolution comme une fonction RTX ; il ne faut donc pas attendre de DLSS sur GTX 1060. La génération d’images impose aussi d’autres conditions matérielles.</p></div>
      <div class="ans rv"><h3>ANANTA fonctionnera-t-il sur Steam Deck ?</h3><p>Aucune évaluation Valve n’est disponible. Steam n’affiche que Windows ; Proton, l’anti-triche et le statut Deck devront être vérifiés au lancement.</p></div>
      <div class="ans rv"><h3>Quels réglages tester en premier ?</h3><p>Établissez une base stable, puis comparez séparément l’upscaling, les ombres, la densité de foule, la distance d’affichage, les reflets et la génération d’images. Aucun FPS fiable n’est démontré sur le client final avant les tests.</p></div>
    </div>
  </div>
</section>`,
  cross: `
<section class="catblock launch-refresh" data-launch-refresh="evidence-matrix">
  <div class="wrap"><div class="prose">
    <h2 id="evidence">Matrice des preuves avant lancement</h2>
    <div class="tblwrap"><table class="dt">
      <thead><tr><th>Fonction</th><th>Preuve actuelle</th><th>Ce qu’il faut pour confirmer</th></tr></thead>
      <tbody>
        <tr><td><strong>Cross-save/progression</strong></td><td>Aucune déclaration officielle claire ne confirme le partage des sauvegardes, collections et progrès entre PC, PS5, iOS et Android.</td><td>FAQ officielle de liaison de compte, flux de connexion au lancement, page de transfert ou annonce de plateforme.</td></tr>
        <tr><td><strong>Crossplay</strong></td><td>Steam affiche un tag Cross-Platform Multiplayer, sans détailler les combinaisons, modes ou disponibilité au lancement.</td><td>Options de matchmaking en jeu, documentation multijoueur officielle ou tableau des plateformes.</td></tr>
        <tr><td><strong>Comptes PS5</strong></td><td>Les règles PSN peuvent différer de PC/mobile, mais aucune procédure ANANTA spécifique n’est publiée.</td><td>Guide officiel sur liaison PSN, dissociation, région et propriété des sauvegardes.</td></tr>
        <tr><td><strong>Achats et monnaie</strong></td><td>Les portefeuilles et droits des boutiques peuvent rester séparés ; le partage des achats n’est pas confirmé.</td><td>Conditions officielles sur achats partagés, remboursements et droits par plateforme.</td></tr>
      </tbody>
    </table></div>
    <div class="note warn"><span class="ntitle">Un tag multijoueur ne prouve pas le transfert de sauvegarde</span>La catégorie Steam indique des fonctions en ligne possibles, mais pas le transfert de la progression, des personnages, des skins ou de la monnaie payante.</div>
    <p>Avant de choisir une plateforme : <a href="release-date-platforms.html">suivi de sortie</a> ; récompenses potentiellement limitées : <a href="../codes.html">codes</a>.</p>
    <p class="launch-sources"><strong>Sources principales :</strong> <a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam</a> · <a href="https://store.playstation.com/en-us/product/HP7588-PPSA18051_00-0779737801174498" target="_blank" rel="noopener noreferrer">PlayStation Store</a></p>
  </div></div>
</section>
<section id="faq-preview" class="catblock seo-faq" data-launch-refresh="faq">
  <div class="wrap"><div class="sec-head rv"><div><h2>FAQ cross-save et crossplay</h2><p>Questions de compte et de progression encore ouvertes avant le lancement.</p></div></div>
    <div class="answers">
      <div class="ans rv"><h3>Le cross-save est-il confirmé ?</h3><p>Pas avec une source officielle suffisamment claire à ce jour. Tant qu’une liaison de compte ou le client de lancement ne montre pas la synchronisation, ne supposez pas que PC, PS5 et mobile partagent la progression.</p></div>
      <div class="ans rv"><h3>Le tag Steam Cross-Platform Multiplayer signifie-t-il cross-save ?</h3><p>Non. Il décrit une fonction multijoueur en ligne, et non des sauvegardes, personnages, achats ou progrès de compte partagés.</p></div>
      <div class="ans rv"><h3>La progression PS5 peut-elle aller sur PC ou mobile ?</h3><p>Ce n’est pas confirmé. Les comptes console et les achats de plateforme peuvent imposer des liaisons ou restrictions supplémentaires.</p></div>
      <div class="ans rv"><h3>Comment se préparer sans confirmation ?</h3><p>Utilisez une adresse e-mail durable, évitez les doublons de compte par erreur de région et choisissez la plateforme principale la plus stable. Restez prudent avec la monnaie payante liée à une boutique tant que le partage des achats n’est pas clair.</p></div>
    </div>
  </div>
</section>`,
  codes: `
<section class="catblock launch-refresh" id="verification-policy" data-launch-refresh="codes-policy">
  <div class="wrap"><div class="prose">
    <h2>Politique de vérification des codes</h2>
    <div class="note warn"><span class="ntitle">Aucun test en jeu avant le lancement</span>Au 19 décembre 2026, le client public n’inclut pas encore de système d’échange. Les codes marqués « disponibles » par des sites tiers ne sont donc pas vérifiés officiellement ; ce sont des signalements jusqu’à confirmation officielle ou échange réussi dans le jeu live.</div>
    <p>Un code passe en statut vérifié après un échange réussi dans le jeu en ligne ou une publication sur un canal ANANTA officiel. Expiration, limite régionale, usage unique ou restriction de plateforme peuvent expliquer un échec.</p>
    <p>Heure de sortie et préchargement : <a href="guides/release-date-platforms.html">suivi de sortie</a> ; préinscription sécurisée : <a href="guides/pre-registration.html">guide de préinscription</a>.</p>
  </div></div>
</section>`
};
