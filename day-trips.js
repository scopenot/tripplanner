function setupDayTrips() {
  const toggle=$('poiLayer'), tab=$('tripsTab'), dialog=$('tripDialog');
  const layer=L.layerGroup(), markers=new Map();
  const park=V3_DAY_TRIPS.groups.find(g=>g.id==='abel'), parkTitle='Национальный парк Абель-Тасман';
  const pane=map.createPane('tripPane');
  pane.style.zIndex='675';
  const parkLabel=L.marker(V3_DAY_TRIPS.points.anchorage.coords,{
    pane:'tripPane',alt:parkTitle,zIndexOffset:150,
    icon:L.divIcon({className:'trip-park-label',html:'Абель-Тасман',iconSize:[108,25],iconAnchor:[121,13]})
  }).on('add',e=>e.target.getElement().setAttribute('aria-label',parkTitle))
    .bindTooltip('Пляжи и прибрежные тропы для выезда из Nelson.',{className:'place-preview'})
    .on('click',openPark);
  let catalogue, filter='', type='', query='', selected='', origin='';
  const typeEntries=Object.entries(PLACE_TYPES);
  const mapIcons=new Map(typeEntries.map(([key])=>[key,L.divIcon({
    className:'trip-marker',html:placeSymbol(key),iconSize:[22,22],iconAnchor:[11,11]
  })]));
  $('placeTypeKey').innerHTML=typeEntries.map(([key,t])=>'<div>'+placeSymbol(key)+esc(t.label)+'</div>').join('');

  function baseName(id) {
    if(id==='christchurch-first')return 'Christchurch · 9–11 марта';
    if(id==='christchurch')return 'Christchurch · 18–25 марта';
    return BASES.find(b=>b.id===id)?.name||id;
  }
  function link(href,label) {
    return '<a href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
  }
  function pointButton(p,baseId) {
    return '<button type="button" data-trip-point="'+esc(p.id)+'"'+(baseId?' data-base="'+esc(baseId)+'"':'')+' data-cloud-control title="'+esc(PLACE_TYPES[p.type].label)+'">'+placeSymbol(p.type)+esc(p.name)+'</button>';
  }
  function matchesContext(p) {
    return !filter||p.bases.has(filter)||p.legs.has(filter);
  }
  function visiblePlaces() {
    const fold=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-‐‑–]/g,' ').trim();
    const term=fold(query);
    return [...catalogue.places.values()].filter(p=>matchesContext(p)&&(!type||p.type===type)&&
      (!term||[...p.names,p.group?.title,p.group===park?parkTitle:''].some(t=>t&&fold(t).includes(term))));
  }
  function drawResults(visible) {
    $('catalogueResults').innerHTML=visible.length?visible.sort((a,b)=>a.name.localeCompare(b.name,'en')).map(p=>pointButton(p)).join(''):'Места не найдены';
    $('cataloguePark').hidden=!visible.some(p=>p.group===park);
  }
  function drawList() {
    const opts=(items)=>items.map(([id,name])=>'<option value="'+esc(id)+'"'+(filter===id?' selected':'')+'>'+esc(name)+'</option>').join('');
    tab.innerHTML='<label class="trip-filter">Город или переезд<select id="tripFilter"><option value="">Весь маршрут</option><optgroup label="Базы и транзит">'+opts(BASES.map(b=>[b.id,baseName(b.id)]))+'</optgroup><optgroup label="Переезды">'+opts(plannedRoadLegs(BASES).legs.map(l=>[l.label,l.label]))+'</optgroup></select></label>'+
      '<label class="trip-filter">Тип места<select id="placeType"><option value="">Все типы</option>'+typeEntries.map(([key,t])=>'<option value="'+key+'"'+(key===type?' selected':'')+'>'+esc(t.label)+'</option>').join('')+'</select></label>'+
      '<label class="trip-filter">Найти место<input type="search" id="placeSearch" placeholder="Название места" value="'+esc(query)+'"></label>'+
      '<button class="trip-base-link" type="button" data-abel-park id="cataloguePark">'+parkTitle+'</button><div class="trip-group" id="catalogueResults"></div>';
    drawResults(visiblePlaces());
    $('tripFilter').onchange=e=>{filter=e.target.value;refreshView();fitVisible()};
    $('placeType').onchange=e=>{type=e.target.value;refreshView();fitVisible()};
    $('placeSearch').oninput=e=>{query=e.target.value;refreshView()};
  }
  function refreshView(){
    const visible=visiblePlaces();drawResults(visible);drawMarkers(visible);
  }
  function fitVisible() {
    if(markers.size)map.fitBounds([...markers.values()].map(m=>m.getLatLng()),{padding:[35,35],maxZoom:12,animate:false});
  }
  function labelPoint(marker,id) {
    const permanent=map.getZoom()>=13;
    if(marker.getTooltip()?.options.permanent===permanent)return;
    const p=catalogue.places.get(id);
    const description=p.trip?.preview||p.locals.values().next().value?.tuple[3]||p.guideNote||p.roads.values().next().value?.note||PLACE_TYPES[p.type].label;
    const sentences=description.match(/[^.!?]+[.!?]*/g)||[description];
    const preview=sentences[0].length<30&&sentences[1]?sentences.slice(0,2).join(''):sentences[0];
    const content=()=>{
      const expanded=!permanent||marker.getElement()?.matches(':hover, :focus-visible');
      return '<b>'+esc(p.name)+'</b>'+(expanded?'<span>'+esc(preview.trim())+'</span>':'');
    };
    marker.unbindTooltip().bindTooltip(content,{permanent,direction:'auto',offset:[0,0],className:'place-preview'});
  }
  function drawMarkers(visible=visiblePlaces()) {
    layer.clearLayers();markers.clear();parkLabel.remove();
    $('tripCount').textContent=visible.length;
    if(currentPlan!=='v3'||!toggle.checked){layer.remove();return}
    for(const p of visible){
      const marker=L.marker(p.coords,{pane:'tripPane',icon:mapIcons.get(p.type),keyboard:true,bubblingMouseEvents:false});
      const updateLabel=()=>{if(marker.getTooltip()?.options.permanent)marker.getTooltip().update()};
      marker.on('add',()=>{
        const el=marker.getElement();
        el.setAttribute('aria-label',p.name+' · '+PLACE_TYPES[p.type].label);
        el.addEventListener('focus',updateLabel);el.addEventListener('blur',updateLabel);
        el.addEventListener('keydown',e=>{
          if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();openPoint(p.id)}
        });
      });
      labelPoint(marker,p.id);
      marker.on('mouseover mouseout',updateLabel).on('click',()=>openPoint(p.id)).addTo(layer);markers.set(p.id,marker);
    }
    layer.addTo(map);
    if(visible.some(p=>p.group===park))parkLabel.addTo(map);
  }
  map.on('zoomend',()=>markers.forEach(labelPoint));
  function focusPark() {
    if(dialog.open)dialog.close();resetMapSelection();
    filter=park.bases[0];type='';query='';toggle.checked=true;drawList();drawMarkers();
    if(window.matchMedia('(max-width:850px)').matches)setSheetOpen(false);
    map.invalidateSize();
    map.fitBounds(park.places.map(id=>catalogue.places.get(id).coords),{paddingTopLeft:[Math.min(126,map.getSize().x/3),35],paddingBottomRight:[30,35],maxZoom:13,animate:false});
  }
  function openPark() {
    if(currentPlan!=='v3')return;
    $('tripContent').innerHTML='<small>'+esc(park.title)+' · из Nelson</small><h2 id="tripTitle">'+parkTitle+'</h2><p>'+esc(park.summary)+'</p><div class="trip-actions"><button type="button" id="parkLocate">Показать весь выезд на карте</button></div><h3>Остановки и прогулки</h3><div class="trip-actions">'+park.places.map(id=>pointButton(catalogue.places.get(id))).join('')+'</div>';
    $('parkLocate').onclick=focusPark;selected='';
    if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
  }
  function directions(p) {
    const base=BASES.find(b=>b.id===origin);
    const params=new URLSearchParams({api:'1',destination:p.trip?p.trip.parking+' New Zealand':p.coords.join(','),travelmode:'driving'});
    if(base)params.set('origin',base.name+' New Zealand');
    if(p.group?.id==='kaikoura')params.set('waypoints','Blenheim New Zealand');
    return 'https://www.google.com/maps/dir/?'+params;
  }
  function photoFigure(photo,caption) {
    return '<figure><img src="'+esc(photo.src)+'" alt="'+esc(caption)+'"><figcaption>'+esc(caption)+' · '+link(photo.url,photo.author)+' · '+(photo.licenseUrl?link(photo.licenseUrl,photo.license):esc(photo.license))+'</figcaption></figure>';
  }
  function dayDetails(p) {
    const t=p.trip,g=p.group,[km,min]=t.from[origin],origins=Object.keys(t.from);
    const choose=origins.length>1?'<label>Откуда ехать<select id="tripOrigin">'+origins.map(id=>'<option value="'+id+'"'+(id===origin?' selected':'')+'>'+esc(baseName(id))+'</option>').join('')+'</select></label>':'';
    const drive='Из '+baseName(origin)+' · ≈ '+Math.round(km)+' км · '+formatDuration(min)+(t.access?' '+t.access:'')+'. В одну сторону, без остановок и пробок.';
    const rows=[['Прогулка',t.walk],['Сложность',t.difficulty],['Парковка и подъезд',t.parking],['Пляж и купание',t.water],['Кафе и удобства',t.services],['Платность',t.fee],['Погода и приливы',t.conditions]];
    const photo=t.photo,caption=({pitt:'Anchorage Bay · начало петли Pitt Head',glenorchy:'Набережная Glenorchy · начало прогулки',whalers:'Побережье полуострова Kaikōura'})[p.id]||p.name;
    return photoFigure(photo,caption)+
      choose+'<p class="trip-drive">'+esc(drive)+'</p><p>'+esc(g.summary)+'</p><dl>'+rows.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl><p class="trip-intro">Тарифы и доступ к тропам уточняйте перед выездом.</p>';
  }
  function showPoint(p) {
    const local=p.locals.get(filter)||p.locals.values().next().value, road=p.roads.get(filter)||p.roads.values().next().value;
    const details=[local&&poiDetailForCity(local.base,local.tuple),road&&poiDetailForRoad(road)].filter(Boolean);
    const visit=TAURANGA_VOLCANIC_VISITS.find(v=>v.name===p.name);
    const text=[...new Set([p.guideNote,...details.flatMap(d=>[d.description,d.conditions])].filter(Boolean))];
    const tags=[...new Set(details.flatMap(d=>d.tags||[]))];
    const contexts=[...[...p.bases].map(baseName),...p.legs];
    const mapSearch='https://www.google.com/maps/search/?api=1&query=';
    const card=$('tripContent');
    const actions=[link(directions(p),p.trip?'Маршрут к подъезду':'Маршрут'),link(mapSearch+encodeURIComponent(p.coords.join(',')),'Google Maps')];
    if(p.trip)actions.push(link(mapSearch+encodeURIComponent(p.trip.parking+' New Zealand'),'Парковка'),link('https://www.linz.govt.nz/products-services/tides-and-tidal-streams/tide-predictions','Приливы'));
    actions.push(link('https://www.windy.com/?'+p.coords.join(',')+',12','Погода'));
    if(p.group?.source)actions.push(link(p.group.source,'Условия посещения'));
    if(visit)actions.push(link(visit.source,'Официальный сайт'));
    if(road?.serviceSearch)for(const [tag,term] of Object.entries({'АЗС':'fuel','Кафе':'cafe','Продукты':'supermarket','Магазины':'shops'})){
      if(road.tags?.includes(tag))actions.push(link(mapSearch+encodeURIComponent(term+' near '+road.name+' New Zealand'),tag+' поблизости'));
    }
    card.innerHTML='<small>'+esc(contexts.join(' · '))+'</small><h2 id="tripTitle">'+esc(p.name)+'</h2><p class="place-kind">'+placeSymbol(p.type)+esc(PLACE_TYPES[p.type].label)+'</p>'+
      (p.group===park?'<button type="button" class="trip-base-link" data-abel-park>'+parkTitle+'</button>':'')+
      (p.trip?dayDetails(p):visit?photoFigure(visit.photo,visit.name):'<div class="cloud-image"></div><small class="cloud-photo-credit" hidden><a class="cloud-photo-source" target="_blank" rel="noopener"></a> <a class="cloud-photo-license" target="_blank" rel="noopener" hidden></a></small>')+
      text.map(t=>'<p>'+esc(t)+'</p>').join('')+(visit?'<dl><dt>Дорога из Tauranga</dt><dd>'+esc(visit.drive)+'</dd><dt>Прогулка</dt><dd>'+esc(visit.walk)+'</dd><dt>Посещение</dt><dd>'+esc(visit.access)+'</dd></dl>':'')+tagHtml(tags)+'<div class="trip-actions"><button type="button" id="tripLocate">На карте</button>'+actions.join('')+'</div>';
    if(!p.trip&&!visit)fillCloudPhoto(card,details[0]||{name:p.name,lat:p.coords[0],lon:p.coords[1],mapsQuery:p.name+' New Zealand'});
    if($('tripOrigin'))$('tripOrigin').onchange=e=>{origin=e.target.value;showPoint(p)};
    $('tripLocate').onclick=()=>{
      dialog.close();resetMapSelection();
      if(!visiblePlaces().some(place=>place.id===p.id)){filter='';type='';query='';drawList()}
      toggle.checked=true;drawMarkers();
      if(window.matchMedia('(max-width:850px)').matches)setSheetOpen(false);
      map.invalidateSize();map.setView(p.coords,Math.max(map.getZoom(),13));markers.get(p.id)?.openTooltip();
    };
  }
  function openPoint(id,baseId) {
    const p=catalogue.places.get(id);if(currentPlan!=='v3'||!p)return;
    selected=id;const origins=Object.keys(p.trip?.from||{});
    origin=origins.length?([baseId,filter].find(b=>origins.includes(b))||origins[0]):(baseId||(p.bases.has(filter)?filter:p.bases.values().next().value));
    const local=p.locals.get(currentContext?.id);
    if(currentContext?.kind==='city'&&local&&toggle.checked)hoverPoi(local.base,local.tuple);
    showPoint(p);if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
    if(!poiDetailsData&&(p.locals.size||p.roads.size))loadPoiDetails().then(data=>{if(data&&dialog.open&&selected===id)showPoint(p)});
  }
  function refreshCatalogue(){
    if(currentPlan!=='v3')return;
    catalogue=buildV3Places(BASES,roadsidePoiData);drawList();drawMarkers();
    if(dialog.open&&selected&&catalogue.places.has(selected))showPoint(catalogue.places.get(selected));
  }
  function sync() {
    const enabled=currentPlan==='v3';$('tripsButton').hidden=!enabled;$('tripCount').hidden=!enabled;
    document.querySelector('[data-tab="detail"]').textContent=enabled?'База':'Место';
    document.body.classList.toggle('unified-places',enabled);
    if(dialog.open)dialog.close();
    if(!enabled&&$('tripsButton').classList.contains('active'))document.querySelector('[data-tab="route"]').click();
    filter='';type='';query='';
    if(enabled)refreshCatalogue();else{layer.remove();markers.clear();parkLabel.remove()}
  }
  document.addEventListener('click',e=>{
    if(currentPlan!=='v3')return;
    if(e.target.closest('[data-abel-park]')){openPark();return}
    const point=e.target.closest('[data-trip-point]');if(point){openPoint(point.dataset.tripPoint,point.dataset.base);return}
    const btn=e.target.closest('[data-trips-base]');if(!btn)return;
    openBasePlaces(btn.dataset.tripsBase,'');
  },true);
  function openBasePlaces(baseId,placeType) {
    filter=baseId;type=placeType;query='';closeExpandedCloud();toggle.checked=true;drawList();drawMarkers();$('tripsButton').click();
    if(window.matchMedia('(max-width:850px)').matches)setSheetOpen(!placeType);
    map.invalidateSize();
    if(baseId==='tauranga'&&placeType==='geothermal')map.fitBounds(TAURANGA_VOLCANIC_VISITS.map(v=>v.coords),{padding:[35,35],maxZoom:12,animate:false});
    else fitVisible();
  }
  toggle.addEventListener('change',()=>{if(currentPlan==='v3')drawMarkers()});
  $('closeTrip').onclick=()=>dialog.close();
  dialog.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation()});
  dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
  return {sync,openPark,focusPark,refreshCatalogue,openPoint,openBasePlaces,
    byName:name=>catalogue.byName(name),
    forBase:id=>[...catalogue.places.values()].filter(p=>p.bases.has(id)),
    forLegs:labels=>[...catalogue.places.values()].filter(p=>labels.some(l=>p.legs.has(l))),
    pointButton};
}
