import { L, T, R, ui, regMilestone, followerMilestone } from './shared.mjs';

export const items = [
  {
    id: 'golvent', name: L('Golvent', 'Golvent', 'Golvent', 'Golvent', 'Golvent', 'Golvent', 'Golvent', '金約幣'),
    type: T.Currency, img: 'assets/world/items/golvent.jpg', position: 'center 50%',
    desc: L(
      'The currency tracked across pre-registration rewards and the PS5 pre-order supply pack. Event milestones hand it out in batches, and the PS5 pack adds a large bonus; how it is spent in game has not been detailed.',
      '事前登録報酬とPS5予約特典パックで配布される通貨。イベントのマイルストーンごとにまとめて付与され、PS5パックではさらに大きなボーナスが付きます。ゲーム内での使い道はまだ詳しく示されていません。',
      '사전 등록 보상과 PS5 예약 구매 특전 팩에서 지급되는 재화다. 이벤트 마일스톤마다 묶음으로 지급되고 PS5 팩에서는 큰 보너스가 더해진다. 게임 내 사용처는 아직 자세히 공개되지 않았다.',
      'Die Währung aus Vorregistrierungs-Prämien und dem PS5-Vorbestellpaket. Event-Meilensteine geben sie in Paketen aus, das PS5-Paket legt einen großen Bonus drauf; die Verwendung im Spiel ist nicht beschrieben.',
      'La monnaie distribuée dans les récompenses de préinscription et le pack de précommande PS5. Les paliers événementiels la versent par lots et le pack PS5 ajoute un gros bonus ; son usage en jeu n’est pas détaillé.',
      'La moneda que reparten las recompensas de prerregistro y el pack de reserva de PS5. Los hitos del evento la entregan por lotes y el pack PS5 añade un gran extra; su uso en el juego no se detalla.',
      'A moeda distribuída nas recompensas de pré-registro e no pacote de pré-venda do PS5. Marcos de evento a entregam em lotes e o pacote PS5 soma um bônus grande; o uso no jogo não é detalhado.',
      '預先註冊獎勵與 PS5 預購補給包中都會發放的金約幣。活動里程碑會分批贈送，PS5 組合包再加大筆數量；遊戲內具體用途尚未詳細公開。'
    ),
    milestone: regMilestone(15), eventQty: '×10,000', ps5Qty: '×100,000',
    related: [R.prereg, R.platforms, R.gacha]
  },
  {
    id: 'clothing-dye', name: L('Clothing Dye', '染色剤', '의상 염색약', 'Kleiderfarbe', 'Teinture pour vêtements', 'Tinte para ropa', 'Tinta para roupas', '服裝染色劑'),
    type: T.Material, img: 'assets/world/items/clothing-dye.jpg', position: 'center 50%',
    desc: L(
      'A cosmetic material for recoloring outfits, offered at the 20M pre-registration milestone. Available previews do not show the dye interface or a full color list.',
      '衣装の色を変えるコスメ素材で、事前登録2000万人のマイルストーンで配布されます。公開されている映像では染色画面や全カラー一覧は確認できません。',
      '의상 색을 바꾸는 외형 재료로, 사전 등록 2,000만 달성 마일스톤에서 지급된다. 공개된 영상에서는 염색 화면과 전체 색상 목록을 볼 수 없다.',
      'Ein Kosmetikmaterial zum Umfärben von Outfits, ausgegeben am Vorregistrierungsziel von 20 Mio. Öffentliche Vorschauen zeigen weder Färbeoberfläche noch eine vollständige Farbenliste.',
      'Un matériau cosmétique pour recolorer les tenues, offert au palier de 20 M d’inscriptions. Les aperçus publics ne montrent ni l’interface de teinture ni une liste complète de couleurs.',
      'Un material cosmético para teñir atuendos, ofrecido en el hito de 20 M de registros. Las vistas públicas no muestran la interfaz de teñido ni una lista completa de colores.',
      'Um material cosmético para recolorir trajes, oferecido na meta de 20 mi de inscrições. As prévias públicas não mostram a interface de tingimento nem uma lista completa de cores.',
      '用來替服裝重新染色的外觀材料，於 2,000 萬人預先註冊里程碑發放。目前公開的畫面沒有展示染色介面或完整色票清單。'
    ),
    milestone: regMilestone(20), eventQty: '×10', ps5Qty: null,
    related: [R.prereg, R.gacha]
  },
  {
    id: 'profile-card', name: L('Profile Card', 'プロフィールカード', '프로필 카드', 'Profilkarte', 'Carte de profil', 'Tarjeta de perfil', 'Cartão de perfil', '個人檔案卡'),
    type: T.Profile, img: 'assets/world/items/profile-card.jpg', position: 'center 50%',
    desc: L(
      'A profile customization item unlocked at the 25M registration goal. Its design options and how it shows on a player card have not been shown.',
      '事前登録2500万人の達成で解放されるプロフィール用カスタムアイテム。デザインの種類やプレイヤーカードでの表示方法は示されていません。',
      '사전 등록 2,500만 달성으로 해금되는 프로필 꾸미기 아이템이다. 디자인 종류와 플레이어 카드에서의 표시 방식은 공개되지 않았다.',
      'Ein Anpassungsgegenstand fürs Profil, freigeschaltet beim Ziel von 25 Mio. Registrierungen. Designoptionen und Darstellung auf der Spielerkarte sind nicht gezeigt.',
      'Un objet de personnalisation de profil débloqué au palier de 25 M d’inscriptions. Ses variantes de design et son affichage sur la carte de joueur n’ont pas été montrés.',
      'Un objeto de personalización de perfil que se desbloquea en la meta de 25 M de registros. No se han mostrado sus diseños ni cómo luce en la tarjeta de jugador.',
      'Um item de personalização de perfil liberado na meta de 25 mi de inscrições. Os modelos e a exibição no cartão do jogador não foram mostrados.',
      '於 2,500 萬人預先註冊目標解鎖的個人檔案裝飾物品；目前未展示可選樣式，也未說明它在玩家卡片上的實際顯示方式。'
    ),
    milestone: regMilestone(25), eventQty: '×1', ps5Qty: null,
    related: [R.prereg, R.gacha]
  },
  {
    id: 'jillion-voucher', name: L('Jillion Voucher', 'Jillion 引換券', 'Jillion 교환권', 'Jillion-Gutschein', 'Bon Jillion', 'Vale Jillion', 'Voucher Jillion', 'Jillion 兌換券'),
    type: T.Voucher, img: 'assets/world/items/jillion-voucher.jpg', position: 'center 50%',
    desc: L(
      'A voucher promised for the 30M registration milestone. What it can be exchanged for has not been published.',
      '事前登録3000万人のマイルストーンで約束されている引換券。何と交換できるのかは公開されていません。',
      '사전 등록 3,000만 마일스톤 보상으로 약속된 교환권이다. 무엇과 교환되는지는 공개되지 않았다.',
      'Ein Gutschein, der beim Meilenstein von 30 Mio. Registrierungen versprochen ist. Wofür er eingelöst werden kann, wurde nicht veröffentlicht.',
      'Un bon promis au palier de 30 M d’inscriptions. Ce contre quoi il s’échange n’a pas été publié.',
      'Un vale prometido para el hito de 30 M de registros. Con qué se canjea no se ha publicado.',
      'Um voucher prometido para a meta de 30 mi de inscrições. Pelo que pode ser trocado não foi divulgado.',
      '3,000 萬人預先註冊里程碑承諾贈送的兌換券；可以兌換什麼內容尚未公布。'
    ),
    milestone: regMilestone(30), eventQty: '×100', ps5Qty: null,
    related: [R.prereg, R.gacha]
  },
  {
    id: 'outfit', name: L('Character Outfit', 'キャラ衣装', '캐릭터 의상', 'Charakter-Outfit', 'Tenue de personnage', 'Atuendo de personaje', 'Traje de personagem', '角色服裝'),
    type: T.Style, img: 'assets/world/items/character-outfit.jpg', position: 'center 50%',
    desc: L(
      'A full outfit reward at the 35M registration goal. Previews show cosmetic outfit screens, but which character or set is included has not been confirmed.',
      '事前登録3500万人の達成報酬にあたる衣装一式。体験版では衣装画面が確認できますが、どのキャラクターのどのセットかは未確認です。',
      '사전 등록 3,500만 달성 보상인 의상 한 벌이다. 체험판에는 의상 화면이 보이지만 어느 캐릭터의 어떤 세트인지는 확인되지 않았다.',
      'Ein komplettes Outfit als Belohnung beim Ziel von 35 Mio. Registrierungen. Vorschauen zeigen Kleidungsbildschirme, aber weder Figur noch Set sind bestätigt.',
      'Une tenue complète offerte au palier de 35 M d’inscriptions. Les aperçus montrent des écrans de tenues, mais ni le personnage ni l’ensemble ne sont confirmés.',
      'Un atuendo completo como recompensa en la meta de 35 M de registros. Las vistas muestran pantallas de ropa, pero no se confirma qué personaje ni conjunto incluye.',
      'Um traje completo como recompensa na meta de 35 mi de inscrições. As prévias mostram telas de roupas, mas não confirmam qual personagem ou conjunto está incluído.',
      '3,500 萬人預先註冊目標的整套服裝獎勵。試玩畫面能看到服裝介面，但尚未確認收錄哪位角色的哪一套造型。'
    ),
    milestone: regMilestone(35), eventQty: '×1', ps5Qty: null,
    related: [R.prereg, R.gacha]
  },
  {
    id: 'paint', name: L('Car Paint Selector', 'カーペイント選択権', '차량 도색 선택권', 'Lackauswahl für Autos', 'Choix de peinture auto', 'Selector de pintura', 'Seletor de pintura', '車漆選擇器'),
    type: T.Style, img: 'assets/world/items/paint-selector.jpg', position: 'center 50%',
    desc: L(
      'A vehicle cosmetic that lets a player choose a paint finish, awarded at 7M followers. Eligible cars and available colors are not listed.',
      '塗装仕上げを選べる車両コスメで、フォロワー700万人で付与されます。対象車種や選べる色は示されていません。',
      '도색 마감을 고를 수 있는 차량 외형 아이템으로, 팔로워 700만 명 달성 시 지급된다. 대상 차종과 선택 가능한 색상은 나오지 않았다.',
      'Ein Fahrzeug-Kosmetikartikel zur Wahl eines Lackfinishs, vergeben bei 7 Mio. Followern. Passende Wagen und Farben sind nicht gelistet.',
      'Un cosmétique véhicule permettant de choisir une finition de peinture, offert à 7 M d’abonnés. Véhicules éligibles et couleurs ne sont pas listés.',
      'Un cosmético de vehículo que permite elegir acabado de pintura, otorgado a los 7 M de seguidores. No se listan coches elegibles ni colores.',
      'Um cosmético de veículo que permite escolher o acabamento da pintura, dado ao atingir 7 mi de seguidores. Carros elegíveis e cores não são listados.',
      '讓玩家選擇車漆質感的外觀道具，於 700 萬追蹤者里程碑發放；適用車款與可選顏色未列出。'
    ),
    milestone: followerMilestone(7), eventQty: '×1', ps5Qty: null,
    related: [R.prereg, R.gacha, R.vehicles]
  },
  {
    id: 'invitation', name: L('Spotlight Invitation', '特集招待状', '스포트라이트 초대장', 'Spotlight-Einladung', 'Invitation Spotlight', 'Invitación Spotlight', 'Convite Spotlight', '特輯請柬'),
    type: T.PS5Pack, img: 'assets/world/spotlight-invitation.jpg', position: 'center 50%',
    desc: L(
      'An invitation-style item included in the PS5 pre-order supply pack (×2). Its in-game use has not been explained.',
      'PS5予約特典パックに含まれる招待状風アイテム（×2）。ゲーム内での用途は説明されていません。',
      'PS5 예약 구매 특전 팩에 포함된 초대장 형태 아이템(×2)이다. 게임 내 용도는 설명되지 않았다.',
      'Ein einladungsartiger Gegenstand aus dem PS5-Vorbestellpaket (×2). Seine Verwendung im Spiel wurde nicht erklärt.',
      'Un objet de type invitation inclus dans le pack de précommande PS5 (×2). Son utilité en jeu n’a pas été expliquée.',
      'Un objeto tipo invitación incluido en el pack de reserva de PS5 (×2). Su uso en el juego no se ha explicado.',
      'Um item em formato de convite incluído no pacote de pré-venda do PS5 (×2). O uso no jogo não foi explicado.',
      'PS5 預購補給包內附的請柬造型道具（×2）；遊戲內用途尚未說明。'
    ),
    milestone: null, eventQty: null, ps5Qty: '×2',
    related: [R.platforms, R.items]
  },
  {
    id: 'brick', name: L('Energy Recharge Brick', '活力充填ブリック', '활력 충전 브릭', 'Energie-Ladebaustein', 'Brique de recharge d’énergie', 'Ladrillo de recarga de energía', 'Tijolo de recarga de energia', '活力充能磚'),
    type: T.PS5Pack, img: 'assets/world/energy-brick.jpg', position: 'center 50%',
    desc: L(
      'A consumable from the PS5 pre-order supply pack (×2), drawn as a brick-shaped charge. The pack does not state how much energy one brick restores.',
      'PS5予約特典パックに含まれる消費アイテム（×2）。レンガ型のチャージとして描かれていますが、1個でどれだけ回復するかは書かれていません。',
      'PS5 예약 구매 특전 팩에 든 소모품(×2)이다. 벽돌 모양 충전재로 그려져 있지만 하나당 얼마나 회복하는지는 적혀 있지 않다.',
      'Ein Verbrauchsgegenstand aus dem PS5-Vorbestellpaket (×2), gezeichnet als ladesteinartige Energie. Wie viel Energie ein Stein wiederherstellt, steht nicht im Paket.',
      'Un consommable du pack de précommande PS5 (×2), illustré comme une recharge en forme de brique. Le pack ne précise pas combien d’énergie une brique restaure.',
      'Un consumible del pack de reserva de PS5 (×2), dibujado como una carga en forma de ladrillo. El pack no indica cuánta energía recupera cada ladrillo.',
      'Um consumível do pacote de pré-venda do PS5 (×2), ilustrado como uma carga em forma de tijolo. O pacote não diz quanta energia cada tijolo restaura.',
      'PS5 預購補給包內的消耗道具（×2），外觀是一塊磚形充能；補給包沒有說明每塊能回復多少活力。'
    ),
    milestone: null, eventQty: null, ps5Qty: '×2',
    related: [R.platforms, R.items]
  },
  {
    id: 'guide', name: L('Advanced Combat Guide', '上級戦闘ガイド', '고급 전투 가이드', 'Fortgeschrittener Kampfleitfaden', 'Guide de combat avancé', 'Guía de combate avanzada', 'Guia de combate avançado', '進階作戰指南'),
    type: T.PS5Pack, img: 'assets/world/combat-guide.jpg', position: 'center 50%',
    desc: L(
      'A combat manual bundled with the PS5 pre-order supply pack (×5). The pack does not say what the manual unlocks or how it is used.',
      'PS5予約特典パックに同梱される戦闘マニュアル（×5）。何が解放されるか、どう使うかはパックに書かれていません。',
      'PS5 예약 구매 특전 팩에 동봉되는 전투 매뉴얼(×5)이다. 무엇이 해금되고 어떻게 쓰는지는 팩에 적혀 있지 않다.',
      'Ein Kampfhandbuch im PS5-Vorbestellpaket (×5). Das Paket sagt nicht, was das Handbuch freischaltet oder wie man es nutzt.',
      'Un manuel de combat fourni avec le pack de précommande PS5 (×5). Le pack ne dit ni ce que le manuel débloque ni comment l’utiliser.',
      'Un manual de combate incluido en el pack de reserva de PS5 (×5). El pack no dice qué desbloquea ni cómo se usa.',
      'Um manual de combate incluído no pacote de pré-venda do PS5 (×5). O pacote não diz o que o manual desbloqueia nem como usá-lo.',
      'PS5 預購補給包隨附的戰鬥手冊（×5）；補給包沒有說明它能解鎖什麼或如何使用。'
    ),
    milestone: null, eventQty: null, ps5Qty: '×5',
    related: [R.platforms, R.combat]
  },
  {
    id: 'stone', name: L('Whetstone', '砥石', '숫돌', 'Wetzstein', 'Pierre à aiguiser', 'Piedra de afilar', 'Pedra de amolar', '磨刀石'),
    type: T.PS5Pack, img: 'assets/world/whetstone.jpg', position: 'center 50%',
    desc: L(
      'A weapon-care item included in the PS5 pre-order supply pack (×5). The art shows a compact sharpener; how many upgrades one stone covers is not stated.',
      'PS5予約特典パックに含まれる武器メンテナンス用アイテム（×5）。小さな研ぎ器として描かれていますが、1個で何回強化できるかは書かれていません。',
      'PS5 예약 구매 특전 팩에 포함된 무기 관리 아이템(×5)이다. 작은 연마 도구로 그려져 있지만 하나로 몇 번 강화할 수 있는지는 적혀 있지 않다.',
      'Ein Pflegegegenstand für Waffen aus dem PS5-Vorbestellpaket (×5). Die Grafik zeigt einen kompakten Schärfer; wie viele Verbesserungen ein Stein abdeckt, ist nicht genannt.',
      'Un objet d’entretien d’arme du pack de précommande PS5 (×5). L’illustration montre un affûteur compact ; le nombre d’améliorations couvert par une pierre n’est pas indiqué.',
      'Un objeto de mantenimiento de armas del pack de reserva de PS5 (×5). La ilustración muestra un afilador compacto; no se indica cuántas mejoras cubre una piedra.',
      'Um item de manutenção de armas incluído no pacote de pré-venda do PS5 (×5). A arte mostra um afiador compacto; não diz quantas melhorias uma pedra cobre.',
      'PS5 預購補給包內的武器保養道具（×5），圖示是一塊小巧的磨具；一塊能對應多少次強化並未說明。'
    ),
    milestone: null, eventQty: null, ps5Qty: '×5',
    related: [R.platforms, R.weapons]
  }
];