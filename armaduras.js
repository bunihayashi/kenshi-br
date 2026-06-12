/**
 * Lógica da Página de Armaduras
 * Usa window.ARMOUR_DATA (armaduras-data.js)
 */

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function gradeLabel(grade) {
  const map = {
    'None': 'Sem Proteção',
    'Clothing': 'Vestuário',
    'Light': 'Leve',
    'Medium': 'Médio',
    'Heavy': 'Pesado'
  };
  return map[grade] || grade;
}

function gradeColor(grade) {
  const map = {
    'None': 'neutral',
    'Clothing': 'teal',
    'Light': 'green',
    'Medium': 'gold',
    'Heavy': 'rust'
  };
  return map[grade] || '';
}

function calcArmourOverall(item) {
  // For robot limbs, use efficiency + maxHp-based score
  if (item.limbType) {
    return (item.efficiency || 0) + (item.maxHp || 0) / 5;
  }
  // Standard armour scoring
  const cutScore = (item.cut / 52) * 40;
  const bluntScore = (item.blunt / 31) * 30;
  const coverageScore = (item.coverage / 100) * 20;
  const burnScore = (item.burn / 80) * 10;
  return cutScore + bluntScore + coverageScore + burnScore;
}

function getRankBadge(rank) {
  if (rank === 1) return { label: '1', cls: 'rank-1' };
  if (rank === 2) return { label: '2', cls: 'rank-2' };
  if (rank === 3) return { label: '3', cls: 'rank-3' };
  return { label: `${rank}`, cls: 'rank-other' };
}

function bestClass(collection, item, attr) {
  const values = collection.map(e => e[attr] || 0);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const current = item[attr] || 0;
  if (max !== min && current === max) return 'good';
  if (max !== min && current === min) return 'bad';
  return '';
}

function renderTableSortHead(key, label) {
  const sorted = currentSort === key;
  const arrow = sorted ? (currentDir === 'desc' ? '▼' : '▲') : '▼';
  return `<th onclick="sortByTable('${key}')" class="${sorted ? 'sorted' : ''}">${label} <span class="sort-arrow">${arrow}</span></th>`;
}

function renderRankingSortHead(key, label) {
  const sorted = rankingSort === key;
  const arrow = sorted ? (rankingDir === 'desc' ? '▼' : '▲') : '▼';
  return `<th onclick="sortRanking('${key}')" class="${sorted ? 'sorted' : ''}">${label} <span class="sort-arrow">${arrow}</span></th>`;
}

function getValue(id, fallback) {
  const el = document.getElementById(id);
  return el ? el.value : (fallback !== undefined ? fallback : '');
}

function getNumber(id, fallback) {
  const el = document.getElementById(id);
  return el ? Number(el.value) : fallback;
}

function buildItemNotes(item) {
  const notes = [];
  if (item.coverageDetails && item.coverageDetails.length) {
    notes.push(`Cobertura: ${item.coverageDetails.join(' | ')}`);
  }
  if (item.weather && item.weather.length) {
    notes.push(`Proteções climáticas: ${item.weather.join(' | ')}`);
  }
  if (item.bonusStats) {
    notes.push(`Efeitos: ${item.bonusStats}`);
  }
  if (item.stackable) {
    notes.push('Permite empilhar itens compatíveis.');
  }
  if (item.sources && item.sources.length) {
    notes.push(...item.sources.map(source => `Fonte: ${source}`));
  }
  return notes.length ? notes : ['Sem informações adicionais registradas.'];
}

function getAllCatalogItems() {
  return Object.entries(catalogs).flatMap(([catalogKey, catalog]) =>
    catalog.items.map(item => ({ catalogKey, item }))
  );
}

function findCatalogItem(query) {
  const normalized = String(query || '').trim().toLowerCase();
  if (!normalized) return null;
  return getAllCatalogItems().find(({ item }) =>
    item.id.toLowerCase() === normalized ||
    item.name.toLowerCase() === normalized ||
    item.nameEn.toLowerCase() === normalized
  ) || null;
}

function getMapSourceHref(item, source) {
  const url = new URL('mapa.html', window.location.href);
  url.searchParams.set('item', item.name);
  if (source && source.zone) url.searchParams.set('zone', source.zone);
  return `${url.pathname}${url.search}`;
}

const catalogs = {
  headgear: {
    eye: '// catálogo de armaduras',
    title: 'Capacetes',
    desc: 'Coberturas de cabeça desde chapéus de palha até capacetes de caranguejo. Escolha o equilíbrio certo entre proteção e furtividade.',
    tip: '<strong>Dica:</strong> Capacetes Pesados dão 100% de cobertura craniana, mas penalizam furtividade. Para ninjas e assassinos, prefira opções Leves ou Médias.',
    rankingTitle: 'Ranking de Capacetes',
    rankingDesc: 'Compare proteção e cobertura de cada capacete disponível no jogo.',
    items: window.ARMOUR_DATA.headgear,
    defaultSort: 'overall',
    defaultDir: 'desc',
    defaultRankingSort: 'cut',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="cut">Res. Corte</option>
            <option value="blunt">Res. Contusão</option>
            <option value="burn">Res. Queimadura</option>
            <option value="coverage">Cobertura</option>
            <option value="overall" selected>Avaliação geral</option>
          </select>
        </div>
        <div>
          <label for="sort-dir">Direção</label>
          <select id="sort-dir" onchange="applyFilters()">
            <option value="desc">Melhor -> Pior</option>
            <option value="asc">Pior -> Melhor</option>
          </select>
        </div>
        <div>
          <label for="f-grade">Grau</label>
          <select id="f-grade" onchange="applyFilters()">
            <option value="all">Todos</option>
            <option value="Light">Leve</option>
            <option value="Medium">Médio</option>
            <option value="Heavy">Pesado</option>
            <option value="Clothing">Vestuário</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(item) {
      const grade = getValue('f-grade', 'all');
      if (grade !== 'all' && item.grade !== grade) return false;
      return true;
    },
    getSortValue(item, attr) {
      if (attr === 'overall') return calcArmourOverall(item);
      if (attr === 'name') return item.name;
      return item[attr] || 0;
    },
    renderCard(item, index) {
      const rank = getRankBadge(index + 1);
      const delay = index * 0.06;
      return `<div class="weapon-card" onclick="openModal('${item.id}')" style="animation-delay:${delay}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='weapons/placeholder.png'"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${item.name}</div>
            <div class="weapon-card-class">${gradeLabel(item.grade)} — ${item.role}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val ${item.cut >= 30 ? 'positive' : ''}">${item.cut}%</div><div class="wc-stat-lbl">Corte</div></div>
          <div class="wc-stat"><div class="wc-stat-val ${item.blunt >= 20 ? 'positive' : ''}">${item.blunt}%</div><div class="wc-stat-lbl">Contusão</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${item.coverage}%</div><div class="wc-stat-lbl">Cobertura</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Corte</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${(item.cut / 55) * 100}%"></div></div><span class="wc-bar-val">${item.cut}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Contusão</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${(item.blunt / 35) * 100}%"></div></div><span class="wc-bar-val">${item.blunt}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Queimad.</span><div class="wc-bar-track"><div class="wc-bar-fill gold" style="width:${(item.burn / 100) * 100}%"></div></div><span class="wc-bar-val">${item.burn}%</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Peso: ${item.weight}kg</span>
          <span class="weapon-card-bonus">${item.value.toLocaleString()} gatos</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Item')}
        ${renderTableSortHead('cut', 'Corte')}
        ${renderTableSortHead('blunt', 'Contusão')}
        ${renderTableSortHead('burn', 'Queimadura')}
        ${renderTableSortHead('coverage', 'Cobertura')}
        ${renderTableSortHead('weight', 'Peso')}`;
    },
    renderTableRow(item) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${item.cut >= 40 ? 'good' : ''}">${item.cut}%</td>
        <td class="${item.blunt >= 25 ? 'good' : ''}">${item.blunt}%</td>
        <td class="${item.burn > 0 ? 'good' : ''}">${item.burn}%</td>
        <td class="${item.coverage >= 90 ? 'good' : item.coverage === 0 ? 'bad' : ''}">${item.coverage}%</td>
        <td>${item.weight}kg</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Item</th>
        ${renderRankingSortHead('cut', 'Corte')}
        ${renderRankingSortHead('blunt', 'Contusão')}
        ${renderRankingSortHead('burn', 'Queimad.')}
        ${renderRankingSortHead('coverage', 'Cobertura')}
        ${renderRankingSortHead('value', 'Valor')}`;
    },
    renderRankingRow(item, index) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${bestClass(window.ARMOUR_DATA.headgear, item, 'cut')}">${item.cut}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.headgear, item, 'blunt')}">${item.blunt}%</td>
        <td class="${item.burn > 0 ? 'good' : ''}">${item.burn}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.headgear, item, 'coverage')}">${item.coverage}%</td>
        <td>${item.value.toLocaleString()}</td>
      </tr>`;
    },
    getRankingValue(item, attr) { return item[attr] || 0; },
    getModalData(item) {
      return {
        subtitle: `${gradeLabel(item.grade)} — ${item.slot}`,
        desc: item.desc,
        stats: [
          { label: 'Res. Corte', val: `${item.cut}%`, cls: item.cut >= 30 ? 'positive' : '' },
          { label: 'Res. Contusão', val: `${item.blunt}%`, cls: item.blunt >= 20 ? 'positive' : '' },
          { label: 'Res. Queimadura', val: `${item.burn}%`, cls: item.burn > 0 ? 'positive' : '' },
          { label: 'Cobertura', val: `${item.coverage}%`, cls: item.coverage >= 90 ? 'positive' : '' },
          { label: 'Peso', val: `${item.weight}kg`, cls: '' },
          { label: 'Valor', val: `${item.value.toLocaleString()} gatos`, cls: '' }
        ],
        bars: [
          { label: 'Resistência ao Corte', val: item.cut, max: 55, cls: 'cut', display: `${item.cut}%` },
          { label: 'Resistência Contusão', val: item.blunt, max: 35, cls: 'blunt', display: `${item.blunt}%` },
          { label: 'Resistência Queimadura', val: item.burn, max: 100, cls: 'gold', display: `${item.burn}%` },
          { label: 'Cobertura Craniana', val: item.coverage, max: 100, cls: 'speed', display: `${item.coverage}%` }
        ],
        notesTitle: 'Onde Encontrar',
        notes: buildItemNotes(item)
      };
    }
  },

  shirts: {
    eye: '// catálogo de armaduras',
    title: 'Camisas',
    desc: 'Camisas e coberturas superiores para o torso. De trapos a cotas de malha de alta qualidade.',
    tip: '<strong>Dica:</strong> Cotas de malha oferecem a melhor resistência a corte para camisas. Para furtividade, Gi Ninja ou trapos são superiores.',
    rankingTitle: 'Ranking de Camisas',
    rankingDesc: 'Compare a proteção das coberturas de torso disponíveis.',
    items: window.ARMOUR_DATA.shirts,
    defaultSort: 'overall',
    defaultDir: 'desc',
    defaultRankingSort: 'cut',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="cut">Res. Corte</option>
            <option value="blunt">Res. Contusão</option>
            <option value="coverage">Cobertura</option>
            <option value="overall" selected>Avaliação geral</option>
          </select>
        </div>
        <div>
          <label for="sort-dir">Direção</label>
          <select id="sort-dir" onchange="applyFilters()">
            <option value="desc">Melhor -> Pior</option>
            <option value="asc">Pior -> Melhor</option>
          </select>
        </div>
        <div>
          <label for="f-grade">Grau</label>
          <select id="f-grade" onchange="applyFilters()">
            <option value="all">Todos</option>
            <option value="Light">Leve</option>
            <option value="Medium">Médio</option>
            <option value="Clothing">Vestuário</option>
            <option value="None">Sem Proteção</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(item) {
      const grade = getValue('f-grade', 'all');
      if (grade !== 'all' && item.grade !== grade) return false;
      return true;
    },
    getSortValue(item, attr) {
      if (attr === 'overall') return calcArmourOverall(item);
      if (attr === 'name') return item.name;
      return item[attr] || 0;
    },
    renderCard(item, index) {
      const rank = getRankBadge(index + 1);
      return `<div class="weapon-card" onclick="openModal('${item.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='weapons/placeholder.png'"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${item.name}</div>
            <div class="weapon-card-class">${gradeLabel(item.grade)} — ${item.role}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val ${item.cut >= 20 ? 'positive' : ''}">${item.cut}%</div><div class="wc-stat-lbl">Corte</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${item.blunt}%</div><div class="wc-stat-lbl">Contusão</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${item.coverage}%</div><div class="wc-stat-lbl">Cobertura</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Corte</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${(item.cut / 30) * 100}%"></div></div><span class="wc-bar-val">${item.cut}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Contusão</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${(item.blunt / 15) * 100}%"></div></div><span class="wc-bar-val">${item.blunt}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Cobert.</span><div class="wc-bar-track"><div class="wc-bar-fill speed" style="width:${item.coverage}%"></div></div><span class="wc-bar-val">${item.coverage}%</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Peso: ${item.weight}kg</span>
          <span class="weapon-card-bonus">${item.value.toLocaleString()} gatos</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Item')}
        ${renderTableSortHead('cut', 'Corte')}
        ${renderTableSortHead('blunt', 'Contusão')}
        ${renderTableSortHead('coverage', 'Cobertura')}
        ${renderTableSortHead('weight', 'Peso')}`;
    },
    renderTableRow(item) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${item.cut >= 20 ? 'good' : ''}">${item.cut}%</td>
        <td>${item.blunt}%</td>
        <td class="${item.coverage >= 90 ? 'good' : ''}">${item.coverage}%</td>
        <td>${item.weight}kg</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Item</th>
        ${renderRankingSortHead('cut', 'Corte')}
        ${renderRankingSortHead('blunt', 'Contusão')}
        ${renderRankingSortHead('coverage', 'Cobertura')}
        ${renderRankingSortHead('value', 'Valor')}`;
    },
    renderRankingRow(item, index) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${bestClass(window.ARMOUR_DATA.shirts, item, 'cut')}">${item.cut}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.shirts, item, 'blunt')}">${item.blunt}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.shirts, item, 'coverage')}">${item.coverage}%</td>
        <td>${item.value.toLocaleString()}</td>
      </tr>`;
    },
    getRankingValue(item, attr) { return item[attr] || 0; },
    getModalData(item) {
      return {
        subtitle: `${gradeLabel(item.grade)} — ${item.slot}`,
        desc: item.desc,
        stats: [
          { label: 'Res. Corte', val: `${item.cut}%`, cls: item.cut >= 20 ? 'positive' : '' },
          { label: 'Res. Contusão', val: `${item.blunt}%`, cls: '' },
          { label: 'Cobertura', val: `${item.coverage}%`, cls: item.coverage >= 90 ? 'positive' : '' },
          { label: 'Peso', val: `${item.weight}kg`, cls: '' },
          { label: 'Valor', val: `${item.value.toLocaleString()} gatos`, cls: '' }
        ],
        bars: [
          { label: 'Resistência ao Corte', val: item.cut, max: 30, cls: 'cut', display: `${item.cut}%` },
          { label: 'Resistência Contusão', val: item.blunt, max: 15, cls: 'blunt', display: `${item.blunt}%` },
          { label: 'Cobertura Corporal', val: item.coverage, max: 100, cls: 'speed', display: `${item.coverage}%` }
        ],
        notesTitle: 'Onde Encontrar',
        notes: buildItemNotes(item)
      };
    }
  },

  bodyArmour: {
    eye: '// catálogo de armaduras',
    title: 'Armadura Corporal',
    desc: 'Armaduras para o torso desde trapos até a lendária Armadura Caranguejo. Defina seu estilo de combate pela proteção escolhida.',
    tip: '<strong>Dica:</strong> A Armadura Caranguejo é a melhor do jogo mas muito rara. A Armadura Samurai é acessível e oferece cobertura total.',
    rankingTitle: 'Ranking de Armadura Corporal',
    rankingDesc: 'Compare proteção, cobertura e valor de custo-benefício de cada armadura.',
    items: window.ARMOUR_DATA.bodyArmour,
    defaultSort: 'overall',
    defaultDir: 'desc',
    defaultRankingSort: 'cut',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="cut">Res. Corte</option>
            <option value="blunt">Res. Contusão</option>
            <option value="burn">Res. Queimadura</option>
            <option value="coverage">Cobertura</option>
            <option value="value">Valor</option>
            <option value="overall" selected>Avaliação geral</option>
          </select>
        </div>
        <div>
          <label for="sort-dir">Direção</label>
          <select id="sort-dir" onchange="applyFilters()">
            <option value="desc">Melhor -> Pior</option>
            <option value="asc">Pior -> Melhor</option>
          </select>
        </div>
        <div>
          <label for="f-grade">Grau</label>
          <select id="f-grade" onchange="applyFilters()">
            <option value="all">Todos</option>
            <option value="Light">Leve</option>
            <option value="Medium">Médio</option>
            <option value="Heavy">Pesado</option>
            <option value="Clothing">Vestuário</option>
            <option value="None">Sem Proteção</option>
          </select>
        </div>
        <div>
          <label for="f-acid">Resistência Ácida</label>
          <select id="f-acid" onchange="applyFilters()">
            <option value="all">Todos</option>
            <option value="yes">Com resistência</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(item) {
      const grade = getValue('f-grade', 'all');
      if (grade !== 'all' && item.grade !== grade) return false;
      const acid = getValue('f-acid', 'all');
      if (acid === 'yes' && item.burn <= 0) return false;
      return true;
    },
    getSortValue(item, attr) {
      if (attr === 'overall') return calcArmourOverall(item);
      if (attr === 'name') return item.name;
      return item[attr] || 0;
    },
    renderCard(item, index) {
      const rank = getRankBadge(index + 1);
      return `<div class="weapon-card" onclick="openModal('${item.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='weapons/placeholder.png'"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${item.name}</div>
            <div class="weapon-card-class">${gradeLabel(item.grade)} — ${item.role}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val ${item.cut >= 30 ? 'positive' : ''}">${item.cut}%</div><div class="wc-stat-lbl">Corte</div></div>
          <div class="wc-stat"><div class="wc-stat-val ${item.blunt >= 20 ? 'positive' : ''}">${item.blunt}%</div><div class="wc-stat-lbl">Contusão</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${item.coverage}%</div><div class="wc-stat-lbl">Cobertura</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Corte</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${(item.cut / 45) * 100}%"></div></div><span class="wc-bar-val">${item.cut}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Contusão</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${(item.blunt / 30) * 100}%"></div></div><span class="wc-bar-val">${item.blunt}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Queimad.</span><div class="wc-bar-track"><div class="wc-bar-fill gold" style="width:${(item.burn / 100) * 100}%"></div></div><span class="wc-bar-val">${item.burn}%</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Peso: ${item.weight}kg</span>
          <span class="weapon-card-bonus">${item.value.toLocaleString()} gatos</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Item')}
        ${renderTableSortHead('cut', 'Corte')}
        ${renderTableSortHead('blunt', 'Contusão')}
        ${renderTableSortHead('burn', 'Queimadura')}
        ${renderTableSortHead('coverage', 'Cobertura')}
        ${renderTableSortHead('weight', 'Peso')}`;
    },
    renderTableRow(item) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${item.cut >= 35 ? 'good' : ''}">${item.cut}%</td>
        <td class="${item.blunt >= 25 ? 'good' : ''}">${item.blunt}%</td>
        <td class="${item.burn > 0 ? 'good' : ''}">${item.burn}%</td>
        <td class="${item.coverage >= 90 ? 'good' : item.coverage === 0 ? 'bad' : ''}">${item.coverage}%</td>
        <td>${item.weight}kg</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Item</th>
        ${renderRankingSortHead('cut', 'Corte')}
        ${renderRankingSortHead('blunt', 'Contusão')}
        ${renderRankingSortHead('burn', 'Queimad.')}
        ${renderRankingSortHead('coverage', 'Cobertura')}
        ${renderRankingSortHead('value', 'Valor')}`;
    },
    renderRankingRow(item, index) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${bestClass(window.ARMOUR_DATA.bodyArmour, item, 'cut')}">${item.cut}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.bodyArmour, item, 'blunt')}">${item.blunt}%</td>
        <td class="${item.burn > 0 ? 'good' : ''}">${item.burn}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.bodyArmour, item, 'coverage')}">${item.coverage}%</td>
        <td>${item.value.toLocaleString()}</td>
      </tr>`;
    },
    getRankingValue(item, attr) { return item[attr] || 0; },
    getModalData(item) {
      return {
        subtitle: `${gradeLabel(item.grade)} — ${item.slot}`,
        desc: item.desc,
        stats: [
          { label: 'Res. Corte', val: `${item.cut}%`, cls: item.cut >= 35 ? 'positive' : '' },
          { label: 'Res. Contusão', val: `${item.blunt}%`, cls: item.blunt >= 20 ? 'positive' : '' },
          { label: 'Res. Queimadura', val: `${item.burn}%`, cls: item.burn > 0 ? 'positive' : '' },
          { label: 'Cobertura', val: `${item.coverage}%`, cls: item.coverage >= 90 ? 'positive' : '' },
          { label: 'Peso', val: `${item.weight}kg`, cls: '' },
          { label: 'Valor', val: `${item.value.toLocaleString()} gatos`, cls: '' }
        ],
        bars: [
          { label: 'Resistência ao Corte', val: item.cut, max: 45, cls: 'cut', display: `${item.cut}%` },
          { label: 'Resistência Contusão', val: item.blunt, max: 30, cls: 'blunt', display: `${item.blunt}%` },
          { label: 'Resistência Queimadura', val: item.burn, max: 100, cls: 'gold', display: `${item.burn}%` },
          { label: 'Cobertura Corporal', val: item.coverage, max: 100, cls: 'speed', display: `${item.coverage}%` }
        ],
        notesTitle: 'Onde Encontrar',
        notes: buildItemNotes(item)
      };
    }
  },

  legwear: {
    eye: '// catálogo de armaduras',
    title: 'Calças',
    desc: 'Coberturas para as pernas, de calças ninja a placas samurai. Proteja-se de ataques baixos.',
    tip: '<strong>Dica:</strong> As Calças Caranguejo oferecem a máxima proteção de pernas com resistência extra a ácido. Para mobilidade, opte por opções Leves.',
    rankingTitle: 'Ranking de Calças',
    rankingDesc: 'Comparativo de proteção e cobertura para as pernas.',
    items: window.ARMOUR_DATA.legwear,
    defaultSort: 'overall',
    defaultDir: 'desc',
    defaultRankingSort: 'cut',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="cut">Res. Corte</option>
            <option value="blunt">Res. Contusão</option>
            <option value="coverage">Cobertura</option>
            <option value="overall" selected>Avaliação geral</option>
          </select>
        </div>
        <div>
          <label for="sort-dir">Direção</label>
          <select id="sort-dir" onchange="applyFilters()">
            <option value="desc">Melhor -> Pior</option>
            <option value="asc">Pior -> Melhor</option>
          </select>
        </div>
        <div>
          <label for="f-grade">Grau</label>
          <select id="f-grade" onchange="applyFilters()">
            <option value="all">Todos</option>
            <option value="Light">Leve</option>
            <option value="Medium">Médio</option>
            <option value="Heavy">Pesado</option>
            <option value="None">Sem Proteção</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(item) {
      const grade = getValue('f-grade', 'all');
      if (grade !== 'all' && item.grade !== grade) return false;
      return true;
    },
    getSortValue(item, attr) {
      if (attr === 'overall') return calcArmourOverall(item);
      if (attr === 'name') return item.name;
      return item[attr] || 0;
    },
    renderCard(item, index) {
      const rank = getRankBadge(index + 1);
      return `<div class="weapon-card" onclick="openModal('${item.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='weapons/placeholder.png'"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${item.name}</div>
            <div class="weapon-card-class">${gradeLabel(item.grade)} — ${item.role}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val ${item.cut >= 30 ? 'positive' : ''}">${item.cut}%</div><div class="wc-stat-lbl">Corte</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${item.blunt}%</div><div class="wc-stat-lbl">Contusão</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${item.coverage}%</div><div class="wc-stat-lbl">Cobertura</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Corte</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${(item.cut / 45) * 100}%"></div></div><span class="wc-bar-val">${item.cut}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Contusão</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${(item.blunt / 30) * 100}%"></div></div><span class="wc-bar-val">${item.blunt}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Queimad.</span><div class="wc-bar-track"><div class="wc-bar-fill gold" style="width:${(item.burn / 100) * 100}%"></div></div><span class="wc-bar-val">${item.burn}%</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Peso: ${item.weight}kg</span>
          <span class="weapon-card-bonus">${item.value.toLocaleString()} gatos</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Item')}
        ${renderTableSortHead('cut', 'Corte')}
        ${renderTableSortHead('blunt', 'Contusão')}
        ${renderTableSortHead('burn', 'Queimadura')}
        ${renderTableSortHead('coverage', 'Cobertura')}
        ${renderTableSortHead('weight', 'Peso')}`;
    },
    renderTableRow(item) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${item.cut >= 35 ? 'good' : ''}">${item.cut}%</td>
        <td class="${item.blunt >= 20 ? 'good' : ''}">${item.blunt}%</td>
        <td class="${item.burn > 0 ? 'good' : ''}">${item.burn}%</td>
        <td class="${item.coverage >= 100 ? 'good' : item.coverage === 0 ? 'bad' : ''}">${item.coverage}%</td>
        <td>${item.weight}kg</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Item</th>
        ${renderRankingSortHead('cut', 'Corte')}
        ${renderRankingSortHead('blunt', 'Contusão')}
        ${renderRankingSortHead('burn', 'Queimad.')}
        ${renderRankingSortHead('coverage', 'Cobertura')}
        ${renderRankingSortHead('value', 'Valor')}`;
    },
    renderRankingRow(item, index) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${bestClass(window.ARMOUR_DATA.legwear, item, 'cut')}">${item.cut}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.legwear, item, 'blunt')}">${item.blunt}%</td>
        <td class="${item.burn > 0 ? 'good' : ''}">${item.burn}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.legwear, item, 'coverage')}">${item.coverage}%</td>
        <td>${item.value.toLocaleString()}</td>
      </tr>`;
    },
    getRankingValue(item, attr) { return item[attr] || 0; },
    getModalData(item) {
      return {
        subtitle: `${gradeLabel(item.grade)} — ${item.slot}`,
        desc: item.desc,
        stats: [
          { label: 'Res. Corte', val: `${item.cut}%`, cls: item.cut >= 30 ? 'positive' : '' },
          { label: 'Res. Contusão', val: `${item.blunt}%`, cls: '' },
          { label: 'Res. Queimadura', val: `${item.burn}%`, cls: item.burn > 0 ? 'positive' : '' },
          { label: 'Cobertura', val: `${item.coverage}%`, cls: item.coverage >= 100 ? 'positive' : '' },
          { label: 'Peso', val: `${item.weight}kg`, cls: '' },
          { label: 'Valor', val: `${item.value.toLocaleString()} gatos`, cls: '' }
        ],
        bars: [
          { label: 'Resistência ao Corte', val: item.cut, max: 45, cls: 'cut', display: `${item.cut}%` },
          { label: 'Resistência Contusão', val: item.blunt, max: 30, cls: 'blunt', display: `${item.blunt}%` },
          { label: 'Resistência Queimadura', val: item.burn, max: 100, cls: 'gold', display: `${item.burn}%` },
          { label: 'Cobertura das Pernas', val: item.coverage, max: 100, cls: 'speed', display: `${item.coverage}%` }
        ],
        notesTitle: 'Onde Encontrar',
        notes: buildItemNotes(item)
      };
    }
  },

  footwear: {
    eye: '// catálogo de armaduras',
    title: 'Calçados',
    desc: 'Botas, sandálias e calçados especiais. Cada um afeta furtividade, velocidade e proteção de pernas de forma diferente.',
    tip: '<strong>Dica:</strong> Sandálias de Madeira dão bônus de atletismo. Botas Samurai têm a maior proteção, mas quase zeram a furtividade.',
    rankingTitle: 'Ranking de Calçados',
    rankingDesc: 'Compare proteção e efeitos de movimento de cada calçado.',
    items: window.ARMOUR_DATA.footwear,
    defaultSort: 'overall',
    defaultDir: 'desc',
    defaultRankingSort: 'cut',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="cut">Res. Corte</option>
            <option value="blunt">Res. Contusão</option>
            <option value="value">Valor</option>
            <option value="overall" selected>Avaliação geral</option>
          </select>
        </div>
        <div>
          <label for="sort-dir">Direção</label>
          <select id="sort-dir" onchange="applyFilters()">
            <option value="desc">Melhor -> Pior</option>
            <option value="asc">Pior -> Melhor</option>
          </select>
        </div>
        <div>
          <label for="f-grade">Grau</label>
          <select id="f-grade" onchange="applyFilters()">
            <option value="all">Todos</option>
            <option value="Light">Leve</option>
            <option value="Medium">Médio</option>
            <option value="Heavy">Pesado</option>
            <option value="None">Sem Proteção</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(item) {
      const grade = getValue('f-grade', 'all');
      if (grade !== 'all' && item.grade !== grade) return false;
      return true;
    },
    getSortValue(item, attr) {
      if (attr === 'overall') return calcArmourOverall(item);
      if (attr === 'name') return item.name;
      return item[attr] || 0;
    },
    renderCard(item, index) {
      const rank = getRankBadge(index + 1);
      return `<div class="weapon-card" onclick="openModal('${item.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='weapons/placeholder.png'"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${item.name}</div>
            <div class="weapon-card-class">${gradeLabel(item.grade)} — ${item.role}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val ${item.cut >= 25 ? 'positive' : ''}">${item.cut}%</div><div class="wc-stat-lbl">Corte</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${item.blunt}%</div><div class="wc-stat-lbl">Contusão</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${item.value.toLocaleString()}</div><div class="wc-stat-lbl">Valor</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Corte</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${(item.cut / 38) * 100}%"></div></div><span class="wc-bar-val">${item.cut}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Contusão</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${(item.blunt / 28) * 100}%"></div></div><span class="wc-bar-val">${item.blunt}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Cobert.</span><div class="wc-bar-track"><div class="wc-bar-fill speed" style="width:${item.coverage}%"></div></div><span class="wc-bar-val">${item.coverage}%</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Peso: ${item.weight}kg</span>
          <span class="weapon-card-bonus">${item.value.toLocaleString()} gatos</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Item')}
        ${renderTableSortHead('cut', 'Corte')}
        ${renderTableSortHead('blunt', 'Contusão')}
        ${renderTableSortHead('coverage', 'Cobertura')}
        ${renderTableSortHead('weight', 'Peso')}
        ${renderTableSortHead('value', 'Valor')}`;
    },
    renderTableRow(item) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${item.cut >= 25 ? 'good' : ''}">${item.cut}%</td>
        <td>${item.blunt}%</td>
        <td>${item.coverage}%</td>
        <td>${item.weight}kg</td>
        <td>${item.value.toLocaleString()}</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Item</th>
        ${renderRankingSortHead('cut', 'Corte')}
        ${renderRankingSortHead('blunt', 'Contusão')}
        ${renderRankingSortHead('coverage', 'Cobertura')}
        ${renderRankingSortHead('value', 'Valor')}`;
    },
    renderRankingRow(item, index) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${bestClass(window.ARMOUR_DATA.footwear, item, 'cut')}">${item.cut}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.footwear, item, 'blunt')}">${item.blunt}%</td>
        <td>${item.coverage}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.footwear, item, 'value')}">${item.value.toLocaleString()}</td>
      </tr>`;
    },
    getRankingValue(item, attr) { return item[attr] || 0; },
    getModalData(item) {
      return {
        subtitle: `${gradeLabel(item.grade)} — ${item.slot}`,
        desc: item.desc,
        stats: [
          { label: 'Res. Corte', val: `${item.cut}%`, cls: item.cut >= 25 ? 'positive' : '' },
          { label: 'Res. Contusão', val: `${item.blunt}%`, cls: '' },
          { label: 'Cobertura', val: `${item.coverage}%`, cls: '' },
          { label: 'Peso', val: `${item.weight}kg`, cls: '' },
          { label: 'Valor', val: `${item.value.toLocaleString()} gatos`, cls: '' }
        ],
        bars: [
          { label: 'Resistência ao Corte', val: item.cut, max: 38, cls: 'cut', display: `${item.cut}%` },
          { label: 'Resistência Contusão', val: item.blunt, max: 28, cls: 'blunt', display: `${item.blunt}%` },
          { label: 'Proteção Ácida', val: item.burn, max: 100, cls: 'gold', display: `${item.burn}%` }
        ],
        notesTitle: 'Onde Encontrar',
        notes: buildItemNotes(item)
      };
    }
  },

  backpacks: {
    eye: '// catálogo de armaduras',
    title: 'Mochilas',
    desc: 'Capacidade de carga extra para seu squad. Cada mochila tem penalidade de combate e redução de encumbrance diferente.',
    tip: '<strong>Dica:</strong> A Mochila de Ladrão Pequena tem zero penalidade de combate — perfeita para furtivos. Para carga pura, use mochilas de animais como Bull ou Garru.',
    rankingTitle: 'Ranking de Mochilas',
    rankingDesc: 'Compare capacidade, penalidade de combate e relação custo-benefício.',
    items: window.ARMOUR_DATA.backpacks,
    defaultSort: 'capacity',
    defaultDir: 'desc',
    defaultRankingSort: 'capacity',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="capacity" selected>Capacidade</option>
            <option value="combatPenalty">Penalidade Combate</option>
            <option value="encumbranceReduction">Redução Encumbrance</option>
            <option value="value">Valor</option>
          </select>
        </div>
        <div>
          <label for="sort-dir">Direção</label>
          <select id="sort-dir" onchange="applyFilters()">
            <option value="desc">Maior -> Menor</option>
            <option value="asc">Menor -> Maior</option>
          </select>
        </div>
        <div>
          <label for="f-combat">Penalidade Combate</label>
          <select id="f-combat" onchange="applyFilters()">
            <option value="all">Todas</option>
            <option value="zero">Zero penalidade</option>
            <option value="low">Baixa (-5 ou menos)</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(item) {
      const combat = getValue('f-combat', 'all');
      if (combat === 'zero' && item.combatPenalty !== 0) return false;
      if (combat === 'low' && item.combatPenalty < -5) return false;
      return true;
    },
    getSortValue(item, attr) {
      if (attr === 'name') return item.name;
      return item[attr] || 0;
    },
    renderCard(item, index) {
      const rank = getRankBadge(index + 1);
      return `<div class="weapon-card" onclick="openModal('${item.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='weapons/placeholder.png'"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${item.name}</div>
            <div class="weapon-card-class">${item.role}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val positive">${item.capacity || 0}</div><div class="wc-stat-lbl">Capacidade</div></div>
          <div class="wc-stat"><div class="wc-stat-val ${(item.combatPenalty || 0) < 0 ? 'negative' : 'neutral'}">${item.combatPenalty || 0}</div><div class="wc-stat-lbl">Combate</div></div>
          <div class="wc-stat"><div class="wc-stat-val positive">${item.encumbranceReduction || 0}%</div><div class="wc-stat-lbl">Redução</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Capac.</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${((item.capacity || 0) / 400) * 100}%"></div></div><span class="wc-bar-val">${item.capacity || 0}</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Encumbr.</span><div class="wc-bar-track"><div class="wc-bar-fill speed" style="width:${item.encumbranceReduction || 0}%"></div></div><span class="wc-bar-val">${item.encumbranceReduction || 0}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Combate</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${Math.max(0, 100 + ((item.combatPenalty || 0) * 5))}%"></div></div><span class="wc-bar-val">${item.combatPenalty || 0}</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Peso: ${item.weight}kg</span>
          <span class="weapon-card-bonus">${item.value.toLocaleString()} gatos</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Item')}
        ${renderTableSortHead('capacity', 'Capacidade')}
        ${renderTableSortHead('combatPenalty', 'Pen. Combate')}
        ${renderTableSortHead('encumbranceReduction', 'Red. Encumbr.')}
        ${renderTableSortHead('weight', 'Peso')}
        ${renderTableSortHead('value', 'Valor')}`;
    },
    renderTableRow(item) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${(item.capacity || 0) >= 200 ? 'good' : ''}">${item.capacity || 0}</td>
        <td class="${(item.combatPenalty || 0) < 0 ? 'bad' : 'good'}">${item.combatPenalty || 0}</td>
        <td class="${(item.encumbranceReduction || 0) >= 50 ? 'good' : ''}">${item.encumbranceReduction || 0}%</td>
        <td>${item.weight}kg</td>
        <td>${item.value.toLocaleString()}</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Item</th>
        ${renderRankingSortHead('capacity', 'Capac.')}
        ${renderRankingSortHead('combatPenalty', 'Pen. Combate')}
        ${renderRankingSortHead('encumbranceReduction', 'Red. Encumbr.')}
        ${renderRankingSortHead('value', 'Valor')}`;
    },
    renderRankingRow(item, index) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td class="${bestClass(window.ARMOUR_DATA.backpacks, item, 'capacity')}">${item.capacity || 0}</td>
        <td class="${(item.combatPenalty || 0) < -5 ? 'bad' : ''}">${item.combatPenalty || 0}</td>
        <td>${item.encumbranceReduction || 0}%</td>
        <td>${item.value.toLocaleString()}</td>
      </tr>`;
    },
    getRankingValue(item, attr) { return item[attr] || 0; },
    getModalData(item) {
      return {
        subtitle: `Mochila — ${item.role}`,
        desc: item.desc,
        stats: [
          { label: 'Capacidade', val: `${item.capacity || 0} slots`, cls: 'positive' },
          { label: 'Pen. Combate', val: `${item.combatPenalty || 0}`, cls: (item.combatPenalty || 0) < 0 ? 'negative' : '' },
          { label: 'Red. Encumbr.', val: `${item.encumbranceReduction || 0}%`, cls: 'positive' },
          { label: 'Peso', val: `${item.weight}kg`, cls: '' },
          { label: 'Valor', val: `${item.value.toLocaleString()} gatos`, cls: '' }
        ],
        bars: [
          { label: 'Capacidade de Carga', val: item.capacity || 0, max: 400, cls: 'cut', display: `${item.capacity || 0} slots` },
          { label: 'Redução Encumbrance', val: item.encumbranceReduction || 0, max: 100, cls: 'speed', display: `${item.encumbranceReduction || 0}%` },
          { label: 'Penalidade Combate (inv)', val: Math.max(0, 10 + (item.combatPenalty || 0)), max: 10, cls: 'blunt', display: `${item.combatPenalty || 0}` }
        ],
        notesTitle: 'Onde Encontrar',
        notes: buildItemNotes(item)
      };
    }
  },

  robotLimbs: {
    eye: '// catálogo de armaduras',
    title: 'Membros Robóticos',
    desc: 'Substituições cibernéticas para braços e pernas. Cada tipo tem bônus únicos de atributo para diferentes estilos de jogo.',
    tip: '<strong>Dica:</strong> Membros KLR são os mais duráveis com maior HP máximo. Para velocidade, use Pernas de Batedor. Para furtividade, Pernas Furtivas.',
    rankingTitle: 'Ranking de Membros Robóticos',
    rankingDesc: 'Compare HP máximo, valor e bônus especiais de cada membro robótico.',
    items: window.ARMOUR_DATA.robotLimbs,
    defaultSort: 'maxHp',
    defaultDir: 'desc',
    defaultRankingSort: 'maxHp',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="maxHp" selected>HP Máximo</option>
            <option value="efficiency">Eficiência</option>
            <option value="value">Valor</option>
          </select>
        </div>
        <div>
          <label for="sort-dir">Direção</label>
          <select id="sort-dir" onchange="applyFilters()">
            <option value="desc">Maior -> Menor</option>
            <option value="asc">Menor -> Maior</option>
          </select>
        </div>
        <div>
          <label for="f-limb">Tipo de Membro</label>
          <select id="f-limb" onchange="applyFilters()">
            <option value="all">Todos</option>
            <option value="Braço Esquerdo">Braço Esquerdo</option>
            <option value="Braço Direito">Braço Direito</option>
            <option value="Perna Esquerda">Perna Esquerda</option>
            <option value="Perna Direita">Perna Direita</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(item) {
      const limb = getValue('f-limb', 'all');
      if (limb !== 'all' && item.limbType !== limb) return false;
      return true;
    },
    getSortValue(item, attr) {
      if (attr === 'name') return item.name;
      return item[attr] || 0;
    },
    renderCard(item, index) {
      const rank = getRankBadge(index + 1);
      return `<div class="weapon-card" onclick="openModal('${item.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='weapons/placeholder.png'"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${item.name}</div>
            <div class="weapon-card-class">${item.limbType} — ${item.role}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val positive">${item.efficiency || 0}%</div><div class="wc-stat-lbl">Eficiência</div></div>
          <div class="wc-stat"><div class="wc-stat-val ${(item.maxHp || 0) >= 200 ? 'positive' : ''}">${item.maxHp || 0}</div><div class="wc-stat-lbl">HP Máximo</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${item.value.toLocaleString()}</div><div class="wc-stat-lbl">Valor</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Eficácia</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${item.efficiency || 0}%"></div></div><span class="wc-bar-val">${item.efficiency || 0}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">HP Máx.</span><div class="wc-bar-track"><div class="wc-bar-fill speed" style="width:${((item.maxHp || 0) / 290) * 100}%"></div></div><span class="wc-bar-val">${item.maxHp || 0}</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">${item.limbType}</span>
          <span class="weapon-card-bonus" style="font-size:10px;max-width:160px">${(item.bonusStats || '').substring(0, 40)}${(item.bonusStats || '').length > 40 ? '...' : ''}</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Membro')}
        <th>Tipo</th>
        ${renderTableSortHead('efficiency', 'Eficiência')}
        ${renderTableSortHead('maxHp', 'HP Máx.')}
        ${renderTableSortHead('value', 'Valor')}
        <th>Bônus Principais</th>`;
    },
    renderTableRow(item) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td style="font-size:11px;color:var(--sand-d)">${item.limbType}</td>
        <td class="${(item.efficiency || 0) >= 100 ? 'good' : 'bad'}">${item.efficiency || 0}%</td>
        <td class="${(item.maxHp || 0) >= 200 ? 'good' : ''}">${item.maxHp || 0}</td>
        <td>${item.value.toLocaleString()}</td>
        <td style="font-size:11px;max-width:200px">${(item.bonusStats || '').substring(0, 50)}</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Membro</th>
        <th>Tipo</th>
        ${renderRankingSortHead('efficiency', 'Eficiência')}
        ${renderRankingSortHead('maxHp', 'HP Máx.')}
        ${renderRankingSortHead('value', 'Valor')}`;
    },
    renderRankingRow(item, index) {
      return `<tr class="weapon-row" onclick="openModal('${item.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${item.image}" class="weapon-thumb" alt="" onerror="this.src='weapons/placeholder.png'">${item.name}</td>
        <td style="font-size:11px;color:var(--sand-d)">${item.limbType}</td>
        <td class="${(item.efficiency || 0) >= 100 ? 'good' : 'bad'}">${item.efficiency || 0}%</td>
        <td class="${bestClass(window.ARMOUR_DATA.robotLimbs, item, 'maxHp')}">${item.maxHp || 0}</td>
        <td>${item.value.toLocaleString()}</td>
      </tr>`;
    },
    getRankingValue(item, attr) { return item[attr] || 0; },
    getModalData(item) {
      return {
        subtitle: `${item.limbType} — ${item.role}`,
        desc: item.desc,
        stats: [
          { label: 'Eficiência', val: `${item.efficiency || 0}%`, cls: (item.efficiency || 0) >= 100 ? 'positive' : 'negative' },
          { label: 'HP Máximo', val: `${item.maxHp || 0}`, cls: (item.maxHp || 0) >= 200 ? 'positive' : '' },
          { label: 'Peso', val: `${item.weight}kg`, cls: '' },
          { label: 'Valor', val: `${item.value.toLocaleString()} gatos`, cls: '' }
        ],
        bars: [
          { label: 'Eficiência do Membro', val: item.efficiency || 0, max: 100, cls: 'cut', display: `${item.efficiency || 0}%` },
          { label: 'HP Máximo', val: item.maxHp || 0, max: 290, cls: 'speed', display: `${item.maxHp || 0}` },
          { label: 'Custo-Benefício (inv)', val: Math.max(0, 35000 - item.value) / 350, max: 100, cls: 'blunt', display: `${item.value.toLocaleString()}` }
        ],
        notesTitle: 'Bônus de Atributos',
        notes: buildItemNotes(item)
      };
    }
  }
};

// ===== STATE =====
let currentCatalog = 'headgear';
let currentView = 'cards';
let currentSort = catalogs[currentCatalog].defaultSort;
let currentDir = catalogs[currentCatalog].defaultDir;
let rankingSort = catalogs[currentCatalog].defaultRankingSort;
let rankingDir = catalogs[currentCatalog].defaultRankingDir;

// ===== HELPERS =====
function getActiveCatalog() {
  return catalogs[currentCatalog];
}

// ===== RENDER FUNCTIONS =====
function renderControls() {
  const catalog = getActiveCatalog();
  document.getElementById('controls-grid').innerHTML = catalog.renderControls();
  const sa = document.getElementById('sort-attr');
  const sd = document.getElementById('sort-dir');
  if (sa) sa.value = currentSort;
  if (sd) sd.value = currentDir;
}

function renderTableHead() {
  document.getElementById('weapons-head').innerHTML = getActiveCatalog().renderTableHead();
}

function renderRankingHead() {
  document.getElementById('ranking-head').innerHTML = getActiveCatalog().renderRankingHead();
}

function renderCards(filtered) {
  const grid = document.getElementById('weapons-grid');
  if (!filtered.length) {
    grid.innerHTML = `<div class="no-results" style="grid-column:1/-1"><div class="no-results-icon">?</div><div class="no-results-text">Nenhum item encontrado com esses filtros.</div></div>`;
    return;
  }
  grid.innerHTML = filtered.map((item, index) => getActiveCatalog().renderCard(item, index)).join('');
}

function renderTable(filtered) {
  const tbody = document.getElementById('weapons-tbody');
  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:2rem;color:var(--sand-d)">Nenhum item encontrado</td></tr>';
    return;
  }
  tbody.innerHTML = filtered.map(item => getActiveCatalog().renderTableRow(item)).join('');
}

function renderRanking() {
  const catalog = getActiveCatalog();
  const sorted = [...catalog.items].sort((a, b) => {
    const va = catalog.getRankingValue(a, rankingSort);
    const vb = catalog.getRankingValue(b, rankingSort);
    if (rankingSort === 'name') {
      return rankingDir === 'asc' ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
    }
    return rankingDir === 'desc' ? vb - va : va - vb;
  });
  document.getElementById('ranking-tbody').innerHTML = sorted.map((item, index) => catalog.renderRankingRow(item, index)).join('');
}

function applyFilters() {
  const catalog = getActiveCatalog();
  currentSort = getValue('sort-attr') || catalog.defaultSort;
  currentDir = getValue('sort-dir') || catalog.defaultDir;

  const filtered = catalog.items.filter(item => catalog.filterFn(item)).sort((a, b) => {
    const va = catalog.getSortValue(a, currentSort);
    const vb = catalog.getSortValue(b, currentSort);
    if (currentSort === 'name') {
      return currentDir === 'asc' ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
    }
    return currentDir === 'desc' ? vb - va : va - vb;
  });

  document.getElementById('results-count').textContent = `${filtered.length} item${filtered.length !== 1 ? 'ns' : ''} encontrado${filtered.length !== 1 ? 's' : ''}`;
  renderCards(filtered);
  renderTable(filtered);
}

function sortByTable(attr) {
  const sortAttr = document.getElementById('sort-attr');
  const sortDir = document.getElementById('sort-dir');
  if (sortAttr && sortAttr.value === attr) {
    if (sortDir) sortDir.value = sortDir.value === 'desc' ? 'asc' : 'desc';
  } else {
    if (sortAttr) sortAttr.value = attr;
    if (sortDir) sortDir.value = 'desc';
  }
  applyFilters();
}

function sortRanking(attr) {
  if (rankingSort === attr) {
    rankingDir = rankingDir === 'desc' ? 'asc' : 'desc';
  } else {
    rankingSort = attr;
    rankingDir = 'desc';
  }
  renderRankingHead();
  renderRanking();
}

function setView(view) {
  currentView = view;
  document.getElementById('view-cards').classList.toggle('active', view === 'cards');
  document.getElementById('view-table').classList.toggle('active', view === 'table');
  document.getElementById('weapons-grid').style.display = view === 'cards' ? 'grid' : 'none';
  document.getElementById('weapons-table-wrap').style.display = view === 'table' ? 'block' : 'none';
}

function setCatalog(key) {
  currentCatalog = key;
  currentSort = catalogs[key].defaultSort;
  currentDir = catalogs[key].defaultDir;
  rankingSort = catalogs[key].defaultRankingSort;
  rankingDir = catalogs[key].defaultRankingDir;

  const catalog = getActiveCatalog();
  document.getElementById('catalog-eye').textContent = catalog.eye;
  document.getElementById('catalog-title').textContent = catalog.title;
  document.getElementById('catalog-desc').textContent = catalog.desc;
  document.getElementById('catalog-tip').innerHTML = catalog.tip;
  document.getElementById('catalog-extra').innerHTML = catalog.renderExtra();
  document.getElementById('ranking-title').textContent = catalog.rankingTitle;
  document.getElementById('ranking-desc').textContent = catalog.rankingDesc;
  document.querySelectorAll('.catalog-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.catalog === key);
  });

  renderControls();
  renderTableHead();
  renderRankingHead();
  applyFilters();
  renderRanking();
  closeModal();
}

function openModal(id) {
  const foundItem = getAllCatalogItems().find(({ item }) => item.id === id);
  const item = foundItem ? foundItem.item : null;
  if (!item) return;

  const catalog = catalogs[foundItem.catalogKey];
  const modal = catalog.getModalData(item);

  document.getElementById('modal-img').innerHTML = `<img src="${item.image}" alt="${item.name}" onerror="this.src='weapons/placeholder.png'">`;
  document.getElementById('modal-name').textContent = item.name;
  document.getElementById('modal-class').textContent = modal.subtitle;
  document.getElementById('modal-desc').textContent = modal.desc;
  document.getElementById('modal-stats').innerHTML = modal.stats.map(stat =>
    `<div class="modal-stat"><div class="modal-stat-val ${stat.cls}">${stat.val}</div><div class="modal-stat-lbl">${stat.label}</div></div>`
  ).join('');
  document.getElementById('modal-bars').innerHTML = modal.bars.map(bar =>
    `<div class="modal-bar-row"><span class="modal-bar-label">${bar.label}</span><div class="modal-bar-track"><div class="modal-bar-fill ${bar.cls}" style="width:${clamp((bar.val / bar.max) * 100, 0, 100)}%"></div></div><span class="modal-bar-val">${bar.display}</span></div>`
  ).join('');

  const bonusWrap = document.getElementById('modal-bonuses-wrap');
  if (modal.notes && modal.notes.length) {
    bonusWrap.innerHTML = `<div class="modal-bonuses"><div class="modal-bonuses-title">${modal.notesTitle}</div>${modal.notes.map(note => `<div class="modal-bonus-item">${note}</div>`).join('')}</div>`;
  } else {
    bonusWrap.innerHTML = '';
  }

  const mapSources = item.mapSources || [];
  document.getElementById('modal-sources-wrap').innerHTML = mapSources.length
    ? `<div class="modal-sources">
        <div class="modal-sources-title">Mapa & Localizações</div>
        <div class="modal-sources-grid">
          ${mapSources.map(source => `
            <a class="modal-source-card" href="${getMapSourceHref(item, source)}">
              <div class="modal-source-zone">${source.zone || 'Kenshi'}</div>
              <div class="modal-source-local">${source.local || 'Localização'}</div>
            </a>
          `).join('')}
        </div>
      </div>`
    : '';
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  if (event && event.target !== document.getElementById('modal')) return;
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });

window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const catalogParam = params.get('catalog');
  const itemParam = params.get('item') || params.get('search');
  const initialCatalog = catalogs[catalogParam] ? catalogParam : 'headgear';

  setCatalog(initialCatalog);
  setView(currentView);

  const linkedItem = findCatalogItem(itemParam);
  if (linkedItem) {
    if (linkedItem.catalogKey !== currentCatalog) setCatalog(linkedItem.catalogKey);
    openModal(linkedItem.item.id);
  }
});
