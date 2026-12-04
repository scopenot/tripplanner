function setupDayTrips() {
  const {groups, points} = V3_DAY_TRIPS;
  const toggle = $('tripLayer'), tab = $('tripsTab'), dialog = $('tripDialog');
  const layer = L.layerGroup(), markers = new Map();
  const groupOf = new Map(groups.flatMap(g => g.places.map(id => [id, g])));
  const transfer = new Set(['kaikoura','lakes','oamaru']);
  const priority = new Set(['coromandel','abel']);
  const park = groups.find(g => g.id === 'abel');
  const parkTitle = 'Национальный парк Абель-Тасман';
  const pane = map.createPane('tripPane');
  pane.style.zIndex = '675';
  const parkLabel = L.marker(points.anchorage.coords, {
    pane: 'tripPane', title: parkTitle, alt: parkTitle, zIndexOffset: 150,
    icon: L.divIcon({className:'trip-park-label', html:'Абель-Тасман', iconSize:[108,25], iconAnchor:[121,13]})
  }).on('click', openPark);
  let filter = '', selected = '', origin = '';

  function baseName(id) {
    if (id === 'christchurch-first') return 'Christchurch · 9–11 марта';
    if (id === 'christchurch') return 'Christchurch · 18–25 марта';
    return BASES.find(b => b.id === id)?.name || '';
  }
  function link(href, label) {
    return '<a href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
  }
  function googleSearch(name) {
    return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name+' New Zealand');
  }
  function directions(id, group) {
    const p=points[id], base=BASES.find(b=>b.id===origin);
    const params=new URLSearchParams({api:'1', origin:base.name+' New Zealand', destination:p.parking+' New Zealand',travelmode:'driving'});
    if (group.id==='kaikoura') params.set('waypoints','Blenheim New Zealand');
    return 'https://www.google.com/maps/dir/?'+params;
  }
  function drawList() {
    const ids=BASES.filter(b=>groups.some(g=>g.bases.includes(b.id)));
    const options=ids.map(b=>'<option value="'+esc(b.id)+'"'+(filter===b.id?' selected':'')+'>'+esc(baseName(b.id))+'</option>').join('');
    const cards=groups.filter(g=>!filter||g.bases.includes(filter)).map(g=>{
      const context=transfer.has(g.id)?'По пути':'Из '+g.bases.map(baseName).join(' / ');
      const title=g===park?'<button type="button" data-abel-park>'+parkTitle+'</button>':esc(g.title);
      return '<section class="trip-group"><small>'+esc(context)+'</small><h3>'+(priority.has(g.id)?'<span aria-label="Приоритет">★</span> ':'')+title+'</h3><p>'+esc(g.summary)+'</p><div>'+g.places.map(pointButton).join('')+'</div></section>';
    }).join('');
    tab.innerHTML='<p class="trip-intro"><span lang="en">Day Trips &amp; Coastal Walks</span> · ★ приоритетные выезды</p><label class="trip-filter">Выезды из базы<select id="tripFilter">'+
      '<option value="">Все остановки</option>'+options+'</select></label>'+cards;
    $('tripFilter').onchange=e=>{
      filter=e.target.value;drawList();drawMarkers();fitVisibleTrips();$('tripFilter').focus();
    };
  }
  function fitVisibleTrips() {
    if(markers.size)map.fitBounds([...markers.values()].map(m=>m.getLatLng()),{padding:[35,35],maxZoom:12,animate:false});
  }
  function labelPoint(marker) {
    const permanent=map.getZoom()>=12;
    if(marker.getTooltip()?.options.permanent===permanent)return;
    marker.unbindTooltip().bindTooltip(marker.options.title,{permanent,direction:'right',offset:[10,0]});
  }
  function pointButton(id) {
    return '<button type="button" data-trip-point="'+id+'">'+esc(points[id].name)+'</button>';
  }
  function updateParkLabel() {
    const visible=currentPlan==='v3'&&(toggle.checked?(!filter||park.bases.includes(filter)):$('poiLayer').checked);
    if(visible)parkLabel.addTo(map);else parkLabel.remove();
  }
  function drawMarkers() {
    updateParkLabel();
    layer.clearLayers();markers.clear();
    const visible=groups.filter(g=>!filter||g.bases.includes(filter));
    $('tripCount').textContent=visible.reduce((n,g)=>n+g.places.length,0);
    if(currentPlan!=='v3'||!toggle.checked){layer.remove();return}
    for(const g of visible) for(const id of g.places) {
      const p=points[id],star=priority.has(g.id);
      const icon=L.divIcon({className:'trip-marker'+(star?' priority':''),html:star?'★':'◆',iconSize:[22,22],iconAnchor:[11,11]});
      const marker=L.marker(p.coords,{pane:'tripPane',icon,title:p.name,alt:p.name,keyboard:true,zIndexOffset:star?100:0,bubblingMouseEvents:false});
      labelPoint(marker);
      marker.on('click',()=>openPoint(id)).addTo(layer);
      markers.set(id,marker);
    }
    layer.addTo(map);
  }
  map.on('zoomend',()=>markers.forEach(labelPoint));
  function focusPark() {
    if(dialog.open)dialog.close();
    resetMapSelection();
    filter=park.bases[0];toggle.checked=true;drawList();drawMarkers();
    if(window.matchMedia('(max-width:850px)').matches)setSheetOpen(false);
    map.invalidateSize();
    map.fitBounds(park.places.map(id=>points[id].coords),{paddingTopLeft:[Math.min(126,map.getSize().x/3),35],paddingBottomRight:[30,35],maxZoom:13,animate:false});
  }
  function openPark() {
    if(currentPlan!=='v3')return;
    $('tripContent').innerHTML='<small>'+esc(park.title)+' · выезд из Nelson</small><h2 id="tripTitle">'+parkTitle+'</h2><p>'+esc(park.summary)+'</p><div class="trip-actions"><button type="button" id="parkLocate">Показать весь выезд на карте</button></div><h3>Остановки и прогулки</h3><div class="trip-actions">'+park.places.map(pointButton).join('')+'</div>';
    $('parkLocate').onclick=focusPark;
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
  }
  function showPoint() {
    const p=points[selected],g=groupOf.get(selected),[km,minutes]=p.from[origin];
    const origins=Object.keys(p.from);
    const originChoice=origins.length>1?'<label>Откуда ехать <select id="tripOrigin">'+origins.map(id=>'<option value="'+id+'"'+(id===origin?' selected':'')+'>'+esc(baseName(id))+'</option>').join('')+'</select></label>':'';
    const duration=(minutes>=60?Math.floor(minutes/60)+' ч ':'')+(minutes%60?minutes%60+' мин':'');
    const drive='Из '+baseName(origin)+' · ≈ '+Math.round(km)+' км · '+duration+(p.access?' '+p.access:'')+'. В одну сторону, без остановок и пробок.';
    const rows=[['Прогулка',p.walk],['Сложность',p.difficulty],['Парковка и подъезд',p.parking],['Пляж и купание',p.water],['Кафе и удобства',p.services],['Платность',p.fee],['Погода и приливы',p.conditions]];
    const photo=p.photo;
    const caption=selected==='pitt'?'Anchorage Bay · начало петли Pitt Head':selected==='glenorchy'?'Набережная Glenorchy · начало прогулки':selected==='whalers'?'Побережье полуострова Kaikōura':p.name;
    const heading=g===park?'<button type="button" class="trip-base-link" data-abel-park>'+parkTitle+'</button>':'<small>'+esc(g.title)+'</small>';
    $('tripContent').innerHTML=heading+'<h2 id="tripTitle">'+esc(p.name)+'</h2>'+
      '<figure><img src="'+esc(photo.src)+'" alt="'+esc(caption)+'"><figcaption>'+esc(caption)+' · '+link(photo.url,photo.author)+' · '+(photo.licenseUrl?link(photo.licenseUrl,photo.license):esc(photo.license))+'</figcaption></figure>'+
      originChoice+'<p class="trip-drive">'+esc(drive)+'</p><p>'+esc(g.summary)+'</p><dl>'+rows.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl>'+
      '<p class="trip-intro">Тарифы и доступ к тропам на даты поездки уточняйте перед выездом.</p><div class="trip-actions"><button type="button" id="tripLocate">На карте</button>'+link(directions(selected,g),'Маршрут к подъезду')+link(googleSearch(p.parking),'Найти парковку')+
      link('https://www.windy.com/?'+p.coords.join(',')+',12','Погода в точке')+
      link('https://www.linz.govt.nz/products-services/tides-and-tidal-streams/tide-predictions','Таблицы приливов')+(g.source?link(g.source,'Условия посещения'):'')+'</div>';
    if($('tripOrigin')) $('tripOrigin').onchange=e=>{origin=e.target.value;showPoint()};
    $('tripLocate').onclick=()=>{
      dialog.close();resetMapSelection();
      if(filter&&!g.bases.includes(filter)){filter=g.bases[0];drawList()}
      toggle.checked=true;drawMarkers();
      if(window.matchMedia('(max-width:850px)').matches)setSheetOpen(false);
      map.invalidateSize();
      map.setView(p.coords,Math.max(map.getZoom(),12));
      markers.get(selected)?.openTooltip();
    };
  }
  function openPoint(id) {
    const p=points[id];if(currentPlan!=='v3'||!p)return;
    selected=id;origin=Object.hasOwn(p.from,filter)?filter:Object.keys(p.from)[0];
    showPoint();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
  }
  function sync() {
    const enabled=currentPlan==='v3';
    $('tripLayerLabel').hidden=!enabled;$('tripsButton').hidden=!enabled;
    if(dialog.open)dialog.close();
    if(!enabled&&$('tripsButton').classList.contains('active'))document.querySelector('[data-tab="route"]').click();
    filter='';if(enabled)drawList();drawMarkers();
  }
  tab.addEventListener('click',e=>{const btn=e.target.closest('[data-trip-point]');if(btn)openPoint(btn.dataset.tripPoint)});
  dialog.addEventListener('click',e=>{const btn=e.target.closest('[data-trip-point]');if(btn)openPoint(btn.dataset.tripPoint)});
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-abel-park]')){openPark();return}
    const btn=e.target.closest('[data-trips-base]');if(!btn||currentPlan!=='v3')return;
    filter=btn.dataset.tripsBase;closeExpandedCloud();toggle.checked=true;drawList();drawMarkers();$('tripsButton').click();
    if(window.matchMedia('(max-width:850px)').matches)setSheetOpen(true);
    map.invalidateSize();fitVisibleTrips();
  },true);
  toggle.onchange=drawMarkers;
  $('poiLayer').addEventListener('change',updateParkLabel);
  $('closeTrip').onclick=()=>dialog.close();
  dialog.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation()});
  dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
  return {sync,openPark,focusPark};
}
