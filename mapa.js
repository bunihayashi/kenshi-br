const mapData = window.KENSHI_MAP_DATA;

if (!mapData) {
  throw new Error('KENSHI_MAP_DATA is required before mapa.js');
}

const locationTypeColors = {
  Ancient: '#d4784a',
  City: '#5a9aca',
  Farm: '#9a7d4a',
  Settlement: '#5aaa62',
  Outpost: '#e0b060',
  'Point of Interest': '#b86ad9',
  Shop: '#3abaa0'
};

const itemKindLabels = {
  weapon: 'Armas',
  armour: 'Armaduras',
  research: 'Pesquisa',
  limb: 'Membros Robóticos',
  map: 'Mapas'
};

const state = {
  map: null,
  search: '',
  zone: '',
  kind: '',
  pointType: '',
  activeItem: '',
  activeLocationId: '',
  markersById: {},
  markerLayer: null,
  suppressFit: false
};

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getLocationColor(type) {
  return locationTypeColors[type] || '#c8b89a';
}

function shouldShowPermanentLabel(location) {
  return Boolean(location.showLabel);
}

// Convert x (0 to 4000 left-to-right) and y (0 to 4000 top-to-bottom) to Leaflet [Lat, Lng] equivalent for L.CRS.Simple
// Leaflet plots [lat, lng] -> [y, x]. And CRS.Simple maps Y=0 to BOTTOM.
// Our mapping: y=0 is top, y=4000 is bottom. So we invert Y.
function getLeafletLatLng(location) {
  return [mapData.worldSize - location.y, location.x];
}

function getLocationEntries(locationId) {
  const entries = mapData.getArtefactsForLocation(locationId);
  return entries.filter(function (entry) {
    if (state.activeItem && entry.itemKey !== mapData.normalizeItemName(state.activeItem)) return false;
    if (state.kind && entry.kind !== state.kind) return false;
    return true;
  });
}

function getSearchNeedle() {
  return mapData.normalize(state.search);
}

function locationMatchesSearch(location, needle) {
  if (!needle) return true;
  const entries = mapData.getArtefactsForLocation(location.id);
  const haystack = mapData.normalize(
    [
      location.name,
      location.zone,
      location.type,
      location.summary,
      entries.map(e => `${e.item} ${e.notes}`).join(' ')
    ].join(' ')
  );
  return haystack.includes(needle);
}

function getItemHref(entry) {
  if (entry.kind === 'armour' || entry.kind === 'limb') {
    return `armaduras.html?item=${encodeURIComponent(entry.item)}&catalog=${encodeURIComponent(entry.catalog || '')}`;
  }
  return `itens.html?search=${encodeURIComponent(entry.item)}`;
}

function getVisibleLocations() {
  const needle = getSearchNeedle();
  return mapData.locations.filter(function (location) {
    if (state.zone && location.zone !== state.zone) return false;
    if (state.pointType && location.type !== state.pointType) return false;

    const entries = getLocationEntries(location.id);
    const hasEntries = entries.length > 0;

    if (state.activeItem && !hasEntries) return false;
    if (state.kind && !hasEntries) return false;

    if (!needle) return hasEntries || (!state.activeItem && !state.kind);
    return locationMatchesSearch(location, needle) || hasEntries;
  });
}

function updateSummary(visibleLocations) {
  const totalEntries = visibleLocations.reduce((sum, loc) => sum + getLocationEntries(loc.id).length, 0);
  document.getElementById('results-count').textContent = `${visibleLocations.length} locais encontrados`;
  document.getElementById('results-meta').textContent = totalEntries > 0
    ? `${totalEntries} drops vinculados à busca` : 'Nenhum drop listado aqui.';
}

function renderLegend() {
  const wrap = document.getElementById('map-legend');
  wrap.innerHTML = Object.keys(locationTypeColors).map(type => `
    <div class="legend-item">
      <span class="legend-dot" style="background:${getLocationColor(type)}"></span>
      <span>${escapeHtml(type)}</span>
    </div>
  `).join('');
}

function renderResults(visibleLocations) {
  const wrap = document.getElementById('results-list');
  if (!visibleLocations.length) {
    wrap.innerHTML = `<div class="empty-state">Nenhum local combina com o filtro.</div>`;
    return;
  }
  wrap.innerHTML = visibleLocations.map(function (location) {
    const entries = getLocationEntries(location.id);
    const itemPreview = entries.slice(0, 3).map(e => escapeHtml(e.item)).join(' &middot; ');

    return `
      <button class="result-card ${state.activeLocationId === location.id ? 'active' : ''}" 
              data-location-id="${location.id}" 
              style="--card-color: ${getLocationColor(location.type)}">
        <div class="result-card-top">
          <span class="type-pill" style="color:${getLocationColor(location.type)}">${escapeHtml(location.type)}</span>
          <span class="zone-pill">${escapeHtml(location.zone)}</span>
        </div>
        <div class="result-card-title">${escapeHtml(location.name)}</div>
        <div class="result-card-body">${escapeHtml(location.summary)}</div>
        <div class="result-card-meta">
          <span>${entries.length} loot(s)</span>
          <span>${itemPreview || 'Apenas Local'}</span>
        </div>
      </button>`;
  }).join('');

  wrap.querySelectorAll('[data-location-id]').forEach(function (button) {
    button.addEventListener('click', function () {
      focusLocation(button.getAttribute('data-location-id'), true);
    });
  });
}

function renderDetail(locationId) {
  const detail = document.getElementById('detail-panel');
  const location = mapData.getLocationById(locationId);

  if (!location) {
    detail.innerHTML = `
      <div class="detail-empty">
        Selecione um marcador ou um item da lista para abrir o banco de dados.
      </div>`;
    return;
  }

  const entries = getLocationEntries(location.id);
  const lootItems = entries.length
    ? entries.map(function (entry) {
        return `
        <a href="${getItemHref(entry)}" class="loot-chip" data-item-link>
          ${escapeHtml(entry.item)}
          <span>${escapeHtml(entry.quality || '-')}</span>
        </a>`;
      }).join('')
    : '<div class="empty-inline">Nada listado ainda.</div>';

  detail.innerHTML = `
    <div class="detail-header">
      <div>
        <div class="detail-kicker">${escapeHtml(location.zone)} // ${escapeHtml(location.type)}</div>
        <h3>${escapeHtml(location.name)}</h3>
      </div>
      <a class="detail-link" href="${mapData.getLocationUrl(location.id)}">Copiar Link</a>
    </div>
    <p class="detail-copy">${escapeHtml(location.summary)}</p>
    <div class="detail-section">
      <div class="detail-label">Loot & Artefatos</div>
      <div class="loot-grid">${lootItems}</div>
    </div>
    <div class="detail-section">
      <div class="detail-label">Ações</div>
      <div class="detail-actions">
        <button class="mini-btn" id="detail-fit">Focar no Mapa</button>
        <button class="mini-btn" id="detail-clear-item">Ver Tudo</button>
      </div>
    </div>`;

  document.getElementById('detail-fit').addEventListener('click', function () {
    focusLocation(location.id, true);
  });
  document.getElementById('detail-clear-item').addEventListener('click', function () {
    state.activeItem = '';
    document.getElementById('map-search').value = '';
    renderAll();
  });
}

function updateUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete('location'); url.searchParams.delete('item');
  url.searchParams.delete('zone'); url.searchParams.delete('kind');
  
  if (state.activeLocationId) url.searchParams.set('location', state.activeLocationId);
  if (state.activeItem) url.searchParams.set('item', state.activeItem);
  if (state.zone) url.searchParams.set('zone', state.zone);
  if (state.kind) url.searchParams.set('kind', state.kind);

  window.history.replaceState({}, '', `${url.pathname}${url.search}`);
}

function fitToLocations(locations) {
  if (!locations.length || state.suppressFit || !state.map) return;

  if (locations.length === 1) {
    state.map.setView(getLeafletLatLng(locations[0]), 2);
    return;
  }

  const bounds = L.latLngBounds(locations.map(loc => getLeafletLatLng(loc)));
  state.map.fitBounds(bounds, { padding: [64, 64], maxZoom: 2, animate: false });
}

function focusLocation(locationId, panMap) {
  state.activeLocationId = locationId;
  const location = mapData.getLocationById(locationId);

  if (location && panMap && state.map) {
    state.map.setView(getLeafletLatLng(location), 2, { animate: true, duration: 1 });
    
    // Open Popup
    const markerObj = state.markersById[location.id];
    if (markerObj && markerObj.marker) {
      markerObj.marker.openPopup();
    }
  }
  renderAll(true);
}

function createMarker(location) {
  const color = getLocationColor(location.type);
  const isCity = location.type === 'City';
  
  const iconHtml = `
    <div class="custom-marker ${shouldShowPermanentLabel(location) ? 'always-show-label' : ''}">
      <div class="marker-core" style="background:${color}"></div>
      <div class="marker-label" style="border-color:${color}">${escapeHtml(location.name)}</div>
    </div>
  `;

  const icon = L.divIcon({
    html: iconHtml,
    className: '',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -10]
  });

  const marker = L.marker(getLeafletLatLng(location), { icon: icon });

  // Popup Content
  const popupHtml = `
    <div class="popup-title">${escapeHtml(location.name)}</div>
    <div class="popup-zone">${escapeHtml(location.zone)} &middot; ${escapeHtml(location.type)}</div>
    <a href="#" class="popup-btn" onclick="window.customFocusLocation('${location.id}'); return false;">Ver Estoque / Loots</a>
  `;
  marker.bindPopup(popupHtml, { autoPanPadding: [50, 50] });

  marker.on('click', function () {
    focusLocation(location.id, false);
  });

  state.markersById[location.id] = { marker: marker, location: location };
}

window.customFocusLocation = function(id) {
  focusLocation(id, true);
};

function updateMarkers(visibleLocations) {
  if (!state.map || !state.markerLayer) return;
  state.markerLayer.clearLayers();

  const visibleIds = new Set(visibleLocations.map(l => l.id));

  // Determine active marker to bring it to front
  let activeMarkerInstance = null;

  mapData.locations.forEach(function (location) {
    if (visibleIds.has(location.id)) {
      const markerObj = state.markersById[location.id];
      const isAct = state.activeLocationId === location.id;
      
      const el = markerObj.marker.getElement();
      if (el) {
        const markerDiv = el.querySelector('.custom-marker');
        if (markerDiv) {
          if (isAct) markerDiv.classList.add('active-marker');
          else markerDiv.classList.remove('active-marker');
        }
      }

      state.markerLayer.addLayer(markerObj.marker);
      if (isAct) activeMarkerInstance = markerObj.marker;
    }
  });

  // Re-append active marker class correctly because DOM nodes are recreated by Leaflet
  setTimeout(() => {
    mapData.locations.forEach(location => {
      if (visibleIds.has(location.id)) {
        const isAct = state.activeLocationId === location.id;
        const el = state.markersById[location.id].marker.getElement();
        if (el) {
          const markerDiv = el.querySelector('.custom-marker');
          if (markerDiv) {
            if (isAct) markerDiv.classList.add('active-marker');
            else markerDiv.classList.remove('active-marker');
          }
        }
      }
    });
  }, 10);
}

function syncControls() {
  document.getElementById('map-search').value = state.activeItem || state.search;
  document.getElementById('map-zone').value = state.zone;
  document.getElementById('map-kind').value = state.kind;
  document.getElementById('map-point-type').value = state.pointType;
}

function renderAll(skipMapFit) {
  state.suppressFit = Boolean(skipMapFit);
  syncControls();

  if (state.activeItem) state.search = '';
  else state.search = document.getElementById('map-search').value.trim();

  const visibleLocations = getVisibleLocations();
  if (!state.activeLocationId || !visibleLocations.some(l => l.id === state.activeLocationId)) {
    state.activeLocationId = visibleLocations[0] ? visibleLocations[0].id : '';
  }

  updateMarkers(visibleLocations);
  updateSummary(visibleLocations);
  renderResults(visibleLocations);
  renderDetail(state.activeLocationId);
  updateUrl();

  if (!skipMapFit) fitToLocations(visibleLocations);
  state.suppressFit = false;
}

function populateFilters() {
  const zoneSelect = document.getElementById('map-zone');
  const pointTypeSelect = document.getElementById('map-point-type');

  const zones = [...new Set(mapData.locations.map(l => l.zone))].sort();
  const pointTypes = [...new Set(mapData.locations.map(l => l.type))].sort();

  zones.forEach(function (zone) {
    const option = document.createElement('option');
    option.value = zone; option.textContent = zone;
    zoneSelect.appendChild(option);
  });

  pointTypes.forEach(function (pointType) {
    const option = document.createElement('option');
    option.value = pointType; option.textContent = pointType;
    pointTypeSelect.appendChild(option);
  });

  Object.entries(itemKindLabels).forEach(entry => {
    const option = document.createElement('option');
    option.value = entry[0]; option.textContent = entry[1];
    document.getElementById('map-kind').appendChild(option);
  });
}

function buildMap() {
  state.map = L.map('kenshi-map', {
    crs: L.CRS.Simple,
    minZoom: -1.5,
    maxZoom: 3,
    zoomSnap: 0.5,
    attributionControl: false
  });

  // Calculate bounds: [ymin, xmin], [ymax, xmax] -> our world is 4000x4000.
  // We place [0, 0] at bottom-left and [4000, 4000] at top-right
  const bounds = [[0, 0], [mapData.worldSize, mapData.worldSize]];
  
  L.imageOverlay(mapData.imagePath, bounds).addTo(state.map);
  state.map.setMaxBounds([[ -500, -500 ], [ mapData.worldSize + 500, mapData.worldSize + 500 ]]);
  state.map.fitBounds(bounds);

  state.markerLayer = L.featureGroup().addTo(state.map);
  mapData.locations.forEach(createMarker);
  
  renderAll();
}

function bindControls() {
  document.getElementById('map-search').addEventListener('input', function (event) {
    state.activeItem = ''; state.search = event.target.value.trim(); renderAll();
  });
  document.getElementById('map-zone').addEventListener('change', function (event) {
    state.zone = event.target.value; renderAll();
  });
  document.getElementById('map-kind').addEventListener('change', function (event) {
    state.kind = event.target.value; renderAll();
  });
  document.getElementById('map-point-type').addEventListener('change', function (event) {
    state.pointType = event.target.value; renderAll();
  });
  document.getElementById('clear-filters').addEventListener('click', function () {
    state.search = ''; state.zone = ''; state.kind = ''; state.pointType = ''; state.activeItem = '';
    renderAll();
  });
}

function initFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const item = params.get('item');
  const location = params.get('location');
  const zone = params.get('zone');
  const kind = params.get('kind');

  if (item) state.activeItem = item;
  if (zone) state.zone = zone;
  if (kind) state.kind = kind;
  if (location && mapData.getLocationById(location)) state.activeLocationId = location;
}

window.addEventListener('DOMContentLoaded', function () {
  renderLegend();
  populateFilters();
  bindControls();
  initFromQuery();
  buildMap();
});
