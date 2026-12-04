function setupDayTrips() {
  const {groups, points} = V3_DAY_TRIPS;
  const toggle = $('tripLayer'), tab = $('tripsTab'), dialog = $('tripDialog');
  const layer = L.layerGroup(), markers = new Map();
  const groupOf = new Map(groups.flatMap(g => g.places.map(id => [id, g])));
  const transfer = new Set(['kaikoura','lakes','oamaru']);
  const priority = new Set(['coromandel','abel']);
  const pane = map.createPane('tripPane');
  pane.style.zIndex = '675';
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
      return '<section class="trip-group"><small>'+esc(context)+'</small><h3>'+(priority.has(g.id)?'<span aria-label="Приоритет">★</span> ':'')+esc(g.title)+'</h3><p>'+esc(g.summary)+'</p><div>'+g.places.map(id=>'<button type="button" data-trip-point="'+id+'">'+esc(points[id].name)+'</button>').join('')+'</div></section>';
    }).join('');
    tab.innerHTML='<p class="trip-intro"><span lang="en">Day Trips &amp; Coastal Walks</span> · ★ приоритетные выезды</p><label class="trip-filter">Выезды из базы<select id="tripFilter">'+
      '<option value="">Все остановки</option>'+options+'</select></label>'+cards;
    $('tripFilter').onchange=e=>{filter=e.target.value;drawList();drawMarkers();$('tripFilter').focus()};
  }
  function drawMarkers() {
    layer.clearLayers();markers.clear();
    if(currentPlan!=='v3'||!toggle.checked){layer.remove();return}
    const visible=groups.filter(g=>!filter||g.bases.includes(filter));
    for(const g of visible) for(const id of g.places) {
      const p=points[id],star=priority.has(g.id);
      const icon=L.divIcon({className:'trip-marker'+(star?' priority':''),html:star?'★':'◆',iconSize:[22,22],iconAnchor:[11,11]});
      const marker=L.marker(p.coords,{pane:'tripPane',icon,title:p.name,alt:p.name,keyboard:true,zIndexOffset:star?100:0,bubblingMouseEvents:false});
      marker.bindTooltip(p.name,{direction:'top',offset:[0,-10]}).on('click',()=>openPoint(id)).addTo(layer);
      markers.set(id,marker);
    }
    layer.addTo(map);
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
    $('tripContent').innerHTML='<small>'+esc(g.title)+'</small><h2 id="tripTitle">'+esc(p.name)+'</h2>'+
      '<figure><img src="'+esc(photo.src)+'" alt="'+esc(caption)+'"><figcaption>'+esc(caption)+' · '+link(photo.url,photo.author)+' · '+(photo.licenseUrl?link(photo.licenseUrl,photo.license):esc(photo.license))+'</figcaption></figure>'+
      originChoice+'<p class="trip-drive">'+esc(drive)+'</p><p>'+esc(g.summary)+'</p><dl>'+rows.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl>'+
      '<p class="trip-intro">Тарифы и доступ к тропам на даты поездки уточняйте перед выездом.</p><div class="trip-actions"><button type="button" id="tripLocate">На карте</button>'+link(directions(selected,g),'Маршрут к подъезду')+link(googleSearch(p.parking),'Найти парковку')+
      link('https://www.windy.com/?'+p.coords.join(',')+',12','Погода в точке')+
      link('https://www.linz.govt.nz/products-services/tides-and-tidal-streams/tide-predictions','Таблицы приливов')+(g.source?link(g.source,'Условия посещения'):'')+'</div>';
    if($('tripOrigin')) $('tripOrigin').onchange=e=>{origin=e.target.value;showPoint()};
    $('tripLocate').onclick=()=>{
      dialog.close();resetMapSelection();
      if(!toggle.checked){toggle.checked=true;drawMarkers()}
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
  document.addEventListener('click',e=>{
    const btn=e.target.closest('[data-trips-base]');if(!btn||currentPlan!=='v3')return;
    filter=btn.dataset.tripsBase;closeExpandedCloud();toggle.checked=true;drawList();drawMarkers();$('tripsButton').click();
    if(window.matchMedia('(max-width:850px)').matches)setSheetOpen(true);
  },true);
  toggle.onchange=drawMarkers;
  $('closeTrip').onclick=()=>dialog.close();
  dialog.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation()});
  dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
  return {sync};
}
