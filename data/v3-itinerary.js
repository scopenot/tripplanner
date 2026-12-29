// Stop IDs identify visits. placeId links a visit to a shared city outline, photo and POIs.
const TAURANGA_VOLCANIC_VISITS = [
  {
    name:'Waimangu Volcanic Valley', coords:[-38.28451,176.38314],
    photo:{"title":"View over Frying Pan Lake in Waimangu Volcanic Valley.jpg","author":"Pseudopanax at English Wikipedia","license":"Public domain","licenseUrl":null,"url":"https://commons.wikimedia.org/wiki/File:View_over_Frying_Pan_Lake_in_Waimangu_Volcanic_Valley.jpg","src":"data/coastal-photos/waimangu.webp"},
    description:'Основной выезд из Tauranga. В долине видны парящие кратерные озёра Frying Pan Lake и Inferno Crater.',
    drive:'Ориентир из Tauranga — 1 ч 30 мин в одну сторону. Парковка у входа, 587 Waimangu Road.',
    walk:'До первой автобусной остановки — 1,5 км и около часа. До второй — 3,2 км и 1 ч 30 мин. Полный путь к озеру — 4 км и около 1 ч 45 мин. На подходе к Inferno Crater есть ступени.',
    access:'Пешеходный билет включает автобус между остановками в долине. Круиз по Lake Rotomahana можно добавить отдельно, на лето оператор советует бронировать заранее.',
    source:'https://waimanguvolcanicvalley1.rezdy.com/645383/self-guided-walk-only'
  },
  {
    name:'Wai-O-Tapu Thermal Wonderland', coords:[-38.35472,176.36753],
    photo:{"title":"ChampagnePool-Wai-O-Tapu rotated MC.jpg","author":"Christian Mehlführer, User:Chmehl","license":"CC BY 2.5","licenseUrl":"https://creativecommons.org/licenses/by/2.5","url":"https://commons.wikimedia.org/wiki/File:ChampagnePool-Wai-O-Tapu_rotated_MC.jpg","src":"data/coastal-photos/waiotapu.webp"},
    description:'Второй основной выезд. Дорожки ведут к Champagne Pool и яркому минеральному бассейну Devil’s Bath. На обратном пути удобно пообедать в Rotorua и заглянуть в Kuirau Park.',
    drive:'Из Tauranga около 93 км и 1 ч 20 мин в одну сторону. Парковка у визит-центра, 201 Waiotapu Loop Road.',
    walk:'На самостоятельную прогулку по оборудованным тропам заложите 1–1,5 часа.',
    access:'Вход платный. Отдельный показ гейзера Lady Knox начинается в 10:15, оператор просит приехать к 9:45. Для прогулки по самому парку можно приехать позже. У гейзера своя парковка.',
    source:'https://www.waiotapu.co.nz/plan-your-visit/'
  },
  {
    name:'Kuirau Park', coords:[-38.13302,176.24196],
    photo:{"title":"Kuirau Park in Rotorua 01.jpg","author":"Krzysztof Golik","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","url":"https://commons.wikimedia.org/wiki/File:Kuirau_Park_in_Rotorua_01.jpg","src":"data/coastal-photos/kuirau.webp"},
    description:'Короткая бесплатная остановка в центре Rotorua. На дорожках парка встречаются грязевые бассейны, горячие источники и кратерное озеро.',
    drive:'Из Tauranga около часа на машине. Бесплатная парковка у парка, ориентир — Pukuatua Street и Ranolf Street.',
    walk:'15–30 минут на короткую прогулку. Есть термальная ванночка для ног, столики для пикника и туалеты.',
    access:'Вход свободный. Можно совместить с обедом в Rotorua в день поездки в Wai-O-Tapu.',
    source:'https://www.rotoruanz.com/visit/things-to-do/kuirau-park'
  },
  {
    name:'Orakei Korako', coords:[-38.47382,176.14303],
    photo:{"title":"Panoramic view from lookout across Orakei Korako geothermal park.jpg","author":"Pseudopanax at English Wikipedia","license":"Public domain","licenseUrl":null,"url":"https://commons.wikimedia.org/wiki/File:Panoramic_view_from_lookout_across_Orakei_Korako_geothermal_park.jpg","src":"data/coastal-photos/orakei.webp"},
    description:'Запасной вариант между Rotorua и Taupō. К кремнезёмным террасам на другом берегу озера доставляет небольшой паром.',
    drive:'Около двух часов из Tauranga или 45 минут из Rotorua. Оставьте машину у визит-центра, 494 Orakeikorako Road.',
    walk:'Самостоятельная петля по настилам и ступеням занимает 1–2 часа. Кафе находится на стороне визит-центра.',
    access:'Переправа входит в билет. Паром отправляется по запросу, предварительная бронь по правилам оператора необязательна.',
    source:'https://www.orakeikorako.co.nz/visit'
  }
];

function buildV3(bases) {
  const stay = (id, n, changes = {}) => ({...bases.find(b => b.id === id), n, ...changes});
  return [
    stay('auckland', 7, {
      desc:'14 февраля с 10:00 до 16:00 — Classic Cover Ellerslie Car Show. До ипподрома удобно ехать поездом до Greenlane. '+bases.find(b=>b.id==='auckland').desc,
    }),
    {
      id:'hamilton', name:'Hamilton', lat:-37.783333, lon:175.283333, n:0, budget:[0,0],
      desc:'20 февраля по пути из Auckland в Tauranga остановитесь в Hamilton. Для одной прогулки выберите тематические сады Hamilton Gardens или набережную реки Waikato в центре.',
      practical:'Оставьте время на вторую часть переезда до Tauranga. В Hamilton можно пообедать и заправиться.',
      poi:[['Hamilton Gardens',-37.8046,175.3039,'Тематические сады на берегу Waikato'],['Waikato Museum',-37.7897,175.2858,'Музей у городской набережной']]
    },
    {
      id:'tauranga', name:'Tauranga', lat:-37.685833, lon:176.166667, n:6, budget:[170,250],
      desc:'Пройдите по набережной The Strand к железнодорожному мосту Matapihi и переходу под путями. В Mount Maunganui пройдите вдоль океанского пляжа к подножию Mauao.',
      areas:'Центр Tauranga удобен для кафе и поездок по заливу. Mount Maunganui подойдёт, если хочется ходить к пляжу пешком.',
      trips:'Для дня у моря подойдут Mount Maunganui и Pāpāmoa Beach. Для вулканического дня выберите Waimangu. Ещё один вариант — Wai-O-Tapu с остановкой в Kuirau Park и обедом в Rotorua. Orakei Korako оставьте в запасе.',
      practical:'При выборе жилья у пляжа уточните парковку. За продуктами и топливом удобно заехать перед выездом на восток к Gisborne.',
      destination:'Papamoa Beach',places:['The Strand Tauranga','Mount Maunganui Main Beach','Papamoa Beach'],
      poi:[['Mauao',-37.63,176.171,'Вулканический холм над гаванью. Перед прогулкой проверьте доступность троп.'],['Tauranga Art Gallery',-37.6831,176.1691,'Художественная галерея в центре города'],...TAURANGA_VOLCANIC_VISITS.map(v=>[v.name,...v.coords,v.description])]
    },
    stay('gisborne',2),stay('napier',3,{
      trips:'Из Napier можно съездить на Te Mata Peak, пообедать в Havelock North и продолжить путь к Maraetōtara Falls. Другой вариант на полдня — винодельни Hawke’s Bay с трансфером.'
    }),
    stay('wellington',3,{practical:'Заранее уточните парковку при жилье. Перед переправой 6 марта проверьте терминал и время регистрации автомобиля в бронировании.'}),
    {
      ...stay('nelson',3), id:'nelson-city', boundaryId:'nelson', name:'Nelson', lat:-41.270833, lon:173.283889,
      desc:'От собора Christ Church спуститесь к кафе и галереям в центре Nelson. Историю региона можно посмотреть в Nelson Provincial Museum, а ремесленные мастерские — в Founders Heritage Park.',
      areas:'В центре удобно ходить в музеи и рестораны. Tāhunanui подойдёт для отдыха у пляжа.',
      practical:'Перед поездкой к Abel Tasman купите продукты в Nelson. Для прогулки на водном такси уточните пирс отправления и время обратного рейса.',
      poi:[['Christ Church Cathedral',-41.276,173.284,'Собор и лестница над Trafalgar Street'],['Nelson Provincial Museum',-41.2745,173.283,'Коллекция по истории региона'],['Founders Heritage Park',-41.261667,173.296944,'Исторические здания и мастерские'],...bases.find(b=>b.id==='nelson').poi.filter(p=>['Kaiteriteri','Rabbit Island'].includes(p[0]))]
    },
    stay('christchurch',2,{id:'christchurch-first',placeId:'christchurch',
      desc:'Первый заезд в Christchurch. После переезда из Nelson оставьте вечер для Riverside Market, а следующий день — для Botanic Gardens и прогулки вдоль Avon River.',
      trips:'10 марта можно заглянуть в Mona Vale и Fendalton, затем съездить в Lincoln. Для сравнения вернитесь в Lincoln во второй заезд, в будний вечер. Ещё два варианта для короткой поездки — Port Hills и Sumner.',
      practical:'На две ночи удобно выбрать жильё с парковкой. Перед дорогой в Queenstown заправьтесь и купите продукты для остановок у озёр.',destination:'Sumner Beach Christchurch'
    }),
    stay('queenstown',4,{
      practical:bases.find(b=>b.id==='queenstown').practical+' 15 марта на пути в Dunedin через Cromwell можно заглянуть в музей Highlands.'
    }),
    {
      id:'dunedin', name:'Dunedin', lat:-45.874167, lon:170.503611, n:3, budget:[150,220],
      desc:'Начните прогулку на площади Octagon, затем спуститесь к мозаикам и фасаду железнодорожного вокзала. По соседству музей Toitū рассказывает историю города и его жителей.',
      trips:'На отдельный день оставьте Otago Peninsula: вдоль гавани можно доехать до Taiaroa Head. Для короткого выезда из центра подойдёт побережье St Clair.',
      areas:'В центре удобно ходить пешком к вокзалу и музеям. St Clair подойдёт для прогулок по океанской набережной.',
      practical:'На полуостров удобнее выезжать с полным баком и запасом времени для остановок. Для экскурсий к колониям птиц уточняйте часы и условия посещения у оператора.',
      destination:'Taiaroa Head Otago',places:['St Clair Beach Dunedin','Royal Albatross Centre'],
      poi:[['The Octagon',-45.874167,170.503611,'Центральная площадь и кафе'],['Dunedin Railway Station',-45.875278,170.508889,'Исторический вокзал'],['Toitū Otago Settlers Museum',-45.877521,170.505795,'Музей истории Отаго']]
    },
    stay('christchurch',7,{
      desc:'На второй заезд оставьте Dallington Landing и пирс New Brighton. Сравните жилые улицы Lincoln и Rolleston. В субботу 20 марта прогуляйтесь по New Regent Street до The Church Pub.',
      trips:'Поезд TranzAlpine до Arthur’s Pass и обратно — вариант на весь день 22 марта. Для поездки на машине выберите Akaroa или Port Hills и Lyttelton до возврата автомобиля 24 марта.'
    })
  ];
}
