export default {
  'dlss-4-5.html': {
    seoTitle: 'ANANTA et DLSS 4.5 : super résolution, génération d’images et PC',
    metaDescription: 'Annonce DLSS 4.5, Super Resolution, Dynamic Multi Frame Generation et ray tracing pour ANANTA, avec les questions encore ouvertes sur les configurations.',
    h1: 'DLSS 4.5 dans ANANTA : ce que dit l’annonce',
    lede: 'Les informations officielles du 27 août 2026 et les documents NVIDIA, sans benchmark inventé.',
    updatedLabel: 'Publié : 27/08/2026 · Guide mis à jour : 17/12/2026',
    toc: [{id:'answer',label:'Résumé'},{id:'features',label:'Fonctions'},{id:'hardware',label:'Matériel'},{id:'settings',label:'Réglages'},{id:'sources',label:'Sources'}],
    body: `
<figure class="figure"><img src="../assets/news-dlss-street.jpg" alt="Scène de rue d’ANANTA utilisée pour l’annonce DLSS" loading="lazy"><figcaption>Les rues denses, la circulation et les reflets sont des situations où la super résolution peut réduire la charge GPU.</figcaption></figure>
<h2 id="answer">L’essentiel</h2>
<p>Le site officiel d’ANANTA a annoncé le <strong>27 août 2026</strong> que la version PC passerait du DLSS 4 au <strong>DLSS 4.5</strong>. Le texte cite <strong>Super Resolution</strong> et <strong>Dynamic Multi Frame Generation</strong>, ainsi qu’un monde avec effets de ray tracing. En revanche, aucun gain FPS propre à ANANTA, aucun benchmark par carte graphique et aucune configuration minimale finale n’ont été publiés.</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>Point</th><th>Annonce</th><th>En attente</th></tr></thead><tbody>
<tr><td><b>Version DLSS</b></td><td>4.5.</td><td>Implémentation finale dans la build de sortie.</td></tr>
<tr><td><b>Super Resolution</b></td><td>Mentionnée.</td><td>Modes qualité et résolution interne.</td></tr>
<tr><td><b>Génération d’images</b></td><td>Dynamic Multi Frame Generation.</td><td>GPU concernés, multiplicateurs et option en jeu.</td></tr>
<tr><td><b>Ray tracing</b></td><td>Effets décrits.</td><td>Effets précis et préréglages.</td></tr></tbody></table></div>
<figure class="figure"><img src="../assets/news-dlss-skyline.jpg" alt="Skyline d’ANANTA dans l’annonce DLSS" loading="lazy"><figcaption>La densité géométrique et les lumières de la ville peuvent augmenter la charge graphique.</figcaption></figure>
<h2 id="features">Comprendre les technologies</h2>
<h3>Super Resolution</h3><p>L’image est calculée à une résolution interne plus basse puis reconstruite par IA vers la résolution d’affichage. Le gain dépend du mode qualité et de l’intégration par le studio.</p>
<h3>Dynamic Multi Frame Generation</h3><p>Des images générées sont insérées entre les images rendues classiquement, avec un multiplicateur dynamique. Un compteur FPS plus élevé ne garantit pas à lui seul une meilleure latence ou une stabilité visuelle parfaite lors des rotations rapides.</p>
<h3>Ray tracing</h3><p>Les reflets, ombres ou calculs de lumière peuvent être plus réalistes, mais leur coût GPU augmente. Le détail des effets d’ANANTA reste inconnu.</p>
<h2 id="hardware">GPU et configuration PC</h2>
<p>NVIDIA décrit la Super Resolution DLSS comme une fonction RTX. Le remplacement Dynamic MFG via NVIDIA App est présenté pour les cartes RTX 50. Le périmètre de l’implémentation native d’ANANTA n’est pas confirmé. Le CPU, la mémoire et le streaming de la ville restent des facteurs séparés. Voir le <a href="../guides/pc-requirements.html">guide configuration PC</a>.</p>
<h2 id="settings">Préparer la sortie</h2>
<ol><li>Ne pas acheter de GPU uniquement d’après cette annonce.</li><li>Mesurer FPS moyens, 1 % Low et frame times sans génération d’images.</li><li>Comparer séparément résolution, mode DLSS, ray tracing, densité de foule et génération d’images.</li><li>Vérifier la latence de contrôle et la fluidité en mouvement.</li><li>Mettre à jour les pilotes et NVIDIA App.</li></ol>
<p>La date et les plateformes sont dans le <a href="../guides/release-date-platforms.html">guide de sortie</a>, les récompenses dans le <a href="../guides/pre-registration.html">guide de préinscription</a>.</p>
<h2 id="sources">Sources</h2>
<ul><li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">Annonce officielle DLSS 4.5</a></li><li><a href="https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/" target="_blank" rel="noopener noreferrer">NVIDIA Gamescom 2026</a></li><li><a href="https://www.nvidia.com/en-us/geforce/news/nvidia-app-dlss-4-5-dynamic-multi-frame-generation-available-now/" target="_blank" rel="noopener noreferrer">NVIDIA Dynamic MFG</a></li><li><a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam</a></li></ul>
`,
    faqTitle: 'FAQ DLSS 4.5',
    faqSubtitle: 'Ce qui est confirmé et ce qui relève des caractéristiques générales de NVIDIA.',
    faqs: [
      {q:'ANANTA prend-il en charge DLSS 4.5 ?',a:'L’annonce officielle du 27 août 2026 cite DLSS 4.5, Super Resolution et Dynamic Multi Frame Generation.'},
      {q:'Quel gain FPS attendre ?',a:'Aucun chiffre propre à ANANTA n’a été publié ; cela dépendra du GPU, de la résolution, des réglages et du CPU.'},
      {q:'Quelles GPU prennent en charge Dynamic MFG ?',a:'Le remplacement NVIDIA App est décrit pour les RTX 50 ; le support natif dans ANANTA reste à confirmer.'},
      {q:'Y aura-t-il du ray tracing ?',a:'L’annonce décrit des effets de ray tracing, sans en détailler la liste ni les préréglages.'},
      {q:'Les configurations trouvées sur des sites tiers sont-elles officielles ?',a:'Non, il faut attendre Steam ou le client officiel.'}
    ]
  },
  'official-character-roster.html': {
    seoTitle: 'Y aura-t-il un gacha de personnages dans ANANTA ? Déblocage et paiements',
    metaDescription: 'Le producteur Ash explique pourquoi les personnages jouables ne doivent pas être bloqués par un gacha. Skins, monétisation possible et points non confirmés.',
    h1: 'Gacha de personnages dans ANANTA : ce que disent les développeurs',
    lede: 'Synthèse des interviews de septembre 2025 sur l’acquisition des personnages et les achats cosmétiques.',
    updatedLabel: 'Guide mis à jour : 17/12/2026 · Interviews : septembre 2025',
    toc: [{id:'answer',label:'Réponse'},{id:'why',label:'Raisons'},{id:'shop',label:'Achats'},{id:'cast',label:'Personnages'},{id:'open',label:'Incertain'},{id:'sources',label:'Sources'}],
    body: `
<figure class="figure"><img src="../assets/guide-gacha.webp" alt="Image explicative sur le gacha et la monétisation" loading="lazy"><figcaption>Il faut distinguer l’acquisition des personnages et les achats cosmétiques.</figcaption></figure>
<h2 id="answer">Pas de gacha de personnages selon le producteur</h2>
<p>Dans des interviews de septembre 2025, le producteur Ash a expliqué que les personnages jouables ne devraient pas être enfermés derrière un gacha aléatoire. Le cœur d’ANANTA est de vivre la vie de plusieurs personnages dans la ville et de changer librement de point de vue ; un système de tirage aléatoire entrerait en contradiction avec cette liberté.</p>
<p>C’est une orientation de développement antérieure à la sortie, pas une garantie éternelle pour toutes les saisons du jeu en service. Les quêtes exactes et le modèle futur peuvent évoluer.</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>Sujet</th><th>Propos rapportés</th><th>À vérifier</th></tr></thead><tbody>
<tr><td><b>Personnages</b></td><td>Des moyens alternatifs au gacha, liés à l’histoire et à la vie des personnages.</td><td>Quêtes, réputation, affinité ou missions secondaires.</td></tr>
<tr><td><b>Accès au jeu</b></td><td>Gameplay de base gratuit.</td><td>Pages de store et règles régionales.</td></tr>
<tr><td><b>Cosmétiques</b></td><td>Skins et contenus limités comme achats possibles.</td><td>Prix, lots et durées de vente.</td></tr>
<tr><td><b>Logements et véhicules</b></td><td>Personnalisation normale en monnaie de jeu, contenus spéciaux séparés.</td><td>Tout n’est pas forcément gratuit.</td></tr></tbody></table></div>
<h2 id="why">Pourquoi ce choix correspond au concept</h2>
<p>Ash comparait le jeu à la possibilité de vivre plusieurs vies. Les médias citent les métiers, les changements de perspective, les activités urbaines et les histoires par personnage. L’absence de gacha ne signifie toutefois pas que tous les héros sont débloqués dès le départ : progression principale, quêtes secondaires, réputation ou affinité peuvent rester nécessaires. Voir le <a href="../guides/gacha-monetization.html">guide monétisation</a>.</p>
<h2 id="shop">Achats mentionnés et spéculations</h2>
<ul><li><strong>Skins de personnages :</strong> option cosmétique explicitement évoquée.</li><li><strong>Tenue limitées :</strong> possibles, y compris en collaboration, sans partenariat confirmé ici.</li><li><strong>Logements et véhicules :</strong> personnalisation standard en monnaie de jeu et versions spéciales payantes selon les propos rapportés.</li><li><strong>Gacha d’armes ou passe de combat :</strong> non confirmés dans ces interviews.</li></ul>
<div class="note warn"><span class="ntitle">Éviter les conclusions excessives</span>Une phrase sur les skins ne confirme pas un gacha d’armes, un gacha de véhicules, des objets échangeables ou des améliorations payantes de puissance. Ces systèmes restent des spéculations tant que la boutique officielle n’est pas publiée.</div>
<h2 id="cast">Fiches déjà disponibles</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>Personnage</th><th>Rôle montré</th><th>Fiche</th></tr></thead><tbody>
<tr><td><img src="../assets/captain.webp" alt="" loading="lazy" width="56" height="56"> <b>Captain</b></td><td>Figure centrale de l’ACD, versions masculine et féminine.</td><td><a href="../characters/captain.html">Captain</a> · <a href="../characters/captain-female.html">version féminine</a></td></tr>
<tr><td><img src="../assets/taffy.webp" alt="" loading="lazy" width="56" height="56"> <b>Taffy</b></td><td>Livraisons Cat Express à moto.</td><td><a href="../characters/taffy.html">Taffy</a></td></tr>
<tr><td><img src="../assets/richie.webp" alt="" loading="lazy" width="56" height="56"> <b>Richie</b></td><td>Enquêtes, contrôles et arrestations.</td><td><a href="../characters/richie.html">Richie</a></td></tr>
<tr><td><img src="../assets/seymour.webp" alt="" loading="lazy" width="56" height="56"> <b>Seymour</b></td><td>Surveillance et accès aux informations.</td><td><a href="../characters/seymour.html">Seymour</a></td></tr>
</tbody></table></div>
<p>La liste complète est dans la <a href="../characters.html">base de personnages</a>. Le <a href="../tools.html">créateur d’équipe</a> est un outil de fans, pas une bannière d’invocation officielle.</p>
<h2 id="sources">Sources</h2>
<ul><li><a href="https://automaton-media.com/en/news/locking-characters-behind-gacha-would-have-clashed-with-anantas-intended-playstyle-and-high-degree-of-freedom-producer-explains/" target="_blank" rel="noopener noreferrer">Automaton West</a></li><li><a href="https://www.famitsu.com/article/202509/54007" target="_blank" rel="noopener noreferrer">Famitsu</a></li><li><a href="https://www.4gamer.net/games/731/G073164/20250927042/" target="_blank" rel="noopener noreferrer">4Gamer</a></li><li><a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">Site officiel</a></li></ul>
`,
    faqTitle: 'FAQ gacha et déblocage',
    faqSubtitle: 'Des propos d’interview, non une garantie de la boutique finale.',
    faqs: [
      {q:'Y aura-t-il un gacha de personnages ?',a:'Le producteur a présenté une orientation visant à ne pas bloquer les personnages derrière des tirages aléatoires.'},
      {q:'Comment les personnages seront-ils débloqués ?',a:'Par des moyens liés à l’histoire et à la vie des personnages, mais les conditions exactes restent inconnues.'},
      {q:'Le jeu est-il gratuit ?',a:'Le gameplay de base a été décrit comme gratuit, avec des cosmétiques et contenus limités potentiellement payants.'},
      {q:'Que pourrait-on acheter ?',a:'Des skins, tenues limitées et contenus spéciaux de logement ou de véhicules ont été évoqués.'},
      {q:'Un gacha d’armes ou de véhicules est-il confirmé ?',a:'Non, pas dans les interviews citées.'}
    ]
  },
  'key-visual-city.html': {
    seoTitle: 'Villes d’ANANTA : Nova, Chongxiao et lecture du key visual',
    metaDescription: 'Ce que montre le key visual et ce qu’il ne prouve pas : Nova, Chongxiao, métiers, véhicules et outils de carte.',
    h1: 'Nova, Chongxiao et le key visual d’ANANTA',
    lede: 'Les visuels officiels servent à présenter le monde ; ils ne constituent pas une carte précise des collectibles.',
    updatedLabel: 'Guide mis à jour : 17/12/2026 · Matériaux urbains officiels 2026',
    toc: [{id:'visual',label:'Key visual'},{id:'cities',label:'Villes'},{id:'activities',label:'Activités'},{id:'tools',label:'Outils'},{id:'sources',label:'Sources'}],
    body: `
<figure class="figure"><img src="../assets/kv.webp" alt="Key visual d’ANANTA avec personnages et ville" loading="lazy"><figcaption>Le key visual est une illustration promotionnelle, pas une carte officielle avec positions de collectibles.</figcaption></figure>
<h2 id="visual">Ce que montre l’illustration</h2>
<p>Le key visual rassemble les personnages principaux, l’architecture moderne, les véhicules, la vie urbaine et les menaces surnaturelles. Il aide à comprendre la direction artistique, mais ne prouve pas que chaque bâtiment soit visitable et ne classe pas les personnages par puissance.</p>
<h2 id="cities">Nova et Chongxiao</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>Ville</th><th>Présentation officielle</th><th>Non précisé</th></tr></thead><tbody>
<tr><td><b>Nova</b></td><td>Métropole côtière moderne des premières vidéos, avec centre-ville, circulation, boutiques et intrigue de l’ACD.</td><td>Nombre de quartiers, taille de carte, bâtiments accessibles.</td></tr>
<tr><td><b>Chongxiao</b></td><td>Deuxième grande ville avec architecture d’inspiration chinoise, rues anciennes et zones naturelles.</td><td>Noms des quartiers, ordre de déblocage, limites de chargement.</td></tr></tbody></table></div>
<figure class="figure"><img src="../assets/city-nova.webp" alt="Illustration de Nova" loading="lazy"><figcaption>Nova met en avant la densité urbaine, les véhicules et les infrastructures modernes.</figcaption></figure>
<figure class="figure"><img src="../assets/city-chongxiao-wide.webp" alt="Large illustration de Chongxiao" loading="lazy"><figcaption>Chongxiao ajoute des paysages historiques et naturels.</figcaption></figure>
<p>L’annonce DLSS décrit des trajets de Chongxiao à Nova entre rues animées, ruelles cachées, vieux quartiers et zones de thé. Une seule image ne permet pas d’en dresser la liste complète.</p>
<h2 id="activities">Métiers et exploration</h2>
<ul><li>Livraisons à moto avec Taffy.</li><li>Contrôles, poursuites et arrestations avec Richie.</li><li>Surveillance et accès aux données avec Seymour.</li><li>Véhicules et déplacements urbains.</li></ul>
<p>Les systèmes sont dans le <a href="../guides/gameplay-systems.html">guide gameplay</a> et la vidéo de décembre dans l’<a href="overview-trailer.html">article dédié</a>.</p>
<h2 id="tools">Carte, véhicules et équipe</h2>
<p>La <a href="../map.html">carte interactive</a> a vocation à recevoir des marqueurs vérifiés pour les missions, boutiques et collectibles. La base des <a href="../vehicles.html">véhicules</a>, les <a href="../characters.html">fiches personnages</a> et le <a href="../tools.html">créateur d’équipe</a> complètent la préparation. Les règles d’attributs de l’outil d’équipe sont un concept de fans, pas des données officielles.</p>
<h2 id="sources">Sources</h2>
<ul><li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">Annonce DLSS décrivant les villes</a></li><li><a href="https://www.gamespress.com/en-GB/ANANTA-the-Highly-Anticipated-Urban-Open-World-RPG-Announces-January-1" target="_blank" rel="noopener noreferrer">Games Press sur Chongxiao</a></li><li><a href="https://blog.playstation.com/2026/12/07/ananta-launches-on-ps5-january-15-2027-new-gameplay-revealed/" target="_blank" rel="noopener noreferrer">PlayStation.Blog</a></li></ul>
`,
    faqTitle: 'FAQ villes et key visual',
    faqSubtitle: 'Nova, Chongxiao et limites des illustrations promotionnelles.',
    faqs: [
      {q:'Quelles villes apparaissent dans le key visual ?',a:'Les matériaux officiels présentent principalement Nova, métropole côtière moderne, et Chongxiao, seconde grande ville.'},
      {q:'Le key visual est-il une carte ?',a:'Non, c’est une illustration promotionnelle sans frontières de quartiers ni positions de collectibles.'},
      {q:'Que peut-on faire en ville ?',a:'Livraisons, police, surveillance, trajets en véhicule, missions et combats ont été montrés.'},
      {q:'Chongxiao est-il seulement un vieux quartier ?',a:'Non, il est décrit comme une grande ville comprenant des rues anciennes, de l’architecture et des zones naturelles.'},
      {q:'Où trouver des positions de carte précises ?',a:'Sur la carte interactive du site après vérification, en croisant avec les annonces officielles.'}
    ]
  }
};
