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
  return {places,byName:name=>places.get(byName.get(normalize(name))),byRoad:id=>places.get(byRoad.get(id))};
}
