// One primary activity per place, shared by every visit and driving leg.
const PLACE_TYPES = {
  geothermal: {
    label:'Вулканы и термальные источники', color:'#a43c25',
    path:'M2 20l7-12 3 3 3-3 7 12z M9 15l3-4 3 4 M10 6c-3-3 3-2 0-5 M15 5c-2-2 2-2 1-4',
    ids:'local-waimangu-volcanic-valley local-wai-o-tapu-thermal-wonderland local-kuirau-park local-orakei-korako local-mauao local-mount-eden hotwater road-morere'
  },
  coast: {
    label:'Пляжи и побережье', color:'#15648c',
    path:'M2 13q3-4 6 0t6 0t6 0 M2 18q3-4 6 0t6 0t6 0 M5 8a4 4 0 0 1 8 0',
    ids:'cathedral hahei split-apple breaker-bay kaiteriteri little-kaiteriteri anchorage pukatea omaha waiheke piha waihi orokawa wainui makorori kapiti stclair moeraki sumner taylors local-mission-bay local-tolaga-bay guide-muriwai-beach guide-mount-maunganui-main-beach guide-papamoa-beach guide-midway-beach guide-oriental-bay guide-tahunanui-beach'
  },
  nature: {
    label:'Природа и прогулки', color:'#276442',
    path:'M12 2l6 8h-3l5 7H4l5-7H6z M12 17v5',
    ids:'riuwaka marahau pitt tawharanui rabbit tekapo pukaki glenorchy wanaka otago local-hamilton-gardens local-rere-falls local-rere-rockslide local-zealandia local-queenstown-gardens local-lake-hayes guide-auckland-domain guide-wellington-botanic-garden guide-avon-river-christchurch guide-christchurch-botanic-gardens guide-royal-albatross-centre road-pelorus road-roaring-meg'
  },
  views: {
    label:'Панорамы и смотровые', color:'#684e94',
    path:'M2 19l7-12 4 6 3-5 6 11z M6 12l3 2 2-3',
    ids:'lagoon-view kaka-pah honeymoon-bay temata kean whalers porthills local-east-cape local-cape-kidnappers local-mount-victoria local-skyline-queenstown guide-titirangi-kaiti-hill guide-bluff-hill-lookout road-tutira road-rimutaka road-lindis'
  },
  town: {
    label:'Город и культура', color:'#515b78',
    path:'M2 8l10-5 10 5z M5 11v7 M10 11v7 M15 11v7 M20 11v7 M2 21h20',
    ids:'whitianga northshore rotorua havelock petone kaikoura arrowtown cromwell oamaru akaroa lyttelton local-viaduct-harbour local-wynyard-quarter local-waikato-museum local-tauranga-art-gallery local-art-deco-district local-ahuriri local-te-papa local-waterfront local-karori local-christ-church-cathedral local-nelson-provincial-museum local-founders-heritage-park local-christchurch-cbd local-frankton local-queenstown-waterfront local-glenorchy local-kawarau-bridge local-the-octagon local-toitu-otago-settlers-museum guide-britomart guide-the-strand-tauranga guide-tolaga-bay-wharf guide-marine-parade-napier guide-cuba-street-wellington guide-nelson-waterfront guide-new-brighton-pier'
  },
  food: {
    label:'Еда, рынки и винодельни', color:'#814c23',
    path:'M5 3v6q0 3 3 3t3-3V3 M8 3v18 M18 3q-4 4-4 10h4 M18 3v18',
    ids:'catalina-bay matakana mapua local-gisborne-wineries local-hawke-s-bay-wineries local-remarkables-market guide-mission-estate-winery-napier guide-riverside-market-christchurch'
  },
  motorsport: {
    label:'Автомобили и автоспорт', color:'#af3f51',
    path:'M5 22V3h15v12H5 M5 9h15 M10 3v12 M15 3v12 M6 4l3 4 M11 10l3 4 M16 4l3 4',
    ids:'ellerslie highlands-museum'
  },
  rail: {
    label:'Поезда и вокзалы', color:'#096e72',
    path:'M5 5q0-3 7-3t7 3v10q0 3-3 3H8q-3 0-3-3z M5 11h14 M12 3v8 M8 14h1 M15 14h1 M8 18l-3 4 M16 18l3 4',
    ids:'tranzalpine local-dunedin-railway-station'
  },
  road: {
    label:'Остановки в дороге', color:'#485e66',
    path:'M3 16v-4l3-6h12l3 6v5H3z M4 11h16 M6 17v3 M18 17v3 M6 14h2 M16 14h2',
    ids:'road-huntly road-cambridge road-whakatane road-opotiki road-wairoa road-waipukurau road-dannevirke road-masterton road-featherston road-havelock road-murchison road-geraldine road-fairlie road-omarama road-alexandra road-roxburgh road-timaru'
  }
};
const PLACE_TYPE_BY_ID=new Map(Object.entries(PLACE_TYPES).flatMap(([type,definition])=>
  definition.ids.split(' ').map(id=>[id,type])));

function placeSymbol(type) {
  const {color,path}=PLACE_TYPES[type];
  return '<span class="place-symbol" aria-hidden="true" style="--symbol-color:'+color+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg></span>';
}
