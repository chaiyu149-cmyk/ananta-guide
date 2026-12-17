export default {
  'dlss-4-5.html': {
    seoTitle: 'ANANTA e DLSS 4.5: super-resolução, geração de quadros e PC',
    metaDescription: 'O anúncio de DLSS 4.5, Super Resolution, Dynamic Multi Frame Generation e ray tracing em ANANTA, além de requisitos e benchmarks pendentes.',
    h1: 'DLSS 4.5 em ANANTA: o que significa o anúncio',
    lede: 'Informações oficiais de 27 de agosto de 2026 e documentação da NVIDIA, sem números inventados.',
    updatedLabel: 'Publicado: 27/08/2026 · Guia atualizado: 17/12/2026',
    toc: [{id:'answer',label:'Resumo'},{id:'features',label:'Recursos'},{id:'hardware',label:'Hardware'},{id:'settings',label:'Ajustes'},{id:'sources',label:'Fontes'}],
    body: `
<figure class="figure"><img src="../assets/news-dlss-street.jpg" alt="Cena de rua de ANANTA usada no anúncio DLSS" loading="lazy"><figcaption>Ruas densas, tráfego e reflexos são casos típicos para super-resolução.</figcaption></figure>
<h2 id="answer">Resumo</h2>
<p>O site oficial de ANANTA anunciou em <strong>27 de agosto de 2026</strong> que a versão para PC passaria do DLSS 4 para o <strong>DLSS 4.5</strong>. O texto cita <strong>Super Resolution</strong> e <strong>Dynamic Multi Frame Generation</strong>, além de uma cidade com efeitos de ray tracing. Não foram publicados FPS específico para ANANTA, benchmarks por GPU ou requisitos finais.</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>Ponto</th><th>Anúncio</th><th>Pendente</th></tr></thead><tbody>
<tr><td><b>Versão</b></td><td>DLSS 4.5.</td><td>Implementação final na build de lançamento.</td></tr>
<tr><td><b>Super Resolution</b></td><td>Mencionada.</td><td>Modos de qualidade e resolução interna.</td></tr>
<tr><td><b>Geração de quadros</b></td><td>Dynamic Multi Frame Generation.</td><td>GPUs, multiplicadores e opção no jogo.</td></tr>
<tr><td><b>Ray tracing</b></td><td>Efeitos descritos.</td><td>Lista de efeitos e predefinições.</td></tr></tbody></table></div>
<figure class="figure"><img src="../assets/news-dlss-skyline.jpg" alt="Skyline de ANANTA no anúncio técnico" loading="lazy"><figcaption>A densidade geométrica e a iluminação urbana podem aumentar a carga gráfica.</figcaption></figure>
<h2 id="features">Tecnologias</h2>
<h3>Super Resolution</h3><p>Renderiza em resolução interna menor e reconstrói a imagem por IA até a resolução de saída. O resultado depende do modo de qualidade e da integração do estúdio.</p>
<h3>Dynamic Multi Frame Generation</h3><p>Insere quadros gerados entre os renderizados e ajusta o multiplicador conforme a carga. FPS maior no contador não garante automaticamente menor latência ou estabilidade em rotações rápidas de câmera.</p>
<h3>Ray tracing</h3><p>Pode melhorar reflexos, sombras e iluminação, mas aumenta o custo de GPU. Os efeitos específicos em ANANTA não foram detalhados.</p>
<h2 id="hardware">GPU e requisitos</h2>
<p>A NVIDIA descreve o DLSS Super Resolution como recurso para RTX. A substituição Dynamic MFG via NVIDIA App é apresentada para placas RTX 50. O alcance da implementação nativa de ANANTA não está confirmado. CPU, memória e streaming da cidade continuam sendo gargalos independentes. Veja o <a href="../guides/pc-requirements.html">guia de PC</a>.</p>
<h2 id="settings">Preparação</h2>
<ol><li>Não compre GPU apenas por este anúncio.</li><li>Meça FPS médio, 1% Low e frame times sem geração de quadros.</li><li>Compare separadamente resolução, modo DLSS, ray tracing, densidade de multidão e geração.</li><li>Observe latência de controle e fluidez da câmera.</li><li>Mantenha drivers e NVIDIA App atualizados.</li></ol>
<p>Datas e plataformas no <a href="../guides/release-date-platforms.html">guia de lançamento</a>; recompensas no de <a href="../guides/pre-registration.html">pré-registro</a>.</p>
<h2 id="sources">Fontes</h2>
<ul><li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">Anúncio oficial DLSS 4.5</a></li><li><a href="https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/" target="_blank" rel="noopener noreferrer">NVIDIA Gamescom 2026</a></li><li><a href="https://www.nvidia.com/en-us/geforce/news/nvidia-app-dlss-4-5-dynamic-multi-frame-generation-available-now/" target="_blank" rel="noopener noreferrer">Dynamic MFG da NVIDIA</a></li><li><a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam</a></li></ul>
`,
    faqTitle: 'FAQ de DLSS 4.5',
    faqSubtitle: 'O que é confirmado e o que vem de descrições gerais da NVIDIA.',
    faqs: [
      {q:'ANANTA terá DLSS 4.5?',a:'O anúncio oficial de 27 de agosto de 2026 cita DLSS 4.5, Super Resolution e Dynamic Multi Frame Generation.'},
      {q:'Quanto de FPS melhora?',a:'Não há números específicos para ANANTA; dependerá de GPU, resolução, ajustes, ray tracing e CPU.'},
      {q:'Quais GPUs suportam Dynamic MFG?',a:'A substituição da NVIDIA App é descrita para RTX 50; o suporte nativo no jogo segue pendente.'},
      {q:'Haverá ray tracing?',a:'O anúncio descreve efeitos de ray tracing, sem detalhar recursos ou predefinições.'},
      {q:'Requisitos de sites terceiros são oficiais?',a:'Não. Steam e cliente oficial devem prevalecer.'}
    ]
  },
  'official-character-roster.html': {
    seoTitle: 'Há gacha de personagens em ANANTA? Desbloqueio e pagamentos',
    metaDescription: 'O produtor Ash explica por que personagens jogáveis não devem ficar presos a gacha aleatório. Skins, compras possíveis e sistemas não confirmados.',
    h1: 'Gacha de personagens em ANANTA: o que foi dito',
    lede: 'Entrevistas de setembro de 2025 sobre obtenção de personagens e monetização cosmética.',
    updatedLabel: 'Guia atualizado: 17/12/2026 · Entrevistas: setembro de 2025',
    toc: [{id:'answer',label:'Resposta'},{id:'why',label:'Motivos'},{id:'shop',label:'Compras'},{id:'cast',label:'Personagens'},{id:'open',label:'Pendente'},{id:'sources',label:'Fontes'}],
    body: `
<figure class="figure"><img src="../assets/guide-gacha.webp" alt="Imagem explicativa sobre gacha e monetização" loading="lazy"><figcaption>É preciso separar obtenção de personagens e compras cosméticas.</figcaption></figure>
<h2 id="answer">A direção declarada evita gacha de personagens</h2>
<p>Em entrevistas de setembro de 2025, o produtor Ash afirmou que personagens jogáveis não deveriam ficar presos a um gacha aleatório. O centro de ANANTA é viver a vida de vários personagens na cidade e alternar perspectivas com liberdade; um sistema de sorteios conflitaria com essa proposta.</p>
<p>Trata-se de uma declaração de desenvolvimento antes do lançamento, não garantia permanente para todas as temporadas. Missões e modelo futuro podem mudar.</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>Tema</th><th>Relato</th><th>Ver na versão final</th></tr></thead><tbody>
<tr><td><b>Personagens</b></td><td>Caminhos alternativos ao gacha, ligados à história e à vida dos personagens.</td><td>Missões, reputação, afinidade ou tarefas secundárias.</td></tr>
<tr><td><b>Acesso</b></td><td>Gameplay básico gratuito.</td><td>Lojas e regras regionais.</td></tr>
<tr><td><b>Cosméticos</b></td><td>Skins e conteúdo limitado como compras possíveis.</td><td>Preços, pacotes e prazos.</td></tr>
<tr><td><b>Moradia e veículos</b></td><td>Personalização com moeda do jogo e conteúdo especial separado.</td><td>Nem tudo será gratuito.</td></tr></tbody></table></div>
<h2 id="why">Por que combina com o conceito</h2>
<p>Ash comparou o jogo a viver várias vidas. A imprensa destaca profissões, troca de perspectiva, atividades urbanas e histórias por personagem. Não haver gacha não significa que todos estejam liberados desde o início: história, missões secundárias, reputação ou afinidade ainda podem ser exigidos. Veja o <a href="../guides/gacha-monetization.html">guia de monetização</a>.</p>
<h2 id="shop">Compras citadas e especulação</h2>
<ul><li><strong>Skins:</strong> opção cosmética mencionada explicitamente.</li><li><strong>Trajes limitados:</strong> possíveis, inclusive colaborações, sem parceria confirmada aqui.</li><li><strong>Moradia e veículos:</strong> personalização padrão com moeda do jogo e versões especiais pagas conforme relatos.</li><li><strong>Gacha de armas ou passe de batalha:</strong> não confirmados nessas entrevistas.</li></ul>
<div class="note warn"><span class="ntitle">Não extrapole</span>Uma menção a skins não confirma gacha de armas, gacha de veículos, itens negociáveis ou melhorias pagas de poder. Esses sistemas seguem sem confirmação até a loja oficial.</div>
<h2 id="cast">Páginas disponíveis</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>Personagem</th><th>Papel mostrado</th><th>Página</th></tr></thead><tbody>
<tr><td><img src="../assets/captain.webp" alt="" loading="lazy" width="56" height="56"> <b>Captain</b></td><td>Figura central da ACD, com versões masculina e feminina.</td><td><a href="../characters/captain.html">Captain</a> · <a href="../characters/captain-female.html">versão feminina</a></td></tr>
<tr><td><img src="../assets/taffy.webp" alt="" loading="lazy" width="56" height="56"> <b>Taffy</b></td><td>Entregas da Cat Express de moto.</td><td><a href="../characters/taffy.html">Taffy</a></td></tr>
<tr><td><img src="../assets/richie.webp" alt="" loading="lazy" width="56" height="56"> <b>Richie</b></td><td>Investigações, abordagens e prisões.</td><td><a href="../characters/richie.html">Richie</a></td></tr>
<tr><td><img src="../assets/seymour.webp" alt="" loading="lazy" width="56" height="56"> <b>Seymour</b></td><td>Vigilância e acesso a informações.</td><td><a href="../characters/seymour.html">Seymour</a></td></tr>
</tbody></table></div>
<p>A lista completa está na <a href="../characters.html">base de personagens</a>. O <a href="../tools.html">criador de equipes</a> é ferramenta de fãs, não gacha oficial.</p>
<h2 id="sources">Fontes</h2>
<ul><li><a href="https://automaton-media.com/en/news/locking-characters-behind-gacha-would-have-clashed-with-anantas-intended-playstyle-and-high-degree-of-freedom-producer-explains/" target="_blank" rel="noopener noreferrer">Automaton West</a></li><li><a href="https://www.famitsu.com/article/202509/54007" target="_blank" rel="noopener noreferrer">Famitsu</a></li><li><a href="https://www.4gamer.net/games/731/G073164/20250927042/" target="_blank" rel="noopener noreferrer">4Gamer</a></li><li><a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">Site oficial</a></li></ul>
`,
    faqTitle: 'FAQ de gacha e desbloqueio',
    faqSubtitle: 'Declarações de entrevista, não garantia da loja final.',
    faqs: [
      {q:'Haverá gacha de personagens?',a:'O produtor descreveu a intenção de não bloquear personagens em sorteios aleatórios e oferecer caminhos alternativos.'},
      {q:'Como os personagens serão desbloqueados?',a:'Por conteúdo ligado à história e à vida dos personagens; condições exatas estão pendentes.'},
      {q:'O jogo é gratuito?',a:'O gameplay básico foi descrito como gratuito, com cosméticos e conteúdo limitado pagos.'},
      {q:'O que pode ser vendido?',a:'Skins, trajes limitados e conteúdos especiais de moradia ou veículos.'},
      {q:'Gacha de armas ou veículos foi confirmado?',a:'Não nas entrevistas citadas.'}
    ]
  },
  'key-visual-city.html': {
    seoTitle: 'Cidades de ANANTA: Nova, Chongxiao e o key visual',
    metaDescription: 'O que o key visual mostra e o que não prova: Nova como metrópole costeira, Chongxiao como segunda cidade, profissões, veículos e mapa.',
    h1: 'Nova, Chongxiao e o key visual de ANANTA',
    lede: 'Materiais oficiais apresentam o mundo, mas não são mapa exato de colecionáveis.',
    updatedLabel: 'Guia atualizado: 17/12/2026 · Materiais urbanos oficiais de 2026',
    toc: [{id:'visual',label:'Imagem'},{id:'cities',label:'Cidades'},{id:'activities',label:'Atividades'},{id:'tools',label:'Ferramentas'},{id:'sources',label:'Fontes'}],
    body: `
<figure class="figure"><img src="../assets/kv.webp" alt="Key visual de ANANTA com personagens e cidade" loading="lazy"><figcaption>É ilustração promocional, não mapa oficial com posições de colecionáveis.</figcaption></figure>
<h2 id="visual">O que a imagem mostra</h2>
<p>O key visual reúne personagens principais, arquitetura moderna, veículos, vida urbana e ameaças sobrenaturais. Ajuda a entender a direção artística, mas não prova que todos os prédios sejam visitáveis nem classifica força de personagens.</p>
<h2 id="cities">Nova e Chongxiao</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>Cidade</th><th>Descrição oficial</th><th>Não detalhado</th></tr></thead><tbody>
<tr><td><b>Nova</b></td><td>Metrópole costeira moderna dos primeiros vídeos, com centro, tráfego, lojas e trama da ACD.</td><td>Número de distritos, tamanho do mapa e prédios acessíveis.</td></tr>
<tr><td><b>Chongxiao</b></td><td>Segunda grande cidade com arquitetura de inspiração chinesa, ruas antigas e áreas naturais.</td><td>Nomes de distritos, ordem de liberação e limites de carregamento.</td></tr></tbody></table></div>
<figure class="figure"><img src="../assets/city-nova.webp" alt="Ilustração de Nova" loading="lazy"><figcaption>Nova destaca tráfego denso, arranha-céus e infraestrutura moderna.</figcaption></figure>
<figure class="figure"><img src="../assets/city-chongxiao-wide.webp" alt="Vista ampla de Chongxiao" loading="lazy"><figcaption>Chongxiao adiciona paisagens históricas e naturais.</figcaption></figure>
<p>O anúncio de DLSS descreve trajetos de Chongxiao a Nova por ruas movimentadas, vielas escondidas, bairros antigos e áreas de chá. Uma única imagem não lista todos os distritos.</p>
<h2 id="activities">Profissões e exploração</h2>
<ul><li>Entregas de moto com Taffy.</li><li>Abordagens, perseguições e prisões com Richie.</li><li>Vigilância e acesso a dados com Seymour.</li><li>Veículos e deslocamento urbano.</li></ul>
<p>Sistemas no <a href="../guides/gameplay-systems.html">guia de gameplay</a>; vídeo de dezembro no <a href="overview-trailer.html">artigo do trailer</a>.</p>
<h2 id="tools">Mapa, veículos e equipes</h2>
<p>O <a href="../map.html">mapa interativo</a> receberá marcadores verificados de missões, lojas e colecionáveis. A base de <a href="../vehicles.html">veículos</a>, as <a href="../characters.html">páginas de personagens</a> e o <a href="../tools.html">criador de equipes</a> ajudam no planejamento. As regras de atributos dessa ferramenta são conceito de fãs, não dados oficiais.</p>
<h2 id="sources">Fontes</h2>
<ul><li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">Anúncio DLSS com descrição das cidades</a></li><li><a href="https://www.gamespress.com/en-GB/ANANTA-the-Highly-Anticipated-Urban-Open-World-RPG-Announces-January-1" target="_blank" rel="noopener noreferrer">Games Press sobre Chongxiao</a></li><li><a href="https://blog.playstation.com/2026/12/07/ananta-launches-on-ps5-january-15-2027-new-gameplay-revealed/" target="_blank" rel="noopener noreferrer">PlayStation.Blog</a></li></ul>
`,
    faqTitle: 'FAQ de cidades e key visual',
    faqSubtitle: 'Nova, Chongxiao e limites das imagens promocionais.',
    faqs: [
      {q:'Quais cidades aparecem?',a:'Materiais oficiais apresentam Nova como metrópole costeira moderna e Chongxiao como segunda grande cidade.'},
      {q:'O key visual é um mapa?',a:'Não. É ilustração promocional sem fronteiras de distritos ou posições de colecionáveis.'},
      {q:'O que fazer na cidade?',a:'Entregas, trabalho policial, vigilância, direção, missões de história e combate.'},
      {q:'Chongxiao é apenas um bairro antigo?',a:'Não; é descrita como grande cidade com ruas antigas, arquitetura e áreas naturais.'},
      {q:'Onde ver posições precisas?',a:'No mapa interativo verificado do site, cruzado com anúncios oficiais.'}
    ]
  }
};
