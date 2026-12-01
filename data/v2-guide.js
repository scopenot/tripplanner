const V2_GUIDE = {
  auckland: {
    places: ["Britomart","Auckland Domain","Waiheke Island","Matakana","Omaha Beach","Tāwharanui Regional Park","Muriwai Beach"],
    n: 5,
    desc: "Начните с гаваней Viaduct Harbour и Wynyard Quarter, затем пройдите через квартал Britomart. Для зелёного дня соедините Auckland Domain с подъёмом на Mount Eden. До Devonport удобен городской паром.",
    trips: "На Waiheke Island выделите день с пассажирским паромом. После получения машины сгруппируйте Matakana, Omaha Beach и Tāwharanui Regional Park в один северный выезд. Piha и Muriwai лежат на западном побережье.",
    areas: "CBD и Viaduct Harbour удобны для первых дней пешком. В Parnell и Newmarket выбирайте жильё с парковкой с 17 февраля.",
    practical: "Магазины и рестораны есть у Britomart и в Newmarket. Сравните стоимость стоянки у жилья с городскими паркингами. Заправляться удобнее по пути из центра.",
    destination: "Piha Beach"
  },
  rotorua: {
    places: ["Te Puia","Lake Rotorua","Lake Tikitapu","Polynesian Spa"],
    n: 3,
    desc: "От Lakefront прогуляйтесь вдоль озера Rotorua. В Te Puia можно совместить геотермальную долину с маорийским искусством, а вечером оставить время для термальных бассейнов.",
    trips: "Выберите отдельное утро для Wai-O-Tapu. Поездку к Blue Lake (Tikitapu) удобно совместить с лесными тропами Redwoods.",
    areas: "Центр удобен для ужина после выездов, Lakefront — для утренних прогулок.",
    practical: "Закупитесь в городском супермаркете и заправьтесь до выезда к озёрам. Для Te Puia и бассейнов заранее проверьте сеансы, для Redwoods возьмите обувь для лесных троп.",
    destination: "Wai-O-Tapu Thermal Wonderland"
  },
  gisborne: {
    places: ["Makorori Beach","Midway Beach","Titirangi Kaiti Hill","Tolaga Bay Wharf"],
    n: 3,
    desc: "С Kaiti Hill видны устье реки и бухта. После прогулки спуститесь к кафе у гавани или отправляйтесь на длинный городской пляж Midway Beach.",
    trips: "По дороге на север следуют пляжи Wainui и Makorori. Дальше по SH35 можно доехать до Tolaga Bay Wharf. Перед выездом проверьте доступ на пирс.",
    areas: "На Wainui Beach удобно встречать рассвет. Центральный Gisborne ближе к ресторанам и магазинам.",
    practical: "Для пляжного дня купите продукты и заправьтесь в городе. На побережье пользуйтесь обозначенными парковками у подходов к пляжу.",
    destination: "Tolaga Bay Wharf"
  },
  napier: {
    places: ["Marine Parade Napier","Bluff Hill Lookout"],
    n: 2,
    desc: "Пройдите от фасадов Art Deco к садам Marine Parade. В Ahuriri удобно пообедать у гавани, а с Bluff Hill посмотреть на порт сверху.",
    trips: "Выделите полдня на винодельни Hawke’s Bay около Taradale или Havelock North. Для дегустации с вином удобна экскурсия с трансфером.",
    areas: "Napier Centre подходит для прогулок по архитектурному кварталу, Ahuriri — для ужина у воды.",
    practical: "В центре оставьте машину на одной стоянке и осмотрите кварталы пешком. Крупные продуктовые магазины и АЗС удобно посетить перед выездом из города.",
    destination: "Mission Estate Winery Napier"
  },
  wellington: {
    places: ["Cuba Street Wellington","Wellington Botanic Garden","Oriental Bay"],
    n: 3,
    desc: "Вдоль Waterfront легко совместить музей Te Papa, пляж Oriental Bay и ужин на Cuba Street. К ботаническому саду можно подняться по канатной дороге и спуститься пешком.",
    trips: "Для панорамы гавани поднимитесь на Mount Victoria. Для леса и местных птиц выделите несколько часов на Zealandia. Petone подойдёт для выезда вдоль бухты.",
    areas: "Te Aro и Waterfront удобны для музея и ресторанов, Oriental Bay — для пляжа. В Petone до центра придётся добираться.",
    practical: "В центральном отеле уточните высоту и стоимость паркинга. Перед паромом проверьте терминал и время регистрации автомобиля в бронировании. Переправа Wellington → Picton запланирована на 1 марта.",
    destination: "Zealandia Te Māra a Tāne"
  },
  nelson: {
    places: ["Mārahau","Nelson Waterfront","Tāhunanui Beach","Māpua Wharf"],
    n: 3,
    desc: "Ночёвка в Richmond даёт удобный выезд к побережью. Для прогулки в Nelson соедините Waterfront с пляжем Tāhunanui, а для ужина у воды выберите Māpua Wharf.",
    trips: "На Rabbit Island едут ради пляжа и велодорожек. Для Abel Tasman National Park выбирайте Kaiteriteri с водным такси или Mārahau с началом прибрежной тропы.",
    areas: "Richmond удобен с машиной, Nelson — для вечерних ресторанов, Tāhunanui — для пляжа.",
    practical: "В Richmond пополните продукты и бак перед нацпарком. При поездке на водном такси уточните причал, парковку и время обратного рейса.",
    destination: "Marahau Abel Tasman Coast Track"
  },
  hokitika: {
    n: 1,
    desc: "Центр и пляж можно обойти пешком за один вечер: загляните в мастерские резчиков по зелёному камню, возьмите ужин в кафе и выйдите к морю на закате.",
    trips: "На машине выбирайте между тропой к Hokitika Gorge и берегом Lake Kaniere. С одной ночёвкой разумно оставить запас времени на следующий переезд.",
    areas: "Центр в нескольких кварталах от пляжа удобен для вечерней прогулки.",
    practical: "Супермаркет, АЗС и еду навынос ищите в городе. На выезд к ущелью возьмите дождевик и проверьте состояние троп.",
    destination: "Hokitika Gorge car park"
  },
  franz: {
    places: ["Waiho Hot Tubs Franz Josef","Franz Josef Glacier Walk car park"],
    n: 1,
    desc: "Из посёлка легко добраться до долины ледника Franz Josef. К обзорной площадке идёт короткая тропа через дождевой лес. После прогулки можно забронировать горячую купель в посёлке.",
    trips: "В ясное утро съездите к Lake Matheson около Fox Glacier. После дождя проверьте у DOC, какие тропы и площадки открыты.",
    areas: "Остановитесь в самом Franz Josef, в пешей доступности от кафе и ресторанов.",
    practical: "В посёлке есть продуктовый магазин и заправка. У ледниковой долины парковка регулируется DOC. Перед дорогой через Haast Pass загрузите карту для офлайн-навигации.",
    destination: "Franz Josef Glacier Walk car park"
  },
  wanaka: {
    n: 2,
    desc: "От набережной Lakefront идите вдоль Roys Bay к That Wānaka Tree. На другой половине дня поднимитесь по тропе Mount Iron: сверху видны город, озеро и долина Clutha.",
    trips: "Для короткого выезда выберите Glendhu Bay или посёлок Lake Hāwea у южного берега озера. Долина и исторический посёлок Cardrona — отдельная поездка на юг.",
    areas: "Центр Wānaka у озера удобен для прогулок и ресторанов. Если приезжаете вечером, заранее уточните парковку при жилье.",
    practical: "В центре есть супермаркет, кафе и еда навынос. Заправьтесь в городе. До Glendhu Bay или Lake Hāwea ориентировочно по 15 минут в одну сторону без остановок.",
    destination: "Glendhu Bay Wanaka"
  },
  cromwell: {
    places: ["Cromwell Heritage Precinct","Arrowtown Historic Main Street"],
    n: 2,
    desc: "В Old Cromwell Town пройдите по историческому кварталу и спуститесь к Lake Dunstan. Для любителей автомобилей рядом находится Highlands Motorsport Park с музеем.",
    trips: "Поезжайте по виноградникам Bannockburn или вдоль озера к Clyde. Arrowtown можно посетить отсюда либо оставить на дни в Queenstown.",
    areas: "Cromwell Town ближе к магазинам, Lowburn — к озеру, Bannockburn — к винодельням.",
    practical: "Продукты и топливо удобнее брать в Cromwell. Для Highlands проверьте расписание выбранной активности, в Bannockburn заранее уточняйте часы кухонь.",
    destination: "Highlands Motorsport Park"
  },
  queenstown: {
    n: 4,
    desc: "Пройдите вдоль Lake Wakatipu от причалов к Queenstown Gardens. За панорамой поднимитесь на Skyline Gondola, а вечер оставьте для ресторанов в центре.",
    trips: "К Glenorchy ведёт дорога вдоль озера со смотровыми площадками. Для другого дня подойдут исторический Arrowtown и прогулка у Lake Hayes.",
    areas: "Queenstown Centre удобен для прогулок и ресторанов. Frankton практичнее для парковки, супермаркетов и закупок.",
    practical: "В центре уточняйте условия парковки при бронировании. Для выезда в Glenorchy заправьтесь заранее и учитывайте остановки для фотографий.",
    destination: "Glenorchy New Zealand"
  },
  teanau: {
    places: ["Kepler Track Control Gates"],
    n: 2,
    desc: "Прогуляйтесь по Lakefront у Lake Te Anau. Для короткого знакомства с Kepler Track пройдите часть тропы от контрольной плотины и вернитесь тем же путём.",
    trips: "Милфордская дорога через Fiordland сама заслуживает целого дня. От Te Anau до Milford Sound около двух часов чистого хода в одну сторону, плюс Mirror Lakes, парковка и круиз.",
    areas: "Центр и Lakefront позволяют дойти до ресторанов пешком после длинного выезда.",
    practical: "Перед Milford Road заправьтесь, купите еду и сохраните карту офлайн. Мобильная связь по дороге ограничена. Утром сверьте состояние SH94 и время регистрации на круиз.",
    destination: "Milford Sound public car park"
  },
  twizel: {
    n: 2,
    desc: "Twizel стоит среди открытых равнин Mackenzie Basin. В ясную ночь отойдите от уличного освещения, чтобы посмотреть на звёзды.",
    trips: "По SH80 вдоль Lake Pukaki доберитесь до Aoraki / Mount Cook National Park. Lake Tekapo можно посетить отдельно или по пути в Christchurch.",
    areas: "Twizel township удобен для поездок в обе стороны. Выбирайте жильё с кухней, если планируете ранний выезд в парк.",
    practical: "Купите продукты и заправьтесь в Twizel. В горах погода меняется быстрее, чем в посёлке: сверьте открытые тропы и оставьте время на обратную дорогу.",
    destination: "Aoraki Mount Cook Village"
  },
  christchurch: {
    places: ["Avon River Christchurch","Christchurch Botanic Gardens","Riverside Market Christchurch","New Brighton Pier","Akaroa Banks Peninsula"],
    n: 7,
    desc: "В центре соедините прогулку вдоль Avon River с Botanic Gardens и обедом в Riverside Market. На побережье выбирайте между пирсом New Brighton и пляжем Sumner.",
    trips: "Через Port Hills удобно съездить в порт Lyttelton. Для Akaroa и бухт Banks Peninsula выделите отдельный день до возврата машины 24 марта.",
    areas: "Christchurch Central удобен для последних суток без автомобиля. В Riccarton и Ilam ищите апартаменты с парковкой.",
    practical: "В Riccarton удобно закупаться, в центре много кафе и еды навынос. Заправку и дорогу в пункт возврата спланируйте до 10:00 24 марта. На 25 марта предусмотрите трансфер в аэропорт.",
    destination: "Akaroa New Zealand"
  }
};
