// Coordinates for guide destinations which previously had only Google Maps links.
// Beach, street and district pins are representative access points.
const V3_GUIDE_PINS = {
  "Britomart": [-36.8445,174.7691, "Городская прогулка по кварталу. Метка у вокзала Waitematā."],
  "Auckland Domain": [-36.859158,174.775808, "Парк для прогулки в Auckland. Метка в центральной части парка."],
  "Muriwai Beach": [-36.821741,174.422734, "Пляж на западном побережье для выезда из Auckland."],
  "The Strand Tauranga": [-37.685923,176.170183, "Улица у гавани, с которой удобно начать прогулку по набережной Tauranga."],
  "Mount Maunganui Main Beach": [-37.632203,176.180141, "Океанский пляж у подножия Mauao. Подъём на сам холм отмечен отдельно."],
  "Papamoa Beach": [-37.698,176.283, "Пляж к востоку от Mount Maunganui. Метка у береговой части Pāpāmoa."],
  "Midway Beach": [-38.670567,178.005106, "Городской пляж для короткой остановки из центра Gisborne."],
  "Titirangi Kaiti Hill": [-38.678,178.031, "Холм над Gisborne с видом на город и залив."],
  "Tolaga Bay Wharf": [-38.389174,178.314666, "Исторический причал южнее посёлка Tolaga Bay. Метка у подъезда по Wharf Road. Доступ на сам причал уточняйте перед поездкой."],
  "Marine Parade Napier": [-39.485129,176.919943, "Набережная Napier для прогулки вдоль океана."],
  "Bluff Hill Lookout": [-39.478987,176.917471, "Смотровая площадка над портом Napier."],
  "Mission Estate Winery Napier": [-39.518322,176.842917, "Конкретная винодельня в районе Taradale для выезда из Napier."],
  "Cuba Street Wellington": [-41.2935,174.7756, "Улица в центре Wellington для прогулки и остановки на кофе."],
  "Wellington Botanic Garden": [-41.2829,174.766, "Ботанический сад на холмах над центром Wellington."],
  "Oriental Bay": [-41.291667,174.794444, "Городская набережная и пляж в Wellington."],
  "Nelson Waterfront": [-41.267674,173.264723, "Прогулка вдоль гавани Nelson. Метка на Wakefield Quay."],
  "Tāhunanui Beach": [-41.27927,173.245885, "Пляж для короткого выезда из Nelson."],
  "Avon River Christchurch": [-43.533171,172.633034, "Пешая прогулка по берегу Ōtākaro / Avon. Метка у Bridge of Remembrance."],
  "Christchurch Botanic Gardens": [-43.53,172.62, "Ботанические сады у реки Avon."],
  "Riverside Market Christchurch": [-43.533948,172.633792, "Крытый рынок в центре Christchurch рядом с рекой."],
  "New Brighton Pier": [-43.50666,172.731704, "Пирс у океанского пляжа New Brighton."],
  "Royal Albatross Centre": [-45.77554,170.72721, "Центр наблюдения за альбатросами у Taiaroa Head. Для экскурсии уточните время у оператора."]
};

// The two beach IDs refer to existing Abel Tasman cards. The other markers
// show the sights themselves. Driving directions use a separate public approach.
const KAIT_WALKS='https://www.nelsontasman.nz/activities-day-trips/kaiteriteri-short-walks/';
const KAIT_START='Kaiteriteri Beach car park, Kaiteriteri';
const KAIT_OUTING = [
  {id:'kaiteriteri',short:'Главный пляж у кемпинга и причала',aliases:['Kaiteriteri Beach','Kaiteretere Beach','Главный пляж']},
  {
    id:'lagoon-view',name:'Вид на лагуну',coords:[-41.03926,173.01746],
    short:'Смотровая между двумя пляжами',
    aliases:['Kaiteriteri Scenic Reserve','Kaiteriteri Lagoon','Kaiteretere Inlet'],
    note:'С мыса видны лагуна и выход в залив. Здесь удобно сориентироваться между главным пляжем и Little Kaiteriteri.',
    walk:'От главного пляжа перейдите синий мост через протоку. Тропа поднимается на мыс к смотровой, а с другой стороны деревянные ступени ведут к Little Kaiteriteri.',
    tip:'От моста до южного пляжа около пяти минут без остановки на смотровой.',
    approach:KAIT_START,source:'https://www.nelsontasman.nz/scenic-attractions/little-kaiteriteri-beach/'
  },
  {id:'little-kaiteriteri',short:'Южный пляж у Rowling Road',aliases:['Little Kaiteriteri Beach','Little Kaiteretere Beach','Rowling Road']},
  {
    id:'kaka-pah',name:'Kaka Pah Point',coords:[-41.03480,173.02182],
    aliases:['Kākā Point','Kākā Pā','Kaka Point Historic Reserve'],
    short:'Панорама золотого пляжа с мыса',
    note:'Сверху хорошо виден весь изгиб Kaiteriteri Beach. На мысе сохранились следы укреплённого поселения маори. У скамейки в конце тропы можно почитать о его истории.',
    walk:'От северного края Kaiteriteri Beach поднимитесь по тропе в Kaka Point Historic Reserve. Метка у площадки в заповеднике.',
    tip:'По другую сторону стоянки открывается вид на Honeymoon Bay.',
    approach:KAIT_START,source:KAIT_WALKS
  },
  {
    id:'honeymoon-bay',name:'Honeymoon Bay',coords:[-41.03126,173.02083],
    short:'Вид на маленькую бухту с высоты',
    note:'Метка показывает саму бухту. На неё удобно посмотреть сверху во время прогулки на Kaka Pah Point.',
    walk:'От главного пляжа идите к Kaka Pah Point. Смотровая в сторону Honeymoon Bay находится по другую сторону стоянки на мысе.',
    tip:'Подъезды к домам у воды частные. Для спуска на песок выбирайте соседнюю Breaker Bay.',
    approach:KAIT_START,source:KAIT_WALKS
  },
  {
    id:'breaker-bay',name:'Breaker Bay',coords:[-41.03318,173.02137],
    short:'Уединённый пляж со спуском по лестнице',
    note:'Небольшая песчаная бухта за мысом. Сюда удобно заглянуть после смотровой, если на основном пляже многолюдно.',
    walk:'От Kaiteriteri Beach пройдите на север к Kaka Pah Point. За смотровой ищите тропу и ступени вниз к Breaker Bay.',
    tip:'Машину оставьте у главного пляжа. Обратно придётся подниматься по крутой лестнице.',
    approach:KAIT_START,source:KAIT_WALKS
  },
  {
    id:'split-apple',name:'Split Apple Rock',coords:[-41.01832,173.02022],
    aliases:['Toka Ngawhā','Towers Bay','Moonraker Walkway'],
    short:'Расколотый гранитный валун у берега',
    note:'С пляжа Towers Bay видно, как из воды торчат две половинки огромного каменного «яблока». Снимать удобно с берега, катер не нужен.',
    walk:'От Moonraker Way по лесной тропе Moonraker Walkway до песка около 10–15 минут. Обратный путь идёт в гору.',
    tip:'На машине от Kaiteriteri около 15 минут. Ищите разрешённое место выше по дороге. Разворотную площадку в конце улицы оставьте свободной.',
    approach:'Moonraker Way, Kaiteriteri',source:'https://www.nelsontasman.nz/scenic-attractions/split-apple-rock/'
  },
  {
    id:'riuwaka',name:'Riuwaka Resurgence',coords:[-41.03138,172.89945],
    aliases:['Riwaka Resurgence','Te Puna Wai o Riuwaka','Crystal Pool'],
    short:'Река выходит из мраморной пещеры',
    note:'Лесная тропа идёт мимо прозрачного бассейна Crystal Pool к месту, где река выходит из-под горы. Для местных маори это священное место.',
    walk:'От парковки около 5 минут до Crystal Pool и ещё 5 минут до истока. На путь туда и обратно заложите 20 минут без остановок.',
    tip:'На SH60 перед подъёмом на Tākaka Hill сверните налево по указателю Resurgence. До парковки ещё 7 км по Riwaka Valley Road. После дождей нижние ступени может затопить.',
    approach:'Riuwaka Resurgence, Riwaka Valley Road, Riwaka',
    source:'https://www.doc.govt.nz/parks-and-recreation/places-to-go/nelson-tasman/places/kahurangi-national-park/things-to-do/tracks/te-puna-wai-o-riuwaka-resurgence/'
  }
];

// Optional V3 stops, in travel order. Existing IDs enrich their original pins.
// A pin marks the sight. "approach" can take visitors to a different entrance.
const ELLERSLIE_SHOW = {
  id:'ellerslie',name:'Classic Cover Ellerslie Car Show',bases:['auckland'],coords:[-36.89040,174.80343],
  date:'2027-02-14',when:'14 февраля · 10:00–16:00',where:'Auckland · Ellerslie Racecourse',
  short:'Воскресенье на ипподроме. Тема выставки — World of Motorsport.',
  note:'Клубные стенды и конкурс реставрации классических автомобилей. Вход в день выставки — 20 NZD за человека. На iTicket выбирайте воскресенье, 14 февраля. В субботу проходит отдельный банкет.',
  access:'Метка у трибуны Ellerslie Stand. На поезде выходите на станции Greenlane. На выходе поверните направо и идите по указателям к ипподрому. Перед поездкой проверьте воскресное расписание. Для машин въезд на общую парковку со стороны 16 Derby Downs Place.',
  aliases:['Эллерсли','автовыставка','автошоу','автомобильная выставка','Greenlane','автоспорт'],
  mode:'transit',approach:'Ellerslie Racecourse, Auckland',
  links:[['Билеты · iTicket','https://www.iticket.co.nz/events/2027/feb/ellerslie-car-show'],['Программа','https://www.concours.org.nz/'],['Как добраться','https://www.aucklandracing.co.nz/getting-here/'],['Изменения на линиях','https://at.govt.nz/bus-train-ferry/service-announcements/planned-rail-closures/']]
};
const V3_HIGHLIGHTS = [
  ELLERSLIE_SHOW,
  {
    id:'guide-the-strand-tauranga',when:'20–26 февраля',where:'Tauranga',
    short:'Набережная и железнодорожный мост Matapihi.',
    note:'От южного конца The Strand пройдите по 170-метровому настилу у гавани. Рядом с рестораном Harbourside есть переход под железной дорогой к Tunks Reserve. По линии ходят грузовые поезда к порту.',
    aliases:['Matapihi','Tunks Reserve','железная дорога','поезда','мост'],
    links:[['Городская набережная','https://www.tauranga.govt.nz/council/how-the-council-works/mayor-and-councillors/mayor-of-tauranga/mayors-news/artmid/28277/articleid/11749']]
  },
  {
    id:'wainui',when:'27 февраля · 06:20',where:'Gisborne',
    short:'Рассвет на пляже с видом на океан.',
    note:'Светать начнёт около 06:21, восход ожидается в 06:49 по местному времени. Для съёмки лучше быть на песке к 06:20. После завтрака можно продолжить путь к Makorori.',
    aliases:['рассвет','восход'],
    links:[['Места для съёмки','https://tairawhitigisborne.co.nz/see-and-do/tours-and-experiences/best-places-to-see-the-sunrise'],['Время восхода','https://sunrisealmanac.com/nz/gisborne/gisborne/2027/february/'],['Видео · 05:41','https://www.youtube.com/watch?v=d50rj_rxY6s&t=341s']]
  },
  {
    id:'maraetotara',name:'Maraetōtara Falls',coords:[-39.74815,176.93611],bases:['napier'],
    when:'28 февраля – 3 марта',where:'Hawke’s Bay',aliases:['водопад','Мараетотара'],
    short:'Водопад и природный бассейн у старой ГЭС.',
    note:'Совместите с Te Mata Peak и обедом в Havelock North. От города до водопада около 15 минут на машине в сторону Waimārama.',
    access:'На Maraetōtara Road выбирайте Middle carpark для тропы к подножию водопада. Верхняя парковка ведёт к вершине. Между ними нет оборудованной тропы. При высокой или прибывающей воде оставайтесь на берегу.',
    approach:'Maraetotara Falls Reserve, 394 Maraetotara Road, Maraetotara',
    links:[['Входы и условия','https://www.hastingsdc.govt.nz/hastings/reserves/maraetotara-falls/'],['Видео · 06:45','https://www.youtube.com/watch?v=d50rj_rxY6s&t=405s']]
  },
  {
    id:'mona-vale',name:'Mona Vale Gardens',coords:[-43.52330,172.60852],bases:['christchurch-first','christchurch'],
    when:'10 марта или во второй заезд',where:'Fendalton',aliases:['Фендалтон','Мона Вейл','розарий'],
    short:'Розарий, папоротники и мостики у реки Avon.',
    note:'По дороге из центра загляните в жилые кварталы Fendalton. В саду пройдите вдоль реки мимо усадьбы и розария. На дорожку длиной около километра закладывайте 20 минут в одну сторону и время на съёмку.',
    access:'Пешком заходите с Fendalton Road у домика привратника. На машине подъезжайте к парковке со стороны Mona Vale Avenue.',
    approach:'Mona Vale Gardens car park, Mona Vale Avenue, Christchurch',
    links:[['Видео · 20:39','https://www.youtube.com/watch?v=cQHQZT4_lgw&t=1239s'],['Розарий · 24:28','https://www.youtube.com/watch?v=cQHQZT4_lgw&t=1468s']]
  },
  {
    id:'lincoln-campus',name:'Lincoln University · Ivey Hall',coords:[-43.6440,172.46812],bases:['christchurch-first','christchurch'],
    when:'10 марта и повторно 19–23 марта',where:'Lincoln',aliases:['Линкольн','университет','Gerald Street','гараж'],
    short:'Кампус и жилые улицы Линкольна в будний день.',
    note:'Для первой прогулки начните с Gerald Street, загляните в жилые кварталы и кампус. После Квинстауна вернитесь к понравившимся улицам вечером. Сравните время в пути из центра, шум и ширину подъездов к гаражам.',
    access:'Метка у Ivey Hall. На схеме кампуса ищите Visitor Car Park. В 2026–2027 годах запланирован ремонт здания, ориентируйтесь на указатели на месте.',
    approach:'Lincoln University Visitor Car Park, Lincoln, Canterbury',
    links:[['План кампуса','https://www.lincoln.ac.nz/life-at-lincoln/campus-map/map/'],['Gerald Street','https://www.google.com/maps/search/?api=1&query=Gerald+Street+Lincoln+Canterbury+NZ'],['Выбор улиц · 05:25','https://www.youtube.com/watch?v=Vrnu2Gp25js&t=325s']]
  },
  {
    id:'highlands-museum',name:'Highlands Motorsport Park · Museum',coords:[-45.05612,169.16471],bases:['queenstown'],leg:'Queenstown → Dunedin',
    when:'15 марта · по пути в Dunedin',where:'Cromwell',aliases:['автодром','музей автоспорта','Хайлендс','автоспорт'],
    short:'Гоночные машины и виртуальный круг по трассе Highlands.',
    note:'По пути из Queenstown через Cromwell заложите 60–90 минут на музей. В билет входит зал Young Guns с виртуальными заездами, в том числе с Mad Mike и Хейденом Пэддоном.',
    access:'Сверните с SH6 на Sandflat Road. Обычные часы музея — 10:00–16:00. На дни соревнований проверьте расписание.',
    approach:'Highlands Motorsport Park, Sandflat Road, Cromwell',
    links:[['Музей и билеты','https://www.highlands.co.nz/highlands-museum']]
  },
  {
    id:'te-ara-atea',name:'Rolleston · Te Ara Ātea',coords:[-43.59490,172.38207],bases:['christchurch'],
    when:'19–23 марта · вместе с Lincoln',where:'Rolleston',aliases:['Роллестон','мастерская','3D','Wāhi Auaha'],
    short:'Библиотека с 3D-принтерами, робототехникой и музыкальным оборудованием.',
    note:'В пространстве Wāhi Auaha на первом этаже можно посмотреть, как устроена местная мастерская. После прогулки по центру сравните жилые улицы Rolleston с Линкольном.',
    access:'56 Tennyson Street. Для работы на оборудовании уточните доступ у сотрудников.',
    approach:'Te Ara Atea, 56 Tennyson Street, Rolleston',
    links:[['Что внутри','https://www.selwynlibraries.co.nz/your-libraries/te-ara-atea/spaces-in-te-ara-tea']]
  },
  {
    id:'church-pub',name:'The Church Pub',coords:[-43.53114,172.63942],bases:['christchurch'],
    when:'20 марта · субботний вечер',where:'Christchurch',aliases:['паб','живая музыка','Trinity Congregational Church'],
    short:'Живая музыка в здании бывшей церкви 1875 года.',
    note:'Начните вечер на New Regent Street, пройдите через Cathedral Junction к пабу и дальше к набережной Avon. По соседству есть небольшой ирландский паб Paddy’s McNaughton’s.',
    access:'124 Worcester Street, угол Manchester Street. Афишу на конкретный вечер проверьте у заведения.',
    mode:'walking',approach:'The Church Pub, 124 Worcester Street, Christchurch',
    links:[['Сайт паба','https://www.churchpub.co.nz/'],['Видео · 12:37','https://www.youtube.com/watch?v=SYBvoG5aTqQ&t=757s']]
  },
  {
    id:'dallington',name:'Dallington Landing · Red Zone',coords:[-43.52106,172.67358],bases:['christchurch'],
    when:'18–23 марта · по дороге к океану',where:'Christchurch',aliases:['Даллингтон','Avon River Corridor','красная зона','сады','City to Sea'],
    short:'Бывшие жилые кварталы и сады у реки Ōtākaro / Avon.',
    note:'После землетрясений дома снесли, а местами сохранились подъездные дорожки и плодовые деревья. Начните у Dallington Landing и пройдите по City to Sea до пешеходного моста. Затем можно поехать к пирсу New Brighton.',
    access:'Ориентир — Gayhurst Road. Метка у места для пикника на берегу. Следуйте указателям пешеходной дорожки.',
    approach:'Dallington Landing, Gayhurst Road, Christchurch',
    links:[['Маршрут вдоль реки','https://letstalk.ccc.govt.nz/waitai-coastal-burwood-linwood-community-board/make-day-it-along-city-sea-pathway'],['Карта плодовых деревьев','https://smartview.ccc.govt.nz/data/fruit-trees'],['Видео · 18:04','https://www.youtube.com/watch?v=W7LdLS09axk&t=1084s']]
  },
  {
    id:'guide-new-brighton-pier',when:'18–23 марта · после Dallington',where:'New Brighton',
    short:'Пирс и библиотека с окнами на океан.',
    note:'У начала пирса зайдите в New Brighton Library, 213 Marine Parade. В дождь или при сильном ветре здесь можно посидеть с видом на океан.',
    aliases:['библиотека','New Brighton Library','Нью Брайтон'],approach:'New Brighton Library, 213 Marine Parade, Christchurch',
    links:[['Часы библиотеки','https://christchurchcitylibraries.com/newbrighton/'],['Видео · 10:47','https://www.youtube.com/watch?v=Wc5za7BVWCs&t=647s']]
  },
  {
    id:'tranzalpine',name:'Christchurch Railway Station · TranzAlpine',coords:[-43.53993,172.60789],bases:['christchurch'],
    when:'22 марта · вариант на весь день',where:'Addington',aliases:['поезд','поездка на поезде','вокзал','железная дорога','Arthur’s Pass','Arthurs Pass','Транзальпайн'],
    short:'На поезде в Южные Альпы с возвращением в тот же день.',
    note:'По текущему расписанию выезд из Christchurch в 08:15, прибытие в Arthur’s Pass в 10:40. Обратный поезд отправляется в 16:35 и прибывает в Christchurch в 19:00. На прогулку и обед в горах останется около пяти с половиной часов.',
    access:'Метка у станции на Troup Drive в Addington. На обратном пути придите на платформу за 20 минут. До покупки сверьте оба рейса и наличие мест на одну дату. Билеты в смету поездки не входят.',
    approach:'Christchurch Railway Station, Troup Drive, Addington',
    links:[['Расписание и билеты','https://www.greatjourneysnz.com/scenic-trains/tranzalpine-train/timetable/'],['Станция Arthur’s Pass','https://www.greatjourneysnz.com/destinations/arthurs-pass/arthurs-pass-railway-station/']]
  }
];

function buildV3Places(bases, roadData) {
  const places=new Map(), byName=new Map(), byRoad=new Map();
  const normalize=name=>name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  function add(id,name,coords) {
    const type=PLACE_TYPE_BY_ID.get(id)||(id.startsWith('road-')?'road':'town');
    const place={id,name,coords,type,names:new Set([name]),bases:new Set(),legs:new Set(),locals:new Map(),roads:new Map()};
    places.set(id,place);byName.set(normalize(name),id);
    return place;
  }
  const tripLegs={kaikoura:'Nelson → Christchurch',lakes:'Christchurch → Queenstown',oamaru:'Dunedin → Christchurch'};
  for(const group of V3_DAY_TRIPS.groups) for(const id of group.places){
    const trip=V3_DAY_TRIPS.points[id],p=add(id,trip.name,trip.coords);
    p.trip=trip;p.group=group;
    group.bases.forEach(b=>p.bases.add(b));
    if(tripLegs[group.id])p.legs.add(tripLegs[group.id]);
  }
  for(const stop of KAIT_OUTING){
    const p=places.get(stop.id)||add(stop.id,stop.name,stop.coords);
    p.kait=stop;
    p.bases.add('nelson-city');
    for(const alias of stop.aliases||[]){
      p.names.add(alias);byName.set(normalize(alias),p.id);
    }
  }
  // Explicit equivalents from the itinerary. Nearby but distinct destinations
  // such as Glenorchy / Glenorchy Lagoon and Tolaga Bay / its wharf stay separate.
  const aliases={
    'Waiheke Island':'waiheke','Tāwharanui Regional Park':'tawharanui','Devonport':'northshore',
    'Piha Beach':'piha','Port Hills':'porthills','St Clair Beach Dunedin':'stclair',
    'Akaroa Banks Peninsula':'akaroa','Akaroa New Zealand':'akaroa','Sumner Beach Christchurch':'sumner',
    'Marahau Abel Tasman Coast Track':'marahau','Taiaroa Head Otago':'otago',
    'Lake Pukaki viewpoint':'pukaki','Oamaru':'oamaru'
  };
  for(const [name,id] of Object.entries(aliases))byName.set(normalize(name),id);
  for(const b of bases)for(const tuple of b.poi){
    const key=normalize(tuple[0]);
    const p=places.get(byName.get(key))||add('local-'+key.replaceAll(' ','-'),tuple[0],tuple.slice(1,3));
    p.bases.add(b.id);p.names.add(tuple[0]);p.locals.set(b.id,{base:b,tuple});
  }
  byName.set(normalize('Zealandia Te Māra a Tāne'),byName.get('zealandia'));
  byName.set(normalize('Glenorchy New Zealand'),byName.get('glenorchy'));
  for(const b of bases)for(const name of [...(b.places||[]),b.destination].filter(Boolean)){
    const key=normalize(name);
    let p=places.get(byName.get(key));
    if(!p){
      if(!V3_GUIDE_PINS[name])continue;
      const [lat,lon,note]=V3_GUIDE_PINS[name];
      p=add('guide-'+key.replaceAll(' ','-'),name,[lat,lon]);p.guideNote=note;
    }
    p.bases.add(b.id);p.names.add(name);
  }
  for(const {label} of plannedRoadLegs(bases).legs)for(const stop of roadData?.routes?.[label]||[]){
    const p=places.get(byName.get(normalize(stop.name)))||add('road-'+stop.id,stop.name,[stop.lat,stop.lon]);
    p.legs.add(label);p.names.add(stop.name);p.roads.set(label,stop);byRoad.set(stop.id,p.id);
  }
  for(const item of V3_HIGHLIGHTS){
    const p=item.coords?add(item.id,item.name,item.coords):places.get(item.id);
    p.highlight=item;
    for(const base of item.bases||[])p.bases.add(base);
    if(item.leg)p.legs.add(item.leg);
    for(const alias of item.aliases||[])p.names.add(alias);
  }
  return {places,byName:name=>places.get(byName.get(normalize(name))),byRoad:id=>places.get(byRoad.get(id))};
}
