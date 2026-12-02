'use strict';
// One map of every shop in the current list. Pin numbers match the number buttons on the shop cards:
// tap a pin to see which shop is there and jump to its card, or tap a card's number to find it on the map.
const studioMap = (() => {
 const panel = document.querySelector('#studio-map-panel');
 const mapElement = document.querySelector('#studio-map');
 const message = document.querySelector('#studio-map-message');
 const count = document.querySelector('#studio-map-count');
 const locateButton = document.querySelector('#studio-map-locate');
 // An older cached index.html has no map panel: skip the map and number no cards.
 if (!panel || !mapElement || !locateButton || typeof studioPoints === 'undefined') return {update: () => new Map()};
 let map, markers, here, entries = [], signature = '';
 let pinByNumber = new Map();

 function pointFor(lead) {
  const original = seedById.get(lead.id);
  const seededAddress = reviewFor(lead)?.address ?? original?.address ?? placeFor(lead).address ?? '';
  const addressChanged = (lead.address ?? '').trim() !== '' && lead.address.trim() !== seededAddress.trim();
  const point = Object.hasOwn(studioPoints, lead.id) && !addressChanged && original?.city === lead.city
   ? studioPoints[lead.id] : null;
  if (point) return point;
  const city = Object.hasOwn(studioCityPoints, lead.city) ? studioCityPoints[lead.city] : null;
  return city ? {lat:city[0], lon:city[1], approximate:true} : null;
 }

 function popupFor(group) {
  const content = document.createElement('div');
  content.className = 'studio-map-popup';
  if (group.approximate) {
   const title = document.createElement('strong');
   title.textContent = group.items[0].lead.city + ' area · no street address yet';
   content.append(title);
  }
  const spots = new Set(group.items.map(({point}) => point.lat + ',' + point.lon));
  if (spots.size > 1) {
   const zoom = document.createElement('button');
   zoom.type = 'button';
   zoom.className = 'studio-map-zoom';
   zoom.textContent = 'Zoom in to split these ' + group.items.length + ' shops';
   zoom.addEventListener('click', () => {
    map.closePopup();
    map.fitBounds(group.items.map(({point}) => [point.lat, point.lon]), {padding:[40,40], maxZoom:18, animate:false});
   });
   content.append(zoom);
  }
  for (const {lead, number} of group.items) {
   const row = document.createElement('div');
   row.className = 'studio-map-row';
   const link = document.createElement('a');
   link.href = '#studio-' + encodeURIComponent(lead.id);
   link.className = 'studio-map-name';
   link.textContent = number + '. ' + lead.name;
   const detail = document.createElement('span');
   const street = lead.address?.trim() || placeFor(lead).address || '';
   detail.textContent = [street ? street + ', ' + lead.city : lead.city, lead.status].filter(Boolean).join(' · ');
   const directions = document.createElement('a');
   directions.href = mapFor(lead).url;
   directions.target = '_blank';
   directions.rel = 'noopener noreferrer';
   directions.textContent = 'Directions ↗';
   row.append(link, detail, directions);
   content.append(row);
  }
  return content;
 }

 function draw() {
  if (!panel.open || panel.hidden) return;
  if (!window.L) {
   message.textContent = 'The map could not load. Use the Google Maps links on the shop cards.';
   return;
  }
  if (!map) {
   map = L.map(mapElement, {scrollWheelZoom:false}).setView([40.29,-111.72], 10);
   const streets = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
   }).addTo(map);
   streets.on('tileerror', () => {
    message.textContent = 'Street tiles need an internet connection. Pins still work.';
   });
   markers = L.layerGroup().addTo(map);
   map.on('zoomend', drawPins);
  }
  map.invalidateSize({pan:false});
  const nextSignature = JSON.stringify(entries.map(({lead, number, point}) => [lead.id, lead.name, lead.status, number, point.lat, point.lon, point.approximate]));
  if (nextSignature === signature) return;
  signature = nextSignature;
  const bounds = entries.map(({point}) => [point.lat, point.lon]);
  // fitBounds/setView fire zoomend, which draws the pins for the new zoom.
  if (bounds.length) map.fitBounds(bounds, {padding:[28,28], maxZoom:15, animate:false});
  else map.setView([40.29,-111.72], 10);
  drawPins();
 }

 // Shops whose pins would overlap on screen at this zoom share one "N +k" pin; zooming in splits them.
 const CLUSTER_PX = 42;
 function drawPins() {
  if (!map) return;
  const zoom = map.getZoom();
  const groups = [];
  for (const entry of entries) {
   const at = map.project([entry.point.lat, entry.point.lon], zoom);
   const near = groups.find(g => g.at.distanceTo(at) < CLUSTER_PX);
   if (near) near.items.push(entry);
   else groups.push({at, point:entry.point, items:[entry]});
  }
  markers.clearLayers();
  pinByNumber = new Map();
  for (const group of groups) {
   group.approximate = group.items.every(item => item.point.approximate);
   const at = [group.point.lat, group.point.lon];
   const {number} = group.items[0];
   const label = group.items.length === 1 ? String(number) : number + ' +' + (group.items.length - 1);
   const title = group.items.map(({number, lead}) => number + '. ' + lead.name).join('; ') +
    (group.approximate ? ' (approximate location)' : '');
   const pin = L.marker(at, {title, alt:title, keyboard:true, icon:L.divIcon({
    className:'studio-map-marker' + (group.approximate ? ' approximate' : ''),
    html:'<span>' + label + '</span>', iconSize:[38,30], iconAnchor:[19,15]
   })}).bindPopup(popupFor(group), {maxWidth:260}).addTo(markers);
   for (const item of group.items) pinByNumber.set(item.number, pin);
  }
 }

 panel.addEventListener('toggle', draw);

 // Card number button → open the map and show that shop's pin.
 document.querySelector('#cards').addEventListener('click', event => {
  const button = event.target.closest('[data-map-number]');
  if (!button) return;
  panel.open = true;
  draw();
  const number = Number(button.dataset.mapNumber);
  const entry = entries.find(e => e.number === number);
  if (entry && map) {
   panel.scrollIntoView({block:'start'});
   // Zoom in far enough that this shop has its own pin (zoomend redraws the pins), then open it.
   map.setView([entry.point.lat, entry.point.lon], Math.max(map.getZoom(), 16), {animate:false});
   pinByNumber.get(number)?.openPopup();
  }
 });

 // Popup shop name → jump to its card.
 mapElement.addEventListener('click', event => {
  const link = event.target.closest('.studio-map-name');
  if (!link) return;
  event.preventDefault();
  const card = document.getElementById(decodeURIComponent(link.hash.slice(1)));
  if (!card) return;
  history.replaceState(null, '', link.hash);
  card.scrollIntoView({block:'start'});
  card.focus({preventScroll:true});
  card.classList.remove('flash');
  void card.offsetWidth;
  card.classList.add('flash');
 });

 // Show where Gavyn is, so he can see which shops are close while he's out.
 locateButton.addEventListener('click', () => {
  if (!navigator.geolocation) { message.textContent = 'This browser cannot share your location.'; return; }
  locateButton.disabled = true;
  locateButton.lastChild.textContent = ' Finding you…';
  navigator.geolocation.getCurrentPosition(position => {
   locateButton.disabled = false;
   locateButton.lastChild.textContent = ' Show me';
   if (!map) return;
   const at = [position.coords.latitude, position.coords.longitude];
   if (here) here.setLatLng(at);
   else here = L.circleMarker(at, {radius:8, weight:3, color:'#fff', fillColor:'#2f7ae5', fillOpacity:1}).bindTooltip('You are here').addTo(map);
   map.setView(at, Math.max(map.getZoom(), 13), {animate:false});
  }, () => {
   locateButton.disabled = false;
   locateButton.lastChild.textContent = ' Show me';
   message.textContent = 'Location is off. Allow location for this site to see where you are.';
  }, {enableHighAccuracy:true, timeout:15000, maximumAge:60000});
 });

 return {
  update(shown) {
   entries = [];
   const numbers = new Map();
   for (const lead of shown) {
    const point = pointFor(lead);
    if (!point) continue;
    const number = entries.length + 1;
    entries.push({lead, number, point});
    numbers.set(lead.id, number);
   }
   panel.hidden = shown.length === 0;
   count.textContent = entries.length ? ' (' + entries.length + ')' : '';
   const approx = entries.filter(e => e.point.approximate).length;
   message.textContent = entries.length
    ? 'Tap a pin to see the shop. Numbers match the cards below.' + (approx ? ' Dashed pins sit at the city center because the street address is unknown.' : '')
    : 'No shop locations match these filters.';
   draw();
   return numbers;
  }
 };
})();
