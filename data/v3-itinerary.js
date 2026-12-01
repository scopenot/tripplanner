// Stop IDs identify visits. placeId links a visit to a shared city outline, photo and POIs.
function buildV3(bases) {
  const stay = (id, n, changes = {}) => ({...bases.find(b => b.id === id), n, ...changes});
  return [
    stay('auckland', 7),
    {
      id:'hamilton', name:'Hamilton', lat:-37.783333, lon:175.283333, n:0, budget:[0,0],
      desc:'20 февраля по пути из Auckland в Tauranga остановитесь в Hamilton. Для одной прогулки выберите тематические сады Hamilton Gardens или набережную реки Waikato в центре.',
      practical:'Оставьте время на вторую часть переезда до Tauranga. В Hamilton можно пообедать и заправиться.',
      poi:[['Hamilton Gardens',-37.8046,175.3039,'Тематические сады на берегу Waikato'],['Waikato Museum',-37.7897,175.2858,'Музей у городской набережной']]
    },
    {
      id:'tauranga', name:'Tauranga', lat:-37.685833, lon:176.166667, n:6, budget:[170,250],
      desc:'На набережной The Strand удобно совместить прогулку по гавани с обедом в центре. В Mount Maunganui пройдите вдоль океанского пляжа к подножию Mauao.',
      areas:'Центр Tauranga удобен для кафе и поездок по заливу. Mount Maunganui подойдёт, если хочется ходить к пляжу пешком.',
      trips:'Отведите день на побережье Bay of Plenty. От Mount Maunganui продолжите вдоль берега до Pāpāmoa Beach.',
      practical:'При выборе жилья у пляжа уточните парковку. За продуктами и топливом удобно заехать перед выездом на восток к Gisborne.',
      destination:'Papamoa Beach',places:['The Strand Tauranga','Mount Maunganui Main Beach','Papamoa Beach'],
      poi:[['Mauao',-37.63,176.171,'Вулканический холм над гаванью. Перед прогулкой проверьте доступность троп.'],['Tauranga Art Gallery',-37.6831,176.1691,'Художественная галерея в центре города']]
    },
    stay('gisborne',2),stay('napier',3),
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
      trips:'На короткий выезд подойдут Port Hills или пляж Sumner. Более долгую поездку в Akaroa можно оставить на второй заезд.',
      practical:'На две ночи удобно выбрать жильё с парковкой. Перед дорогой в Queenstown заправьтесь и купите продукты для остановок у озёр.',destination:'Sumner Beach Christchurch'
    }),
    stay('queenstown',4),
    {
      id:'dunedin', name:'Dunedin', lat:-45.874167, lon:170.503611, n:3, budget:[150,220],
      desc:'Начните прогулку на площади Octagon, затем спуститесь к мозаикам и фасаду железнодорожного вокзала. По соседству музей Toitū рассказывает историю города и его жителей.',
      trips:'На отдельный день оставьте Otago Peninsula: вдоль гавани можно доехать до Taiaroa Head. Для короткого выезда из центра подойдёт побережье St Clair.',
      areas:'В центре удобно ходить пешком к вокзалу и музеям. St Clair подойдёт для прогулок по океанской набережной.',
      practical:'На полуостров удобнее выезжать с полным баком и запасом времени для остановок. Для экскурсий к колониям птиц уточняйте часы и условия посещения у оператора.',
      destination:'Taiaroa Head Otago',places:['St Clair Beach Dunedin','Royal Albatross Centre'],
      poi:[['The Octagon',-45.874167,170.503611,'Центральная площадь и кафе'],['Dunedin Railway Station',-45.875278,170.508889,'Исторический вокзал'],['Toitū Otago Settlers Museum',-45.877521,170.505795,'Музей истории Отаго']]
    },
    stay('christchurch',7)
  ];
}
