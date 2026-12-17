export default {
  'dlss-4-5.html': {
    seoTitle: 'ANANTA y DLSS 4.5: superresolución, generación de fotogramas y PC',
    metaDescription: 'Qué significa el anuncio de DLSS 4.5, Super Resolution, Dynamic Multi Frame Generation y ray tracing en ANANTA; requisitos y benchmarks pendientes.',
    h1: 'DLSS 4.5 en ANANTA: claves del anuncio',
    lede: 'Información oficial del 27 de agosto de 2026 y documentación de NVIDIA, sin cifras inventadas.',
    updatedLabel: 'Publicado: 27/08/2026 · Guía actualizada: 17/12/2026',
    toc: [{id:'answer',label:'Resumen'},{id:'features',label:'Funciones'},{id:'hardware',label:'Hardware'},{id:'settings',label:'Ajustes'},{id:'sources',label:'Fuentes'}],
    body: `
<figure class="figure"><img src="../assets/news-dlss-street.jpg" alt="Escena urbana de ANANTA usada en el anuncio DLSS" loading="lazy"><figcaption>Las calles densas, el tráfico y los reflejos son un caso habitual para la superresolución.</figcaption></figure>
<h2 id="answer">Idea principal</h2>
<p>El sitio oficial de ANANTA anunció el <strong>27 de agosto de 2026</strong> que la versión para PC pasaría de DLSS 4 a <strong>DLSS 4.5</strong>. El texto menciona <strong>Super Resolution</strong> y <strong>Dynamic Multi Frame Generation</strong>, además de una ciudad con efectos de trazado de rayos. No se publicaron FPS específicos para ANANTA, benchmarks por GPU ni requisitos finales.</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>Punto</th><th>Anuncio</th><th>Pendiente</th></tr></thead><tbody>
<tr><td><b>Versión</b></td><td>DLSS 4.5.</td><td>Implementación final en la compilación de lanzamiento.</td></tr>
<tr><td><b>Super Resolution</b></td><td>Mencionada.</td><td>Modos de calidad y resolución interna.</td></tr>
<tr><td><b>Generación de fotogramas</b></td><td>Dynamic Multi Frame Generation.</td><td>GPU compatibles, multiplicadores e interruptor en el juego.</td></tr>
<tr><td><b>Ray tracing</b></td><td>Efectos descritos.</td><td>Lista de efectos y preajustes.</td></tr></tbody></table></div>
<figure class="figure"><img src="../assets/news-dlss-skyline.jpg" alt="Skyline de ANANTA en el anuncio técnico" loading="lazy"><figcaption>La densidad geométrica y la iluminación urbana pueden aumentar la carga gráfica.</figcaption></figure>
<h2 id="features">Diferencias entre tecnologías</h2>
<h3>Super Resolution</h3><p>Renderiza a una resolución interna menor y reconstruye la imagen por IA hacia la resolución de salida. El resultado depende del modo de calidad y de la integración del estudio.</p>
<h3>Dynamic Multi Frame Generation</h3><p>Inserta fotogramas generados entre los renderizados y ajusta el multiplicador según la carga. Más FPS mostrados no garantizan por sí solos menor latencia ni estabilidad visual en giros rápidos.</p>
<h3>Ray tracing</h3><p>Puede mejorar reflejos, sombras e iluminación, pero aumenta el coste de GPU. Los efectos concretos en ANANTA no se detallaron.</p>
<h2 id="hardware">GPU y requisitos de PC</h2>
<p>NVIDIA describe DLSS Super Resolution como una función para RTX. La sustitución Dynamic MFG mediante NVIDIA App se explica para tarjetas RTX 50. El alcance de la implementación nativa de ANANTA no está confirmado. CPU, memoria y transmisión de la ciudad siguen siendo cuellos de botella independientes. Ver la <a href="../guides/pc-requirements.html">guía de PC</a>.</p>
<h2 id="settings">Preparación antes del lanzamiento</h2>
<ol><li>No comprar una GPU solo por este anuncio.</li><li>Medir FPS medios, 1% Low y frame times sin generación de fotogramas.</li><li>Comparar por separado resolución, modo DLSS, ray tracing, densidad de multitudes y generación.</li><li>Revisar latencia de control y fluidez al mover la cámara.</li><li>Mantener drivers y NVIDIA App actualizados.</li></ol>
<p>Fechas y plataformas en la <a href="../guides/release-date-platforms.html">guía de lanzamiento</a>; recompensas en la de <a href="../guides/pre-registration.html">preregistro</a>.</p>
<h2 id="sources">Fuentes</h2>
<ul><li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">Anuncio oficial DLSS 4.5</a></li><li><a href="https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/" target="_blank" rel="noopener noreferrer">NVIDIA Gamescom 2026</a></li><li><a href="https://www.nvidia.com/en-us/geforce/news/nvidia-app-dlss-4-5-dynamic-multi-frame-generation-available-now/" target="_blank" rel="noopener noreferrer">Dynamic MFG de NVIDIA</a></li><li><a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam</a></li></ul>
`,
    faqTitle: 'FAQ de DLSS 4.5',
    faqSubtitle: 'Qué está confirmado y qué procede de descripciones generales de NVIDIA.',
    faqs: [
      {q:'¿ANANTA tendrá DLSS 4.5?',a:'El anuncio oficial del 27 de agosto de 2026 cita DLSS 4.5, Super Resolution y Dynamic Multi Frame Generation.'},
      {q:'¿Cuántos FPS mejora?',a:'No hay cifras específicas para ANANTA; dependerá de GPU, resolución, ajustes, ray tracing y CPU.'},
      {q:'¿Qué GPU admiten Dynamic MFG?',a:'La sustitución de NVIDIA App se describe para RTX 50; el soporte nativo del juego está por confirmar.'},
      {q:'¿Habrá ray tracing?',a:'El anuncio describe efectos de trazado de rayos, pero no detalla funciones ni preajustes.'},
      {q:'¿Los requisitos de sitios externos son oficiales?',a:'No; prevalecerán Steam y el cliente oficial.'}
    ]
  },
  'official-character-roster.html': {
    seoTitle: '¿Habrá gacha de personajes en ANANTA? Desbloqueo y pagos',
    metaDescription: 'El productor Ash explica por qué los personajes jugables no deberían depender de un gacha aleatorio. Skins, posibles compras y sistemas no confirmados.',
    h1: 'Gacha de personajes en ANANTA: explicación del modelo',
    lede: 'Entrevistas de septiembre de 2025 sobre obtención de personajes y monetización cosmética.',
    updatedLabel: 'Guía actualizada: 17/12/2026 · Entrevistas: septiembre de 2025',
    toc: [{id:'answer',label:'Respuesta'},{id:'why',label:'Motivos'},{id:'shop',label:'Compras'},{id:'cast',label:'Personajes'},{id:'open',label:'Pendiente'},{id:'sources',label:'Fuentes'}],
    body: `
<figure class="figure"><img src="../assets/guide-gacha.webp" alt="Imagen explicativa sobre gacha y monetización" loading="lazy"><figcaption>Conviene separar la obtención de personajes de las compras cosméticas.</figcaption></figure>
<h2 id="answer">La dirección declarada evita el gacha de personajes</h2>
<p>En entrevistas de septiembre de 2025, el productor Ash explicó que los personajes jugables no deberían quedar bloqueados tras un gacha aleatorio. El eje de ANANTA es vivir la vida de varios personajes en la ciudad y cambiar entre ellos con libertad; un sistema de extracción aleatoria entraría en conflicto con esa propuesta.</p>
<p>Es una declaración de desarrollo previa al lanzamiento, no una garantía permanente para todas las temporadas del servicio. Las misiones concretas y el modelo futuro pueden cambiar.</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>Tema</th><th>Declaraciones</th><th>Ver en la versión final</th></tr></thead><tbody>
<tr><td><b>Personajes</b></td><td>Vías alternativas al gacha, vinculadas a la historia y la vida de cada personaje.</td><td>Misiones, reputación, afinidad o tareas secundarias.</td></tr>
<tr><td><b>Acceso</b></td><td>Gameplay básico gratuito.</td><td>Fichas de tienda y normas regionales.</td></tr>
<tr><td><b>Cosmética</b></td><td>Skins y contenido limitado como posibles compras.</td><td>Precios, lotes y duración.</td></tr>
<tr><td><b>Viviendas y vehículos</b></td><td>Personalización normal con moneda del juego y contenido especial separado.</td><td>No todo será gratuito.</td></tr></tbody></table></div>
<h2 id="why">Por qué encaja con el concepto</h2>
<p>Ash comparó el juego con la posibilidad de vivir varias vidas. La prensa destaca profesiones, cambio de perspectiva, actividades urbanas e historias por personaje. Que no haya gacha no significa que todos estén desbloqueados desde el inicio: la historia, misiones secundarias, reputación o afinidad pueden seguir siendo requisitos. Véase la <a href="../guides/gacha-monetization.html">guía de monetización</a>.</p>
<h2 id="shop">Compras mencionadas y especulación</h2>
<ul><li><strong>Skins de personaje:</strong> opción cosmética mencionada explícitamente.</li><li><strong>Trajes limitados:</strong> posibles, incluso colaboraciones, aunque no se confirmaron acuerdos concretos.</li><li><strong>Viviendas y vehículos:</strong> personalización estándar con moneda del juego y versiones especiales de pago según lo relatado.</li><li><strong>Gacha de armas o pase de batalla:</strong> no confirmados en estas entrevistas.</li></ul>
<div class="note warn"><span class="ntitle">No extrapolar</span>Una mención a skins no confirma gacha de armas, gacha de vehículos, objetos comerciables ni mejoras de pago de poder. Esos sistemas siguen sin confirmarse hasta la tienda oficial.</div>
<h2 id="cast">Fichas disponibles</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>Personaje</th><th>Rol mostrado</th><th>Ficha</th></tr></thead><tbody>
<tr><td><img src="../assets/captain.webp" alt="" loading="lazy" width="56" height="56"> <b>Captain</b></td><td>Figura central del ACD, con versiones masculina y femenina.</td><td><a href="../characters/captain.html">Captain</a> · <a href="../characters/captain-female.html">versión femenina</a></td></tr>
<tr><td><img src="../assets/taffy.webp" alt="" loading="lazy" width="56" height="56"> <b>Taffy</b></td><td>Repartos de Cat Express en moto.</td><td><a href="../characters/taffy.html">Taffy</a></td></tr>
<tr><td><img src="../assets/richie.webp" alt="" loading="lazy" width="56" height="56"> <b>Richie</b></td><td>Investigación, controles y arrestos.</td><td><a href="../characters/richie.html">Richie</a></td></tr>
<tr><td><img src="../assets/seymour.webp" alt="" loading="lazy" width="56" height="56"> <b>Seymour</b></td><td>Vigilancia y acceso a información.</td><td><a href="../characters/seymour.html">Seymour</a></td></tr>
</tbody></table></div>
<p>La lista completa está en la <a href="../characters.html">base de personajes</a>. El <a href="../tools.html">creador de equipos</a> es una herramienta de fans, no un gacha oficial.</p>
<h2 id="sources">Fuentes</h2>
<ul><li><a href="https://automaton-media.com/en/news/locking-characters-behind-gacha-would-have-clashed-with-anantas-intended-playstyle-and-high-degree-of-freedom-producer-explains/" target="_blank" rel="noopener noreferrer">Automaton West</a></li><li><a href="https://www.famitsu.com/article/202509/54007" target="_blank" rel="noopener noreferrer">Famitsu</a></li><li><a href="https://www.4gamer.net/games/731/G073164/20250927042/" target="_blank" rel="noopener noreferrer">4Gamer</a></li><li><a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">Sitio oficial</a></li></ul>
`,
    faqTitle: 'FAQ de gacha y desbloqueo',
    faqSubtitle: 'Declaraciones de entrevista, no garantía de la tienda final.',
    faqs: [
      {q:'¿Habrá gacha de personajes?',a:'El productor expuso la intención de no bloquearlos mediante extracciones aleatorias y ofrecer vías alternativas.'},
      {q:'¿Cómo se desbloquean?',a:'Mediante contenido vinculado a la historia y la vida de los personajes; las condiciones exactas están pendientes.'},
      {q:'¿El juego es gratuito?',a:'El gameplay básico se describió como gratuito, con posibles cosméticos y contenido limitado de pago.'},
      {q:'¿Qué se podría comprar?',a:'Skins, trajes limitados y contenidos especiales de vivienda o vehículos.'},
      {q:'¿Se confirmó gacha de armas o vehículos?',a:'No en las entrevistas citadas.'}
    ]
  },
  'key-visual-city.html': {
    seoTitle: 'Ciudades de ANANTA: Nova, Chongxiao y lectura del key visual',
    metaDescription: 'Qué muestra el key visual y qué no demuestra: Nova como metrópolis costera, Chongxiao como segunda ciudad, profesiones, vehículos y mapa.',
    h1: 'Nova, Chongxiao y el key visual de ANANTA',
    lede: 'Los materiales oficiales sirven para presentar el mundo, pero no son un mapa exacto de coleccionables.',
    updatedLabel: 'Guía actualizada: 17/12/2026 · Materiales urbanos oficiales de 2026',
    toc: [{id:'visual',label:'Imagen'},{id:'cities',label:'Ciudades'},{id:'activities',label:'Actividades'},{id:'tools',label:'Herramientas'},{id:'sources',label:'Fuentes'}],
    body: `
<figure class="figure"><img src="../assets/kv.webp" alt="Key visual de ANANTA con personajes y ciudad" loading="lazy"><figcaption>Es una ilustración promocional, no un mapa oficial con posiciones de coleccionables.</figcaption></figure>
<h2 id="visual">Qué muestra la imagen</h2>
<p>El key visual reúne personajes principales, arquitectura moderna, vehículos, vida urbana y amenazas sobrenaturales. Ayuda a entender la dirección artística, pero no prueba que todos los edificios sean visitables ni clasifica la fuerza de los personajes.</p>
<h2 id="cities">Nova y Chongxiao</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>Ciudad</th><th>Descripción oficial</th><th>Sin precisar</th></tr></thead><tbody>
<tr><td><b>Nova</b></td><td>Metrópolis costera moderna de los primeros vídeos, con centro, tráfico, tiendas y la trama del ACD.</td><td>Número de distritos, tamaño del mapa y edificios accesibles.</td></tr>
<tr><td><b>Chongxiao</b></td><td>Segunda gran ciudad con arquitectura de inspiración china, calles antiguas y zonas naturales.</td><td>Nombres de distritos, orden de desbloqueo y límites de carga.</td></tr></tbody></table></div>
<figure class="figure"><img src="../assets/city-nova.webp" alt="Ilustración de Nova" loading="lazy"><figcaption>Nova destaca por el tráfico denso, los rascacielos y la infraestructura moderna.</figcaption></figure>
<figure class="figure"><img src="../assets/city-chongxiao-wide.webp" alt="Vista amplia de Chongxiao" loading="lazy"><figcaption>Chongxiao aporta paisajes históricos y naturales.</figcaption></figure>
<p>El anuncio DLSS describe recorridos desde Chongxiao hasta Nova por calles animadas, callejones ocultos, barrios antiguos y zonas de té. Una sola imagen no permite enumerar todos los distritos.</p>
<h2 id="activities">Profesiones y exploración</h2>
<ul><li>Repartos en moto con Taffy.</li><li>Controles, persecuciones y arrestos con Richie.</li><li>Vigilancia y acceso a datos con Seymour.</li><li>Vehículos y desplazamiento urbano.</li></ul>
<p>Los sistemas están en la <a href="../guides/gameplay-systems.html">guía de gameplay</a>; el vídeo de diciembre, en el <a href="overview-trailer.html">artículo del tráiler</a>.</p>
<h2 id="tools">Mapa, vehículos y equipos</h2>
<p>El <a href="../map.html">mapa interactivo</a> incorporará marcadores verificados de misiones, tiendas y coleccionables. La base de <a href="../vehicles.html">vehículos</a>, las <a href="../characters.html">fichas de personajes</a> y el <a href="../tools.html">creador de equipos</a> ayudan a planificar. Las reglas de atributos de esta última herramienta son un concepto de fans, no datos oficiales.</p>
<h2 id="sources">Fuentes</h2>
<ul><li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">Anuncio DLSS con descripción urbana</a></li><li><a href="https://www.gamespress.com/en-GB/ANANTA-the-Highly-Anticipated-Urban-Open-World-RPG-Announces-January-1" target="_blank" rel="noopener noreferrer">Games Press sobre Chongxiao</a></li><li><a href="https://blog.playstation.com/2026/12/07/ananta-launches-on-ps5-january-15-2027-new-gameplay-revealed/" target="_blank" rel="noopener noreferrer">PlayStation.Blog</a></li></ul>
`,
    faqTitle: 'FAQ de ciudades y key visual',
    faqSubtitle: 'Nova, Chongxiao y límites de las imágenes promocionales.',
    faqs: [
      {q:'¿Qué ciudades aparecen?',a:'Los materiales oficiales presentan Nova como metrópolis costera moderna y Chongxiao como segunda gran ciudad.'},
      {q:'¿El key visual es un mapa?',a:'No: es una ilustración promocional sin fronteras de distritos ni posiciones de coleccionables.'},
      {q:'¿Qué se puede hacer en la ciudad?',a:'Repartos, trabajo policial, vigilancia, conducción, misiones de historia y combate.'},
      {q:'¿Chongxiao es solo un barrio antiguo?',a:'No; se describe como una gran ciudad con calles antiguas, arquitectura y zonas naturales.'},
      {q:'¿Dónde consultar posiciones exactas?',a:'En el mapa interactivo verificado del sitio, contrastado con anuncios oficiales.'}
    ]
  }
};
