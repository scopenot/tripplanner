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
    return '<button type="button" data-trip-point="'+esc(p.id)+'"'+(baseId?' data-base="'+esc(baseId)+'"':'')+' data-cloud-control title="'+esc(PLACE_TYPES[p.type].label)+'">'+placeSymbol(p.type)+esc(optionalPrefix(p.highlight)+p.name)+'</button>';
  }
  const outing='kaiteriteri-area', outingTitle='Kaiteriteri и окрестности';
  const highlights='highlights', highlightsTitle='Выставка и идеи по маршруту';
  const optional='optional', optionalTitle='По желанию';
  function optionalPrefix(idea) {
    return idea?.optional?optionalTitle+' · ':'';
  }
  function matchesContext(p) {
    if(filter===optional)return !!p.highlight?.optional;
    if(filter===highlights)return !!p.highlight;
    if(filter===outing)return !!p.kait;
    return !filter||p.bases.has(filter)||p.legs.has(filter);
  }
  function visiblePlaces() {
    const fold=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-‐‑–]/g,' ').trim();
    const term=fold(query);
    return [...catalogue.places.values()].filter(p=>matchesContext(p)&&(!type||p.type===type)&&
      (!term||[...p.names,p.highlight?.short,p.highlight?.where,p.group?.title,p.group===park?parkTitle:'',p.kait?outingTitle:'',p.kait?.short].some(t=>t&&fold(t).includes(term))));
  }
  function drawResults(visible) {
    const active=filter===outing||filter===highlights||filter===optional;
    $('cataloguePark').hidden=active||!visible.some(p=>p.group===park);
    $('catalogueKait').hidden=active||!visible.some(p=>p.kait);
    const results=$('catalogueResults');
    results.classList.toggle('outing-list',active);
    if(!visible.length){results.textContent='Места не найдены';return}
    if(!active){
      results.innerHTML=visible.sort((a,b)=>a.name.localeCompare(b.name,'en')).map(p=>pointButton(p)).join('');
      return;
    }
    const ids=new Set(visible.map(p=>p.id));
    const list=filter===outing?KAIT_OUTING:V3_HIGHLIGHTS;
    results.innerHTML=list.filter(stop=>ids.has(stop.id)).map(stop=>{
      const p=catalogue.places.get(stop.id);
      return '<button type="button" data-trip-point="'+p.id+'">'+placeSymbol(p.type)+'<span><b>'+esc(p.name)+'</b><small>'+esc(stop.when?optionalPrefix(stop)+stop.where+' · '+stop.when:stop.short)+'</small></span></button>';
    }).join('');
  }
  function drawList() {
    const opts=(items)=>items.map(([id,name])=>'<option value="'+esc(id)+'"'+(filter===id?' selected':'')+'>'+esc(name)+'</option>').join('');
    tab.innerHTML='<label class="trip-filter">Город или переезд<select id="tripFilter"><option value="">Весь маршрут</option><optgroup label="Подборки">'+opts([[highlights,highlightsTitle],[optional,optionalTitle],[outing,outingTitle]])+'</optgroup><optgroup label="Базы и транзит">'+opts(BASES.map(b=>[b.id,baseName(b.id)]))+'</optgroup><optgroup label="Переезды">'+opts(plannedRoadLegs(BASES).legs.map(l=>[l.label,l.label]))+'</optgroup></select></label>'+
      '<label class="trip-filter">Тип места<select id="placeType"><option value="">Все типы</option>'+typeEntries.map(([key,t])=>'<option value="'+key+'"'+(key===type?' selected':'')+'>'+esc(t.label)+'</option>').join('')+'</select></label>'+
      '<label class="trip-filter">Найти место<input type="search" id="placeSearch" placeholder="Название места" value="'+esc(query)+'"></label>'+
      '<button class="trip-base-link" type="button" data-abel-park id="cataloguePark">'+parkTitle+'</button> <button type="button" class="trip-base-link" id="catalogueKait" data-kaiteriteri>'+outingTitle+'</button><div class="trip-group" id="catalogueResults"></div>';
    drawResults(visiblePlaces());
    $('tripFilter').onchange=e=>{filter=e.target.value;refreshView();fitVisible()};
    $('placeType').onchange=e=>{type=e.target.value;refreshView();fitVisible()};
    $('placeSearch').oninput=e=>{query=e.target.value;refreshView()};
  }
  function refreshView(){
    const visible=visiblePlaces();drawResults(visible);drawMarkers(visible);
  }
  function fitVisible() {
    if(filter===outing&&markers.size){
      const narrow=map.getSize().x<625;
      map.fitBounds([...markers.values()].map(m=>m.getLatLng()),{
        paddingTopLeft:[narrow?22:188,50],paddingBottomRight:[Math.min(202,map.getSize().x*.51),52],maxZoom:15,animate:false
      });
      layoutOuting();return;
    }
    if(markers.size)map.fitBounds([...markers.values()].map(m=>m.getLatLng()),{padding:[35,35],maxZoom:12,animate:false});
  }
  // In the outing overview the beaches are only a few pixels apart. Keep
  // the dots at their actual coordinates and spread the clickable captions.
  function layoutOuting(){
    if(filter!==outing||!toggle.checked||currentPlan!=='v3')return;
    const size=map.getSize(),coast=[];
    function place(item,dx,dy){
      const {root,tag}=item;
      tag.style.transform='translate('+dx+'px, '+dy+'px) translate('+(dx<0?'-100%':'0')+', -50%)';
      const stem=root.firstElementChild;
      stem.style.width=Math.hypot(dx,dy)+'px';
      stem.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';
    }
    for(const [id,marker] of markers){
      const root=marker.getElement(), tag=root?.querySelector('.outing-tag');
      if(!tag)continue;
      const pos=map.latLngToContainerPoint(marker.getLatLng()), item={pos,root,tag};
      if(id==='riuwaka'){
        if(pos.x>190)place(item,-25,0);
        else place(item,8,-Math.min(164,Math.max(36,pos.y-24)));
      }else coast.push(item);
    }
    coast.sort((a,b)=>a.pos.y-b.pos.y);
    const gap=36, groups=[];
    // Merge overlapping rows, keeping the centre of each group at its pins.
    for(const m of coast){
      const group=[m];
      let top=m.pos.y;
      while(groups.length && groups.at(-1).bottom+gap>top){
        group.unshift(...groups.pop().rows);
        top=group.reduce((s,v)=>s+v.pos.y,0)/group.length-(group.length-1)*gap/2;
      }
      groups.push({rows:group,top,bottom:top+(group.length-1)*gap});
    }
    for(const {rows,top} of groups){
      const left=rows.some(m=>m.pos.x>size.x-183&&m.pos.x>180);
      rows.forEach((m,j)=>place(m,left?-28:Math.max(14,Math.min(28,size.x-176-m.pos.x)),top+j*gap-m.pos.y));
    }
  }
  function outingIcon(p){
    return L.divIcon({className:'outing-pin',iconSize:[10,10],iconAnchor:[5,5],
      html:'<i></i><span class="outing-tag">'+placeSymbol(p.type)+esc(p.name)+'</span>'});
  }
  function labelPoint(marker,id) {
    if(filter===outing)return;
    const permanent=map.getZoom()>=13;
    if(marker.getTooltip()?.options.permanent===permanent)return;
    const p=catalogue.places.get(id);
    const description=p.highlight?.short||p.trip?.preview||p.kait?.short||p.locals.values().next().value?.tuple[3]||p.guideNote||p.roads.values().next().value?.note||PLACE_TYPES[p.type].label;
    const sentences=description.match(/[^.!?]+[.!?]*/g)||[description];
    const preview=sentences[0].length<30&&sentences[1]?sentences.slice(0,2).join(''):sentences[0];
    const content=()=>{
      const expanded=!permanent||marker.getElement()?.matches(':hover, :focus-visible');
      return '<b>'+esc(p.name)+'</b>'+(expanded?'<span>'+esc(optionalPrefix(p.highlight)+preview.trim())+'</span>':'');
    };
    marker.unbindTooltip().bindTooltip(content,{permanent,direction:'auto',offset:[0,0],className:'place-preview'});
  }
  function drawMarkers(visible=visiblePlaces()) {
    layer.clearLayers();markers.clear();parkLabel.remove();
    $('tripCount').textContent=visible.length;
    if(currentPlan!=='v3'||!toggle.checked){layer.remove();return}
    for(const p of visible){
      const marker=L.marker(p.coords,{pane:'tripPane',icon:filter===outing?outingIcon(p):mapIcons.get(p.type),keyboard:true,bubblingMouseEvents:false});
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
    if(filter===outing)layoutOuting();
    else if(visible.some(p=>p.group===park))parkLabel.addTo(map);
  }
  map.on('zoomend',()=>markers.forEach(labelPoint));
  map.on('moveend resize',layoutOuting);
  function openHighlights(id,collection=highlights){
    if(dialog.open)dialog.close();
    resetMapSelection();filter=collection;type='';query='';toggle.checked=true;
    drawList();drawMarkers();$('tripsButton').click();tab.scrollTop=0;
    if(window.matchMedia('(max-width:850px)').matches)setSheetOpen(!id);
    map.invalidateSize();
    const p=catalogue.places.get(id);
    if(p?.highlight){map.setView(p.coords,16,{animate:false});openPoint(id)}
    else fitVisible();
  }
  function openKaiteriteri(){
    if(dialog.open)dialog.close();
    resetMapSelection();filter=outing;type='';query='';toggle.checked=true;
    drawList();drawMarkers();$('tripsButton').click();tab.scrollTop=0;
    if(window.matchMedia('(max-width:850px)').matches)setSheetOpen(false);
    map.invalidateSize();fitVisible();
  }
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
    const approach=p.highlight?.approach||p.kait?.approach||p.trip?.parking;
    const params=new URLSearchParams({api:'1',destination:approach?approach+' New Zealand':p.coords.join(','),travelmode:p.highlight?.mode||'driving'});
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
    const stop=p.kait,idea=p.highlight;
    const actions=[link(directions(p),idea?.mode==='transit'?'Общественный транспорт':idea?.mode==='walking'?'Пешком':stop?.approach?'К началу прогулки':p.trip?'Маршрут к подъезду':'Маршрут'),link(mapSearch+encodeURIComponent(p.coords.join(',')),'Google Maps')];
    for(const [label,url] of idea?.links||[])actions.push(link(url,label));
    if(p.trip)actions.push(link(mapSearch+encodeURIComponent(p.trip.parking+' New Zealand'),'Парковка'),link('https://www.linz.govt.nz/products-services/tides-and-tidal-streams/tide-predictions','Приливы'));
    actions.push(link('https://www.windy.com/?'+p.coords.join(',')+',12','Погода'));
    if(p.group?.source)actions.push(link(p.group.source,'Условия посещения'));
    if(stop?.source)actions.push(link(stop.source,'Описание прогулки'));
    if(visit)actions.push(link(visit.source,'Официальный сайт'));
    if(road?.serviceSearch)for(const [tag,term] of Object.entries({'АЗС':'fuel','Кафе':'cafe','Продукты':'supermarket','Магазины':'shops'})){
      if(road.tags?.includes(tag))actions.push(link(mapSearch+encodeURIComponent(term+' near '+road.name+' New Zealand'),tag+' поблизости'));
    }
    card.innerHTML='<small>'+esc(contexts.join(' · '))+'</small><h2 id="tripTitle">'+esc(p.name)+'</h2><p class="place-kind">'+placeSymbol(p.type)+esc(PLACE_TYPES[p.type].label)+'</p>'+
      (idea?'<p class="trip-drive">'+esc(optionalPrefix(idea)+idea.when)+'</p><p><strong>'+esc(idea.short)+'</strong></p><p>'+esc(idea.note)+'</p>'+(idea.access?'<dl><dt>Как добраться и что учесть</dt><dd>'+esc(idea.access)+'</dd></dl>':''):'')+
      (stop?'<button type="button" class="trip-base-link" data-kaiteriteri>'+outingTitle+' ↗</button> ':'')+
      (p.group===park?'<button type="button" class="trip-base-link" data-abel-park>'+parkTitle+'</button>':'')+
      (p.trip?dayDetails(p):stop?'<p>'+esc(stop.note)+'</p><dl><dt>Как дойти</dt><dd>'+esc(stop.walk)+'</dd><dt>На месте</dt><dd>'+esc(stop.tip)+'</dd></dl>':visit?photoFigure(visit.photo,visit.name):idea?'':'<div class="cloud-image"></div><small class="cloud-photo-credit" hidden><a class="cloud-photo-source" target="_blank" rel="noopener"></a> <a class="cloud-photo-license" target="_blank" rel="noopener" hidden></a></small>')+
      text.map(t=>'<p>'+esc(t)+'</p>').join('')+(visit?'<dl><dt>Дорога из Tauranga</dt><dd>'+esc(visit.drive)+'</dd><dt>Прогулка</dt><dd>'+esc(visit.walk)+'</dd><dt>Посещение</dt><dd>'+esc(visit.access)+'</dd></dl>':'')+tagHtml(tags)+'<div class="trip-actions"><button type="button" id="tripLocate">На карте</button>'+actions.join('')+'</div>';
    if(!p.trip&&!visit&&!stop&&!idea)fillCloudPhoto(card,details[0]||{name:p.name,lat:p.coords[0],lon:p.coords[1],mapsQuery:p.name+' New Zealand'});
    if($('tripOrigin'))$('tripOrigin').onchange=e=>{origin=e.target.value;showPoint(p)};
    $('tripLocate').onclick=()=>{
      dialog.close();resetMapSelection();
      if(!visiblePlaces().some(place=>place.id===p.id)){filter='';type='';query='';drawList()}
      toggle.checked=true;drawMarkers();
      if(window.matchMedia('(max-width:850px)').matches)setSheetOpen(false);
      map.invalidateSize();map.setView(p.coords,Math.max(map.getZoom(),stop||idea?16:13),{animate:false});markers.get(p.id)?.openTooltip();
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
    if(e.target.closest('[data-kaiteriteri]')){openKaiteriteri();return}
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
  return {sync,openPark,focusPark,openHighlights,openKaiteriteri,refreshCatalogue,openPoint,openBasePlaces,
    byName:name=>catalogue.byName(name),
    forBase:id=>[...catalogue.places.values()].filter(p=>p.bases.has(id)),
    forLegs:labels=>[...catalogue.places.values()].filter(p=>labels.some(l=>p.legs.has(l))),
    pointButton};
}
