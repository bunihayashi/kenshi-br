/**
 * Lógica da Página de Itens & Armas
 * Refatorada para usar window.WEAPONS_DATA (itens-data.js)
 */

function avgDamage(w) {
  return (w.damageMin + w.damageMax) / 2;
}

function avgReload(w) {
  return (w.reloadMin + w.reloadMax) / 2;
}

function avgDeviation(w) {
  return (w.deviationMin + w.deviationMax) / 2;
}

function calcDps(w) {
  return avgDamage(w) / avgReload(w);
}

function calcPrecision(w) {
  const maxDeviation = 12;
  return clamp(((maxDeviation - avgDeviation(w)) / (maxDeviation - 1.6)) * 100, 0, 100);
}

function calcSabreOverall(w) {
  const cutScore = (w.cut / 1.2) * 30;
  const defScore = (w.defense / 8) * 25;
  const atkScore = ((w.attack + 4) / 4) * 15;
  const reachScore = ((w.reach - 18) / 4) * 15;
  const bluntScore = (w.blunt / 0.25) * 10;
  const bonusScore = w.bonuses.length ? 5 : 0;
  return cutScore + defScore + atkScore + reachScore + bluntScore + bonusScore;
}

function calcPolearmOverall(w) {
  const cutScore = (w.cut / 0.85) * 30;
  const bluntScore = (w.blunt / 0.8) * 20;
  const reachScore = (w.reach / 28) * 20;
  const atkScore = (w.attack / 8) * 15;
  const armourPenScore = (w.armourPen / 30) * 10;
  const bonusScore = w.bonuses.length ? 5 : 0;
  return cutScore + bluntScore + reachScore + atkScore + armourPenScore + bonusScore;
}

function calcKatanaOverall(w) {
  const cutScore = (w.cut / 1.2) * 35;
  const atkScore = ((w.attack + 6) / 12) * 25;
  const penScore = ((w.armourPen + 30) / 15) * 10;
  const reachScore = ((w.reach - 14) / 11) * 15;
  const bloodScore = (w.blood / 1.3) * 10;
  const bonusScore = w.bonuses.length ? 5 : 0;
  return cutScore + atkScore + penScore + reachScore + bloodScore + bonusScore;
}

function calcHeavyOverall(w) {
  const cutScore = (w.cut / 1.2) * 20;
  const bluntScore = (w.blunt / 1.8) * 40;
  const reachScore = (w.reach / 32) * 25;
  const indoorsScore = ((w.indoors + 6) / 2) * 10;
  const bonusScore = w.bonuses.length ? 5 : 0;
  return cutScore + bluntScore + reachScore + indoorsScore + bonusScore;
}

function calcHackerOverall(w) {
  const cutScore = (w.cut / 0.8) * 30;
  const bluntScore = (w.blunt / 0.8) * 30;
  const penScore = (w.armourPen / 30) * 15;
  const reachScore = (w.reach / 25) * 15;
  const defScore = ((w.defense + 2) / 4) * 5;
  const bonusScore = w.bonuses.length ? 5 : 0;
  return cutScore + bluntScore + penScore + reachScore + defScore + bonusScore;
}

function calcBluntOverall(w) {
  const bluntScore = (w.blunt / 1.3) * 50;
  const defScore = ((w.defense + 2) / 10) * 20;
  const penScore = (w.armourPen / 30) * 15;
  const reachScore = (w.reach / 21) * 10;
  const atkScore = ((w.attack + 2) / 2) * 5;
  return bluntScore + defScore + penScore + reachScore + atkScore;
}

function normalize(value, min, max) {
  if (max === min) return 0;
  return clamp(((value - min) / (max - min)) * 100, 0, 100);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatSigned(value) {
  return value > 0 ? `+${value}` : `${value}`;
}

function formatRange(min, max, suffix = '', decimals = 0) {
  const formatter = decimals > 0
    ? (entry) => Number(entry).toFixed(decimals)
    : (entry) => `${Math.round(entry)}`;
  return `${formatter(min)}-${formatter(max)}${suffix}`;
}

// Limites para normalização na seção de Bestas
const RANGED_LIMITS = {
  maxAvgDamage: Math.max(...window.WEAPONS_DATA.ranged.map(avgDamage)),
  maxDps: Math.max(...window.WEAPONS_DATA.ranged.map(calcDps)),
  maxRange: Math.max(...window.WEAPONS_DATA.ranged.map(w => w.rangeMax)),
  maxVelocity: Math.max(...window.WEAPONS_DATA.ranged.map(w => w.velocityMax))
};

function calcRangedOverall(w) {
  return normalize(avgDamage(w), 21.5, RANGED_LIMITS.maxAvgDamage) * 35 +
    normalize(calcDps(w), 5, RANGED_LIMITS.maxDps) * 25 +
    normalize(calcPrecision(w), 0, 100) * 20 +
    normalize(w.rangeMax, 40, RANGED_LIMITS.maxRange) * 15 +
    normalize(w.velocityMax, 102, RANGED_LIMITS.maxVelocity) * 5;
}

const catalogs = {
  katanas: {
    eye: '// catálogo de armas',
    title: 'Katanas',
    desc: 'Armas de lâmina leve focadas em dano de corte rápido e multiplicadores de sangramento altos. Excelentes contra alvos sem armadura.',
    tip: '<strong>Dica:</strong> Katanas são armas puramente ofensivas. Elas oferecem bônus de Ataque massivos, mas cuidado com as penalidades de Defesa e contra Robôs.',
    rankingTitle: 'Ranking das Katanas',
    rankingDesc: 'Compare velocidade, alcance e poder de corte para dominar o campo de batalha.',
    items: window.WEAPONS_DATA.katanas,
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
            <option value="cut">Corte</option>
            <option value="blood">Sangramento</option>
            <option value="attack">Ataque</option>
            <option value="defense">Defesa</option>
            <option value="overall">Avaliação geral</option>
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
          <label for="f-slot">Slot de Uso</label>
          <select id="f-slot" onchange="applyFilters()">
            <option value="all">Documento (Todos)</option>
            <option value="main">Apenas Principal</option>
            <option value="secondary">Pode ser Secundária</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(w) {
      const slot = getValue('f-slot');
      if (slot === 'main') return w.id === 'nodachi' || w.id === 'topper';
      if (slot === 'secondary') return w.id !== 'nodachi' && w.id !== 'topper';
      return true;
    },
    getSortValue(w, attr) {
      if (attr === 'overall') return calcKatanaOverall(w);
      return w[attr];
    },
    renderCard(w, index) {
      const rank = getRankBadge(index + 1);
      const atkClass = w.attack > 0 ? 'positive' : w.attack < 0 ? 'negative' : 'neutral';
      const defClass = w.defense > 0 ? 'positive' : w.defense < 0 ? 'negative' : 'neutral';
      return `<div class="weapon-card" onclick="openModal('${w.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${w.image}" alt="${w.name}" loading="lazy"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${w.name}</div>
            <div class="weapon-card-class">${w.class} - ${w.role}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val ${atkClass}">${formatSigned(w.attack)}</div><div class="wc-stat-lbl">Ataque</div></div>
          <div class="wc-stat"><div class="wc-stat-val ${defClass}">${formatSigned(w.defense)}</div><div class="wc-stat-lbl">Defesa</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${w.reach}</div><div class="wc-stat-lbl">Alcance</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Corte</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${(w.cut / 1.2) * 100}%"></div></div><span class="wc-bar-val">${w.cut.toFixed(1)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Blood</span><div class="wc-bar-track"><div class="wc-bar-fill blood" style="width:${(w.blood / 1.3) * 100}%"></div></div><span class="wc-bar-val">${w.blood.toFixed(1)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Reach</span><div class="wc-bar-track"><div class="wc-bar-fill range" style="width:${(w.reach / 25) * 100}%"></div></div><span class="wc-bar-val">${w.reach}</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Dano Robôs: -40%</span>
          <span class="weapon-card-bonus">${w.bonuses.length ? w.bonuses[0] : 'Sem bônus especial'}</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Arma')}
        ${renderTableSortHead('cut', 'Corte')}
        ${renderTableSortHead('blood', 'Sangue')}
        ${renderTableSortHead('armourPen', 'Penetração')}
        ${renderTableSortHead('attack', 'Ataque')}
        ${renderTableSortHead('defense', 'Defesa')}
        ${renderTableSortHead('reach', 'Alcance')}`;
    },
    renderTableRow(w) {
      const atkClass = w.attack > 0 ? 'good' : w.attack < 0 ? 'bad' : '';
      const defClass = w.defense > 0 ? 'good' : w.defense < 0 ? 'bad' : '';
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td class="${w.cut >= 1.2 ? 'good' : ''}">${w.cut.toFixed(1)}x</td>
        <td>${w.blood.toFixed(1)}x</td>
        <td class="bad">${w.armourPen}%</td>
        <td class="${atkClass}">${formatSigned(w.attack)}</td>
        <td class="${defClass}">${formatSigned(w.defense)}</td>
        <td>${w.reach}</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Arma</th>
        ${renderRankingSortHead('cut', 'Corte')}
        ${renderRankingSortHead('blood', 'Sangue')}
        ${renderRankingSortHead('armourPen', 'Pen')}
        ${renderRankingSortHead('attack', 'Ataque')}
        ${renderRankingSortHead('defense', 'Defesa')}
        ${renderRankingSortHead('reach', 'Alcance')}`;
    },
    renderRankingRow(w, index) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td class="${bestClass(window.WEAPONS_DATA.katanas, w, 'cut')}">${w.cut.toFixed(1)}x</td>
        <td class="${bestClass(window.WEAPONS_DATA.katanas, w, 'blood')}">${w.blood.toFixed(1)}x</td>
        <td class="bad">${w.armourPen}%</td>
        <td class="${bestClass(window.WEAPONS_DATA.katanas, w, 'attack')}">${formatSigned(w.attack)}</td>
        <td class="${bestClass(window.WEAPONS_DATA.katanas, w, 'defense')}">${formatSigned(w.defense)}</td>
        <td class="${bestClass(window.WEAPONS_DATA.katanas, w, 'reach')}">${w.reach}</td>
      </tr>`;
    },
    getRankingValue(w, attr) { return w[attr]; },
    getModalData(w) {
      return {
        subtitle: `${w.class} - ${w.role}`,
        desc: w.desc,
        stats: [
          { label: 'Corte', val: `${w.cut.toFixed(1)}x`, cls: w.cut >= 1.2 ? 'positive' : '' },
          { label: 'Esmagar', val: `${w.blunt.toFixed(2)}x`, cls: '' },
          { label: 'Sangramento', val: `${w.blood.toFixed(1)}x`, cls: '' },
          { label: 'Pen. Armadura', val: `${w.armourPen}%`, cls: 'negative' },
          { label: 'Ataque', val: formatSigned(w.attack), cls: w.attack > 0 ? 'positive' : w.attack < 0 ? 'negative' : '' },
          { label: 'Defesa', val: formatSigned(w.defense), cls: w.defense > 0 ? 'positive' : w.defense < 0 ? 'negative' : '' },
          { label: 'Interiores', val: `${w.indoors >= 0 ? '+' : ''}${w.indoors}`, cls: w.indoors > 0 ? 'positive' : w.indoors < 0 ? 'negative' : '' },
          { label: 'Alcance', val: `${w.reach}`, cls: '' }
        ],
        bars: [
          { label: 'Poder de Corte', val: w.cut, max: 1.2, cls: 'cut', display: `${w.cut.toFixed(1)}x` },
          { label: 'Sangramento', val: w.blood, max: 1.3, cls: 'blood', display: `${w.blood.toFixed(1)}x` },
          { label: 'Bônus Ataque', val: Math.max(0, w.attack), max: 6, cls: 'attack', display: formatSigned(w.attack) },
          { label: 'Bônus Defesa', val: Math.max(0, w.defense), max: 8, cls: 'defense', display: formatSigned(w.defense) },
          { label: 'Velocidade/Dex', val: w.cut * 0.8 + w.blood * 0.2, max: 1.2, cls: 'speed', display: 'Alta' }
        ],
        notesTitle: 'Bônus Especiais',
        notes: w.bonuses
      };
    }
  },
  sabres: {
    eye: '// catálogo de armas',
    title: 'Sabres',
    desc: 'Armas de lâmina pesada focadas em dano de corte com bônus defensivo. Ideais para tanques e combatentes de linha de frente.',
    tip: '<strong>Dica:</strong> Sabres são armas defensivas. A maioria entrega bônus de Defesa em troca de penalidade de Ataque, então brilham em tanques e duelistas de linha de frente.',
    rankingTitle: 'Ranking dos Sabres',
    rankingDesc: 'Veja qual sabre lidera em cada categoria. Clique nos cabeçalhos da tabela para reordenar.',
    items: window.WEAPONS_DATA.sabres,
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
            <option value="cut">Corte</option>
            <option value="blunt">Contundente</option>
            <option value="blood">Sangramento</option>
            <option value="armourPen">Penetração de armadura</option>
            <option value="attack">Ataque</option>
            <option value="defense">Defesa</option>
            <option value="reach">Alcance</option>
            <option value="overall">Avaliação geral</option>
          </select>
        </div>
        <div>
          <label for="sort-dir">Direção</label>
          <select id="sort-dir" onchange="applyFilters()">
            <option value="desc">Mais forte -> mais fraco</option>
            <option value="asc">Mais fraco -> mais forte</option>
          </select>
        </div>
        <div>
          <label for="min-defense">Defesa mínima</label>
          <select id="min-defense" onchange="applyFilters()">
            <option value="-99">Qualquer</option>
            <option value="0">0+</option>
            <option value="2">+2 ou mais</option>
            <option value="4">+4 ou mais</option>
            <option value="6">+6 ou mais</option>
            <option value="8">+8 ou mais</option>
          </select>
        </div>
        <div>
          <label for="max-attack-penalty">Penalidade de ataque max.</label>
          <select id="max-attack-penalty" onchange="applyFilters()">
            <option value="-99">Qualquer</option>
            <option value="0">Sem penalidade</option>
            <option value="-2">Até -2</option>
            <option value="-4">Até -4</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(w) {
      const minDef = getNumber('min-defense', -99);
      const maxAtkPen = getNumber('max-attack-penalty', -99);
      if (w.defense < minDef) return false;
      if (maxAtkPen !== -99 && w.attack < maxAtkPen) return false;
      return true;
    },
    getSortValue(w, attr) {
      if (attr === 'overall') return calcSabreOverall(w);
      return w[attr];
    },
    renderCard(w, index) {
      const rank = getRankBadge(index + 1);
      const atkClass = w.attack > 0 ? 'positive' : w.attack < 0 ? 'negative' : 'neutral';
      const defClass = w.defense > 0 ? 'positive' : w.defense < 0 ? 'negative' : 'neutral';
      return `<div class="weapon-card" onclick="openModal('${w.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${w.image}" alt="${w.name}" loading="lazy"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${w.name}</div>
            <div class="weapon-card-class">${w.class} - ${w.role}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val ${atkClass}">${formatSigned(w.attack)}</div><div class="wc-stat-lbl">Ataque</div></div>
          <div class="wc-stat"><div class="wc-stat-val ${defClass}">${formatSigned(w.defense)}</div><div class="wc-stat-lbl">Defesa</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${w.reach}</div><div class="wc-stat-lbl">Alcance</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Corte</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${(w.cut / 1.2) * 100}%"></div></div><span class="wc-bar-val">${w.cut.toFixed(1)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Esmag.</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${(w.blunt / 0.25) * 100}%"></div></div><span class="wc-bar-val">${w.blunt.toFixed(2)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Sangue</span><div class="wc-bar-track"><div class="wc-bar-fill blood" style="width:${(w.blood / 1.0) * 100}%"></div></div><span class="wc-bar-val">${w.blood.toFixed(1)}x</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Alcance: ${w.reach}</span>
          <span class="weapon-card-bonus">${w.bonuses.length ? w.bonuses[0] : 'Sem bônus especial'}</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Arma')}
        ${renderTableSortHead('cut', 'Corte')}
        ${renderTableSortHead('blunt', 'Esmagar')}
        ${renderTableSortHead('blood', 'Sangue')}
        ${renderTableSortHead('armourPen', 'Penetração')}
        ${renderTableSortHead('attack', 'Ataque')}
        ${renderTableSortHead('defense', 'Defesa')}
        ${renderTableSortHead('reach', 'Alcance')}`;
    },
    renderTableRow(w) {
      const atkClass = w.attack > 0 ? 'good' : w.attack < 0 ? 'bad' : '';
      const defClass = w.defense > 0 ? 'good' : w.defense < 0 ? 'bad' : '';
      const penClass = w.armourPen < 0 ? 'bad' : w.armourPen > 0 ? 'good' : '';
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td class="${w.cut >= 1.2 ? 'good' : ''}">${w.cut.toFixed(1)}x</td>
        <td>${w.blunt.toFixed(2)}x</td>
        <td>${w.blood.toFixed(1)}x</td>
        <td class="${penClass}">${w.armourPen}%</td>
        <td class="${atkClass}">${formatSigned(w.attack)}</td>
        <td class="${defClass}">${formatSigned(w.defense)}</td>
        <td>${w.reach}</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Arma</th>
        ${renderRankingSortHead('cut', 'Corte')}
        ${renderRankingSortHead('blunt', 'Esmagar')}
        ${renderRankingSortHead('blood', 'Sangue')}
        ${renderRankingSortHead('armourPen', 'Pen')}
        ${renderRankingSortHead('attack', 'Ataque')}
        ${renderRankingSortHead('defense', 'Defesa')}
        ${renderRankingSortHead('reach', 'Alcance')}`;
    },
    renderRankingRow(w, index) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td class="${bestClass(window.WEAPONS_DATA.sabres, w, 'cut')}">${w.cut.toFixed(1)}x</td>
        <td class="${bestClass(window.WEAPONS_DATA.sabres, w, 'blunt')}">${w.blunt.toFixed(2)}x</td>
        <td class="${bestClass(window.WEAPONS_DATA.sabres, w, 'blood')}">${w.blood.toFixed(1)}x</td>
        <td class="${w.armourPen < 0 ? 'bad' : bestClass(window.WEAPONS_DATA.sabres, w, 'armourPen')}">${w.armourPen}%</td>
        <td class="${bestClass(window.WEAPONS_DATA.sabres, w, 'attack')}">${formatSigned(w.attack)}</td>
        <td class="${bestClass(window.WEAPONS_DATA.sabres, w, 'defense')}">${formatSigned(w.defense)}</td>
        <td class="${bestClass(window.WEAPONS_DATA.sabres, w, 'reach')}">${w.reach}</td>
      </tr>`;
    },
    getRankingValue(w, attr) { return w[attr]; },
    getModalData(w) {
      return {
        subtitle: `${w.class} - ${w.role}`,
        desc: w.desc,
        stats: [
          { label: 'Corte', val: `${w.cut.toFixed(1)}x`, cls: w.cut >= 1.2 ? 'positive' : '' },
          { label: 'Esmagar', val: `${w.blunt.toFixed(2)}x`, cls: '' },
          { label: 'Sangramento', val: `${w.blood.toFixed(1)}x`, cls: '' },
          { label: 'Pen. Armadura', val: `${w.armourPen}%`, cls: w.armourPen < 0 ? 'negative' : w.armourPen > 0 ? 'positive' : '' },
          { label: 'Ataque', val: formatSigned(w.attack), cls: w.attack > 0 ? 'positive' : w.attack < 0 ? 'negative' : '' },
          { label: 'Defesa', val: formatSigned(w.defense), cls: w.defense > 0 ? 'positive' : w.defense < 0 ? 'negative' : '' },
          { label: 'Interiores', val: `${w.indoors}`, cls: '' },
          { label: 'Alcance', val: `${w.reach}`, cls: '' }
        ],
        bars: [
          { label: 'Mult. de Corte', val: w.cut, max: 1.2, cls: 'cut', display: `${w.cut.toFixed(1)}x` },
          { label: 'Mult. Esmagar', val: w.blunt, max: 0.25, cls: 'blunt', display: `${w.blunt.toFixed(2)}x` },
          { label: 'Sangramento', val: w.blood, max: 1.0, cls: 'blood', display: `${w.blood.toFixed(1)}x` },
          { label: 'Alcance', val: w.reach, max: 22, cls: 'reach', display: `${w.reach}` },
          { label: 'Bônus Defesa', val: Math.max(0, w.defense), max: 8, cls: 'defense', display: formatSigned(w.defense) }
        ],
        notesTitle: 'Bônus Especiais',
        notes: w.bonuses
      };
    }
  },
  polearms: {
    eye: '// catálogo de armas',
    title: 'Armas de Haste',
    desc: 'Armas que se destacam pela velocidade e alcance. A maioria possui bônus contra animais e excelente penetração de armadura.',
    tip: '<strong>Dica:</strong> Armas de haste (Polearms) são fantásticas para manter inimigos à distância. Elas brilham no controle de hordas e contra a fauna selvagem de Kenshi.',
    rankingTitle: 'Ranking das Hastes',
    rankingDesc: 'Compare alcance, penetração e dano para escolher a melhor arma de haste para seu squad.',
    items: window.WEAPONS_DATA.polearms,
    defaultSort: 'overall',
    defaultDir: 'desc',
    defaultRankingSort: 'reach',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="cut">Corte</option>
            <option value="blunt">Esmagar</option>
            <option value="armourPen">Penetração</option>
            <option value="attack">Ataque</option>
            <option value="reach">Alcance</option>
            <option value="overall">Avaliação geral</option>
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
          <label for="min-reach">Alcance mínimo</label>
          <select id="min-reach" onchange="applyFilters()">
            <option value="0">Qualquer</option>
            <option value="23">23+</option>
            <option value="26">26+</option>
            <option value="28">28 (Máximo)</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(w) {
      const minReach = getNumber('min-reach', 0);
      return w.reach >= minReach;
    },
    getSortValue(w, attr) {
      if (attr === 'overall') return calcPolearmOverall(w);
      return w[attr];
    },
    renderCard(w, index) {
      const rank = getRankBadge(index + 1);
      return `<div class="weapon-card" onclick="openModal('${w.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${itemImage(w.id, w.image)}" alt="${w.name}" loading="lazy"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${w.name}</div>
            <div class="weapon-card-class">${w.class}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val positive">+${w.armourPen}%</div><div class="wc-stat-lbl">Penetração</div></div>
          <div class="wc-stat"><div class="wc-stat-val positive">${formatSigned(w.attack)}</div><div class="wc-stat-lbl">Ataque</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${w.reach}</div><div class="wc-stat-lbl">Alcance</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Corte</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${(w.cut / 0.85) * 100}%"></div></div><span class="wc-bar-val">${w.cut.toFixed(2)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Esmag.</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${(w.blunt / 0.8) * 100}%"></div></div><span class="wc-bar-val">${w.blunt.toFixed(2)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Alcance</span><div class="wc-bar-track"><div class="wc-bar-fill range" style="width:${(w.reach / 28) * 100}%"></div></div><span class="wc-bar-val">${w.reach}</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">${w.role}</span>
          <span class="weapon-card-bonus">${w.bonuses.length ? w.bonuses[0] : ''}</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Arma')}
        ${renderTableSortHead('cut', 'Corte')}
        ${renderTableSortHead('blunt', 'Esmagar')}
        ${renderTableSortHead('armourPen', 'Penetração')}
        ${renderTableSortHead('attack', 'Ataque')}
        ${renderTableSortHead('doors', 'Interiores')}
        ${renderTableSortHead('reach', 'Alcance')}`;
    },
    renderTableRow(w) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td class="hl"><img src="${itemImage(w.id, w.image)}" class="weapon-thumb" alt="">${w.name}</td>
        <td>${w.cut.toFixed(2)}x</td>
        <td>${w.blunt.toFixed(2)}x</td>
        <td class="good">+${w.armourPen}%</td>
        <td class="good">${formatSigned(w.attack)}</td>
        <td class="bad">${w.indoors}</td>
        <td class="${w.reach >= 28 ? 'good' : ''}">${w.reach}</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Arma</th>
        ${renderRankingSortHead('cut', 'Corte')}
        ${renderRankingSortHead('blunt', 'Esmagar')}
        ${renderRankingSortHead('armourPen', 'Penetração')}
        ${renderRankingSortHead('attack', 'Ataque')}
        ${renderRankingSortHead('reach', 'Alcance')}`;
    },
    renderRankingRow(w, index) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${itemImage(w.id, w.image)}" class="weapon-thumb" alt="">${w.name}</td>
        <td class="${bestClass(window.WEAPONS_DATA.polearms, w, 'cut')}">${w.cut.toFixed(2)}x</td>
        <td class="${bestClass(window.WEAPONS_DATA.polearms, w, 'blunt')}">${w.blunt.toFixed(2)}x</td>
        <td class="${bestClass(window.WEAPONS_DATA.polearms, w, 'armourPen')}">${w.armourPen}%</td>
        <td class="${bestClass(window.WEAPONS_DATA.polearms, w, 'attack')}">${formatSigned(w.attack)}</td>
        <td class="${bestClass(window.WEAPONS_DATA.polearms, w, 'reach')}">${w.reach}</td>
      </tr>`;
    },
    getRankingValue(w, attr) { return w[attr]; },
    getModalData(w) {
      return {
        subtitle: `${w.class} - ${w.role}`,
        desc: w.desc,
        stats: [
          { label: 'Corte', val: `${w.cut.toFixed(2)}x`, cls: '' },
          { label: 'Esmagar', val: `${w.blunt.toFixed(2)}x`, cls: '' },
          { label: 'Penetração', val: `+${w.armourPen}%`, cls: 'positive' },
          { label: 'Ataque', val: formatSigned(w.attack), cls: 'positive' },
          { label: 'Interiores', val: `${w.indoors}`, cls: 'negative' },
          { label: 'Alcance', val: `${w.reach}`, cls: '' }
        ],
        bars: [
          { label: 'Dano de Corte', val: w.cut, max: 0.85, cls: 'cut', display: `${w.cut.toFixed(2)}x` },
          { label: 'Dano Esmagar', val: w.blunt, max: 0.8, cls: 'blunt', display: `${w.blunt.toFixed(2)}x` },
          { label: 'Alcance', val: w.reach, max: 28, cls: 'reach', display: `${w.reach}` },
          { label: 'Penetração', val: w.armourPen, max: 30, cls: 'speed', display: `+${w.armourPen}%` }
        ],
        notesTitle: 'Bônus e Efeitos',
        notes: w.bonuses
      };
    }
  },
  ranged: {
    eye: '// armas à distância',
    title: 'Bestas',
    desc: 'Bestas portáteis de Kenshi. Causam dano alto, sangramento pesado e escalam com Posicionamento, Destreza e Percepção.',
    tip: '<strong>Dica:</strong> Armas à distância brilham quando a linha de tiro está limpa. Friendly fire é um perigo constante, então treine a habilidade Crossbows para reduzir acidentes.',
    rankingTitle: 'Ranking das Bestas',
    rankingDesc: 'Compare dano, DPS, precisão e alcance para escolher o arco certo para cada atirador.',
    items: window.WEAPONS_DATA.ranged,
    defaultSort: 'overall',
    defaultDir: 'desc',
    defaultRankingSort: 'damageAvg',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="damageAvg">Dano médio</option>
            <option value="dps">DPS teórico</option>
            <option value="precision">Precisão</option>
            <option value="rangeMax">Alcance máx.</option>
            <option value="velocityMax">Velocidade</option>
            <option value="overall">Avaliação geral</option>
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
          <label for="ammo-filter">Munição</label>
          <select id="ammo-filter" onchange="applyFilters()">
            <option value="all">Todas</option>
            <option value="toothpicks">Palitos</option>
            <option value="regulars">Comuns</option>
            <option value="heavies">Pesados</option>
            <option value="longs">Longos</option>
          </select>
        </div>`;
    },
    renderExtra() {
      return `
        <div class="extra-block">
          <div class="extra-kicker">// munição</div>
          <div class="extra-title">Tipos de Virotes</div>
          <p class="extra-desc">Cada besta usa um grupo próprio de munição. Isso afeta autonomia e custo por pack.</p>
          <div class="ammo-grid">
            ${window.WEAPONS_DATA.ammo.map(ammo => `
              <div class="ammo-card">
                <div class="ammo-card-top">
                  <div class="ammo-thumb"><img src="${ammo.image}" alt="${ammo.name}" loading="lazy"></div>
                  <div>
                    <div class="ammo-name">${ammo.name}</div>
                    <div class="ammo-used">Usado por: ${ammo.usedWith.join(', ')}</div>
                  </div>
                </div>
                <div class="ammo-meta">
                  <div class="ammo-stat"><div class="ammo-stat-val">${ammo.shots}</div><div class="ammo-stat-lbl">Tiros</div></div>
                  <div class="ammo-stat"><div class="ammo-stat-val">${ammo.cost}</div><div class="ammo-stat-lbl">Preço</div></div>
                  <div class="ammo-stat"><div class="ammo-stat-val">${(ammo.cost / ammo.shots).toFixed(1)}</div><div class="ammo-stat-lbl">Custo p/ Tiro</div></div>
                </div>
              </div>`).join('')}
          </div>
        </div>`;
    },
    filterFn(w) {
      const ammo = getValue('ammo-filter', 'all');
      if (ammo !== 'all' && w.ammoKey !== ammo) return false;
      return true;
    },
    getSortValue(w, attr) {
      switch (attr) {
        case 'overall': return calcRangedOverall(w);
        case 'damageAvg': return avgDamage(w);
        case 'dps': return calcDps(w);
        case 'precision': return calcPrecision(w);
        default: return w[attr];
      }
    },
    renderCard(w, index) {
      const rank = getRankBadge(index + 1);
      return `<div class="weapon-card" onclick="openModal('${w.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${w.image}" alt="${w.name}" loading="lazy"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${w.name}</div>
            <div class="weapon-card-class">${w.class}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val">${formatRange(w.damageMin, w.damageMax)}</div><div class="wc-stat-lbl">Dano</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${w.rangeMax}m</div><div class="wc-stat-lbl">Alcance</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${formatRange(w.reloadMin, w.reloadMax, 's', 1)}</div><div class="wc-stat-lbl">Recarga</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">FPS</span><div class="wc-bar-track"><div class="wc-bar-fill speed" style="width:${(calcDps(w) / RANGED_LIMITS.maxDps) * 100}%"></div></div><span class="wc-bar-val">${calcDps(w).toFixed(1)}</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Precisão</span><div class="wc-bar-track"><div class="wc-bar-fill precision" style="width:${calcPrecision(w)}%"></div></div><span class="wc-bar-val">${Math.round(calcPrecision(w))}%</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Alcance</span><div class="wc-bar-track"><div class="wc-bar-fill range" style="width:${(w.rangeMax / RANGED_LIMITS.maxRange) * 100}%"></div></div><span class="wc-bar-val">${w.rangeMax}m</span></div>
        </div>
        <div class="weapon-card-footer"><span class="weapon-card-reach">Munição: ${w.ammoLabel}</span><span class="weapon-card-bonus">${w.role}</span></div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Arma')}
        ${renderTableSortHead('damageAvg', 'Dano Médio')}
        ${renderTableSortHead('precision', 'Precisão')}
        ${renderTableSortHead('rangeMax', 'Alcance')}
        ${renderTableSortHead('velocityMax', 'Velocidade')}
        <th>Munição</th>`;
    },
    renderTableRow(w) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td class="good">${avgDamage(w).toFixed(1)}</td>
        <td>${Math.round(calcPrecision(w))}%</td>
        <td>${w.rangeMax}m</td>
        <td>${w.velocityMax}m/s</td>
        <td>${w.ammoLabel}</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Arma</th>
        ${renderRankingSortHead('damageAvg', 'Dano')}
        ${renderRankingSortHead('dps', 'DPS')}
        ${renderRankingSortHead('precision', 'Precisão')}
        ${renderRankingSortHead('rangeMax', 'Alcance')}
        ${renderRankingSortHead('velocityMax', 'Velocidade')}`;
    },
    renderRankingRow(w, index) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td class="${bestClass(window.WEAPONS_DATA.ranged, w, 'damageAvg', avgDamage)}">${avgDamage(w).toFixed(1)}</td>
        <td class="${bestClass(window.WEAPONS_DATA.ranged, w, 'dps', calcDps)}">${calcDps(w).toFixed(1)}</td>
        <td class="${bestClass(window.WEAPONS_DATA.ranged, w, 'precision', calcPrecision)}">${Math.round(calcPrecision(w))}%</td>
        <td class="${bestClass(window.WEAPONS_DATA.ranged, w, 'rangeMax')}">${w.rangeMax}m</td>
        <td class="${bestClass(window.WEAPONS_DATA.ranged, w, 'velocityMax')}">${w.velocityMax}m/s</td>
      </tr>`;
    },
    getRankingValue(w, attr) {
      switch (attr) {
        case 'damageAvg': return avgDamage(w);
        case 'dps': return calcDps(w);
        case 'precision': return calcPrecision(w);
        default: return w[attr];
      }
    },
    getModalData(w) {
      return {
        subtitle: `${w.class} - ${w.role}`,
        desc: w.desc,
        stats: [
          { label: 'Dano', val: formatRange(w.damageMin, w.damageMax), cls: w.damageMax >= 100 ? 'positive' : '' },
          { label: 'Precisão', val: `${Math.round(calcPrecision(w))}%`, cls: 'positive' },
          { label: 'Recarga', val: formatRange(w.reloadMin, w.reloadMax, 's', 1), cls: '' },
          { label: 'Alcance', val: `${w.rangeMax}m`, cls: '' },
          { label: 'Munição', val: w.ammoLabel, cls: '' },
          { label: 'Blood Loss', val: `2.0x`, cls: 'positive' }
        ],
        bars: [
          { label: 'Dano Médio', val: avgDamage(w), max: RANGED_LIMITS.maxAvgDamage, cls: 'cut', display: avgDamage(w).toFixed(1) },
          { label: 'Precisão', val: calcPrecision(w), max: 100, cls: 'precision', display: `${Math.round(calcPrecision(w))}%` },
          { label: 'DPS Teórico', val: calcDps(w), max: RANGED_LIMITS.maxDps, cls: 'speed', display: calcDps(w).toFixed(1) },
          { label: 'Alcance Máx.', val: w.rangeMax, max: RANGED_LIMITS.maxRange, cls: 'reach', display: `${w.rangeMax}m` }
        ],
        notesTitle: 'Notas Táticas',
        notes: w.notes
      };
    }
  },
  heavy: {
    eye: '// catálogo de armas',
    title: 'Armas Pesadas',
    desc: 'As armas mais brutais de Kenshi. Exigem força extrema para serem manuseadas, mas compensam com o maior dano de impacto e alcance do jogo.',
    tip: '<strong>Dica:</strong> Armas pesadas exigem muita Força (o dobro do peso da arma para manuseio ideal). Sem força suficiente, seus ataques serão extremamente lentos e ineficientes.',
    rankingTitle: 'Ranking das Pesadas',
    rankingDesc: 'Compare o poder de esmagamento, alcance e multiplicadores de dano das armas mais pesadas do jogo.',
    items: window.WEAPONS_DATA.heavy,
    defaultSort: 'overall',
    defaultDir: 'desc',
    defaultRankingSort: 'blunt',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="cut">Corte</option>
            <option value="blunt">Esmagar</option>
            <option value="reach">Alcance</option>
            <option value="indoors">Interiores</option>
            <option value="overall">Avaliação geral</option>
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
          <label for="f-unique">Raridade</label>
          <select id="f-unique" onchange="applyFilters()">
            <option value="all">Todas</option>
            <option value="standard">Padrão</option>
            <option value="unique">Apenas Únicas</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(w) {
      const unique = getValue('f-unique');
      if (unique === 'unique') return w.bonuses.includes('Item Único');
      if (unique === 'standard') return !w.bonuses.includes('Item Único');
      return true;
    },
    getSortValue(w, attr) {
      if (attr === 'overall') return calcHeavyOverall(w);
      return w[attr];
    },
    renderCard(w, index) {
      const rank = getRankBadge(index + 1);
      const indClass = w.indoors >= 0 ? 'positive' : 'negative';
      return `<div class="weapon-card" onclick="openModal('${w.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${w.image}" alt="${w.name}" loading="lazy"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${w.name}</div>
            <div class="weapon-card-class">${w.class}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val">${w.cut.toFixed(1)}x</div><div class="wc-stat-lbl">Corte</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${w.blunt.toFixed(1)}x</div><div class="wc-stat-lbl">Esmagar</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${w.reach}</div><div class="wc-stat-lbl">Alcance</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Corte</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${(w.cut / 1.2) * 100}%"></div></div><span class="wc-bar-val">${w.cut.toFixed(1)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Esmag.</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${(w.blunt / 1.8) * 100}%"></div></div><span class="wc-bar-val">${w.blunt.toFixed(1)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Alcance</span><div class="wc-bar-track"><div class="wc-bar-fill range" style="width:${(w.reach / 32) * 100}%"></div></div><span class="wc-bar-val">${w.reach}</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Pena. Interiores: ${w.indoors}</span>
          <span class="weapon-card-bonus">${w.bonuses.length ? w.bonuses[0] : 'Sem bônus especial'}</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Arma')}
        ${renderTableSortHead('cut', 'Corte')}
        ${renderTableSortHead('blunt', 'Esmagar')}
        ${renderTableSortHead('reach', 'Alcance')}
        ${renderTableSortHead('indoors', 'Interiores')}
        ${renderTableSortHead('overall', 'Geral')}`;
    },
    renderTableRow(w) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td>${w.cut.toFixed(1)}x</td>
        <td class="good">${w.blunt.toFixed(1)}x</td>
        <td>${w.reach}</td>
        <td class="bad">${w.indoors}</td>
        <td class="hl">${calcHeavyOverall(w).toFixed(0)}</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Arma</th>
        ${renderRankingSortHead('cut', 'Corte')}
        ${renderRankingSortHead('blunt', 'Esmagar')}
        ${renderRankingSortHead('reach', 'Alcance')}
        ${renderRankingSortHead('indoors', 'Interiores')}`;
    },
    renderRankingRow(w, index) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td class="${bestClass(window.WEAPONS_DATA.heavy, w, 'cut')}">${w.cut.toFixed(2)}x</td>
        <td class="${bestClass(window.WEAPONS_DATA.heavy, w, 'blunt')}">${w.blunt.toFixed(2)}x</td>
        <td class="${bestClass(window.WEAPONS_DATA.heavy, w, 'reach')}">${w.reach}</td>
        <td class="${w.indoors < -4 ? 'bad' : ''}">${w.indoors}</td>
      </tr>`;
    },
    getRankingValue(w, attr) { return w[attr]; },
    getModalData(w) {
      return {
        subtitle: `${w.class} - ${w.role}`,
        desc: w.desc,
        stats: [
          { label: 'Corte', val: `${w.cut.toFixed(1)}x`, cls: '' },
          { label: 'Esmagar', val: `${w.blunt.toFixed(1)}x`, cls: 'positive' },
          { label: 'Alcance', val: `${w.reach}`, cls: '' },
          { label: 'Interiores', val: `${w.indoors}`, cls: 'negative' },
          { label: 'Peso Médio', val: '20-72kg', cls: '' },
          { label: 'Força Req.', val: '40-96', cls: 'negative' }
        ],
        bars: [
          { label: 'Dano de Corte', val: w.cut, max: 1.2, cls: 'cut', display: `${w.cut.toFixed(1)}x` },
          { label: 'Dano Esmagar', val: w.blunt, max: 1.8, cls: 'blunt', display: `${w.blunt.toFixed(1)}x` },
          { label: 'Alcance', val: w.reach, max: 32, cls: 'reach', display: `${w.reach}` },
          { label: 'Manuseio', val: 10 + w.indoors, max: 10, cls: 'speed', display: w.indoors >= -4 ? 'Médio' : 'Lento' }
        ],
        notesTitle: 'Bônus e Efeitos',
        notes: w.bonuses
      };
    }
  },
  hackers: {
    eye: '// catálogo de armas',
    title: 'Hackers (Cutelos)',
    desc: 'Armas pesadas com lâminas de machado que equilibram dano de corte e impacto. Especialistas em destruir robôs e penetrar armaduras pesadas.',
    tip: '<strong>Dica:</strong> Hackers são as melhores armas contra Esqueletos e robôs em geral. Elas possuem a maior penetração de armadura base, mas são menos eficazes contra animais.',
    rankingTitle: 'Ranking dos Hackers',
    rankingDesc: 'Compare o poder de penetração, bônus robóticos e alcance nestas ferramentas brutas de destruição.',
    items: window.WEAPONS_DATA.hackers,
    defaultSort: 'overall',
    defaultDir: 'desc',
    defaultRankingSort: 'armourPen',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="cut">Corte</option>
            <option value="blunt">Esmagar</option>
            <option value="armourPen">Penetração</option>
            <option value="reach">Alcance</option>
            <option value="overall">Avaliação geral</option>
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
          <label for="f-robot">Filtro Especial</label>
          <select id="f-robot" onchange="applyFilters()">
            <option value="all">Todos</option>
            <option value="high-pen">Alta Penetração (30%+)</option>
            <option value="anti-robo">Anti-Robô Pesado (+25%+)</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(w) {
      const robot = getValue('f-robot');
      if (robot === 'high-pen') return w.armourPen >= 30;
      if (robot === 'anti-robo') {
        const robBonus = w.bonuses.find(b => b.includes('Dano vs Robôs'));
        if (!robBonus) return false;
        const val = parseInt(robBonus.match(/\d+/)[0]);
        return val >= 25;
      }
      return true;
    },
    getSortValue(w, attr) {
      if (attr === 'overall') return calcHackerOverall(w);
      return w[attr];
    },
    renderCard(w, index) {
      const rank = getRankBadge(index + 1);
      const penClass = w.armourPen >= 30 ? 'positive' : '';
      return `<div class="weapon-card" onclick="openModal('${w.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${w.image}" alt="${w.name}" loading="lazy"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${w.name}</div>
            <div class="weapon-card-class">${w.class}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val">${w.cut.toFixed(1)}x</div><div class="wc-stat-lbl">Corte</div></div>
          <div class="wc-stat"><div class="wc-stat-val">${w.blunt.toFixed(1)}x</div><div class="wc-stat-lbl">Esmagar</div></div>
          <div class="wc-stat"><div class="wc-stat-val ${penClass}">+${w.armourPen}%</div><div class="wc-stat-lbl">Penetração</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Corte</span><div class="wc-bar-track"><div class="wc-bar-fill cut" style="width:${(w.cut / 0.8) * 100}%"></div></div><span class="wc-bar-val">${w.cut.toFixed(1)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Esmag.</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${(w.blunt / 0.8) * 100}%"></div></div><span class="wc-bar-val">${w.blunt.toFixed(1)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Alcance</span><div class="wc-bar-track"><div class="wc-bar-fill range" style="width:${(w.reach / 25) * 100}%"></div></div><span class="wc-bar-val">${w.reach}</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Defesa: ${formatSigned(w.defense)}</span>
          <span class="weapon-card-bonus">${w.bonuses.find(b => b.includes('Robôs')) || 'Anti-armadura'}</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Arma')}
        ${renderTableSortHead('cut', 'Corte')}
        ${renderTableSortHead('blunt', 'Esmagar')}
        ${renderTableSortHead('armourPen', 'Penetração')}
        ${renderTableSortHead('reach', 'Alcance')}
        ${renderTableSortHead('overall', 'Geral')}`;
    },
    renderTableRow(w) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td>${w.cut.toFixed(1)}x</td>
        <td>${w.blunt.toFixed(1)}x</td>
        <td class="good">+${w.armourPen}%</td>
        <td>${w.reach}</td>
        <td class="hl">${calcHackerOverall(w).toFixed(0)}</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Arma</th>
        ${renderRankingSortHead('cut', 'Corte')}
        ${renderRankingSortHead('blunt', 'Esmagar')}
        ${renderRankingSortHead('armourPen', 'Penetração')}
        ${renderRankingSortHead('reach', 'Alcance')}`;
    },
    renderRankingRow(w, index) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td class="${bestClass(window.WEAPONS_DATA.hackers, w, 'cut')}">${w.cut.toFixed(2)}x</td>
        <td class="${bestClass(window.WEAPONS_DATA.hackers, w, 'blunt')}">${w.blunt.toFixed(2)}x</td>
        <td class="${bestClass(window.WEAPONS_DATA.hackers, w, 'armourPen')}">+${w.armourPen}%</td>
        <td class="${bestClass(window.WEAPONS_DATA.hackers, w, 'reach')}">${w.reach}</td>
      </tr>`;
    },
    getRankingValue(w, attr) { return w[attr]; },
    getModalData(w) {
      return {
        subtitle: `${w.class} - ${w.role}`,
        desc: w.desc,
        stats: [
          { label: 'Corte', val: `${w.cut.toFixed(1)}x`, cls: '' },
          { label: 'Esmagar', val: `${w.blunt.toFixed(1)}x`, cls: '' },
          { label: 'Penetração', val: `+${w.armourPen}%`, cls: 'positive' },
          { label: 'Defesa', val: formatSigned(w.defense), cls: w.defense < 0 ? 'negative' : (w.defense > 0 ? 'positive' : '') },
          { label: 'Alcance', val: `${w.reach}`, cls: '' },
          { label: 'Sangramento', val: `${w.blood.toFixed(2)}x`, cls: w.blood < 1 ? 'negative' : '' }
        ],
        bars: [
          { label: 'Dano de Corte', val: w.cut, max: 0.8, cls: 'cut', display: `${w.cut.toFixed(1)}x` },
          { label: 'Dano Esmagar', val: w.blunt, max: 0.8, cls: 'blunt', display: `${w.blunt.toFixed(1)}x` },
          { label: 'Penetração', val: w.armourPen, max: 30, cls: 'precision', display: `+${w.armourPen}%` },
          { label: 'Alcance', val: w.reach, max: 25, cls: 'reach', display: `${w.reach}` }
        ],
        notesTitle: 'Bônus e Penalidades',
        notes: w.bonuses
      };
    }
  },
  blunt: {
    eye: '// armas de impacto',
    title: 'Armas de Impacto',
    desc: 'Especializadas em quebrar ossos e atravessar armaduras. Baixo sangramento, ideais para capturas de recompensas vivas.',
    tip: '<strong>Dica:</strong> Jittes possuem bônus de defesa massivos, tornando-as ideais para "tankar" em espaços urbanos. Porretes são ótimos para treinamento de força.',
    rankingTitle: 'Ranking de Impacto',
    rankingDesc: 'Compare o poder de atordoamento, bônus defensivos e eficácia contra armaduras pesadas.',
    items: window.WEAPONS_DATA.blunt,
    badge: 'Impacto',
    color: 'gold',
    defaultSort: 'blunt',
    defaultDir: 'desc',
    defaultRankingSort: 'overall',
    defaultRankingDir: 'desc',
    renderControls() {
      return `
        <div>
          <label for="sort-attr">Ordenar por</label>
          <select id="sort-attr" onchange="applyFilters()">
            <option value="name">Nome</option>
            <option value="blunt">Esmagar</option>
            <option value="defense">Defesa</option>
            <option value="armourPen">Penetração</option>
            <option value="reach">Alcance</option>
            <option value="overall">Avaliação geral</option>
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
          <label for="f-impact">Filtro Especial</label>
          <select id="f-impact" onchange="applyFilters()">
            <option value="all">Todos</option>
            <option value="high-def">Defesa Alta (+8)</option>
            <option value="secondary">Slot Secundário</option>
          </select>
        </div>`;
    },
    renderExtra() { return ''; },
    filterFn(w) {
      const impact = getValue('f-impact');
      if (impact === 'high-def') return w.defense >= 8;
      if (impact === 'secondary') return w.id !== 'heavy_jitte';
      return true;
    },
    getSortValue(w, attr) {
      if (attr === 'overall') return calcBluntOverall(w);
      return w[attr];
    },
    renderCard(w, index) {
      const rank = getRankBadge(index + 1);
      const defClass = w.defense > 0 ? 'positive' : (w.defense < 0 ? 'negative' : '');
      return `<div class="weapon-card" onclick="openModal('${w.id}')" style="animation-delay:${index * 0.06}s">
        <div class="rank-badge ${rank.cls}">${rank.label}</div>
        <div class="weapon-card-header">
          <div class="weapon-card-img"><img src="${w.image}" alt="${w.name}" loading="lazy"></div>
          <div class="weapon-card-info">
            <div class="weapon-card-name">${w.name}</div>
            <div class="weapon-card-class">${w.class}</div>
          </div>
        </div>
        <div class="weapon-card-stats">
          <div class="wc-stat"><div class="wc-stat-val">${w.blunt.toFixed(1)}x</div><div class="wc-stat-lbl">Impacto</div></div>
          <div class="wc-stat"><div class="wc-stat-val ${defClass}">${formatSigned(w.defense)}</div><div class="wc-stat-lbl">Defesa</div></div>
          <div class="wc-stat"><div class="wc-stat-val">+${w.armourPen}%</div><div class="wc-stat-lbl">Penetração</div></div>
        </div>
        <div class="weapon-card-bars">
          <div class="wc-bar-row"><span class="wc-bar-label">Esmagar</span><div class="wc-bar-track"><div class="wc-bar-fill blunt" style="width:${(w.blunt / 1.3) * 100}%"></div></div><span class="wc-bar-val">${w.blunt.toFixed(1)}x</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Defesa</span><div class="wc-bar-track"><div class="wc-bar-fill reach" style="width:${((w.defense + 2) / 10) * 100}%"></div></div><span class="wc-bar-val">${formatSigned(w.defense)}</span></div>
          <div class="wc-bar-row"><span class="wc-bar-label">Alcance</span><div class="wc-bar-track"><div class="wc-bar-fill range" style="width:${(w.reach / 21) * 100}%"></div></div><span class="wc-bar-val">${w.reach}</span></div>
        </div>
        <div class="weapon-card-footer">
          <span class="weapon-card-reach">Alcance: ${w.reach}</span>
          <span class="weapon-card-bonus">${w.id === 'spiked_club' ? 'Sangramento 2x' : 'Foco em Concussão'}</span>
        </div>
      </div>`;
    },
    renderTableHead() {
      return `
        ${renderTableSortHead('name', 'Arma')}
        ${renderTableSortHead('blunt', 'Esmagar')}
        ${renderTableSortHead('defense', 'Defesa')}
        ${renderTableSortHead('armourPen', 'Penetração')}
        ${renderTableSortHead('reach', 'Alcance')}
        ${renderTableSortHead('overall', 'Geral')}`;
    },
    renderTableRow(w) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td>${w.blunt.toFixed(1)}x</td>
        <td class="${w.defense > 0 ? 'good' : (w.defense < 0 ? 'bad' : '')}">${formatSigned(w.defense)}</td>
        <td class="good">+${w.armourPen}%</td>
        <td>${w.reach}</td>
        <td class="hl">${calcBluntOverall(w).toFixed(0)}</td>
      </tr>`;
    },
    renderRankingHead() {
      return `
        <th>#</th>
        <th>Arma</th>
        ${renderRankingSortHead('blunt', 'Esmagar')}
        ${renderRankingSortHead('defense', 'Defesa')}
        ${renderRankingSortHead('armourPen', 'Penetração')}
        ${renderRankingSortHead('reach', 'Alcance')}`;
    },
    renderRankingRow(w, index) {
      return `<tr class="weapon-row" onclick="openModal('${w.id}')">
        <td style="color:var(--sand-d);font-family:'IBM Plex Mono',monospace;font-size:11px">${index + 1}</td>
        <td class="hl"><img src="${w.image}" class="weapon-thumb" alt="">${w.name}</td>
        <td class="${bestClass(window.WEAPONS_DATA.blunt, w, 'blunt')}">${w.blunt.toFixed(2)}x</td>
        <td class="${bestClass(window.WEAPONS_DATA.blunt, w, 'defense')}">${formatSigned(w.defense)}</td>
        <td class="${bestClass(window.WEAPONS_DATA.blunt, w, 'armourPen')}">+${w.armourPen}%</td>
        <td class="${bestClass(window.WEAPONS_DATA.blunt, w, 'reach')}">${w.reach}</td>
      </tr>`;
    },
    getRankingValue(w, attr) {
      if (attr === 'overall') return calcBluntOverall(w);
      return w[attr];
    },
    getModalData(w) {
      return {
        subtitle: `${w.class} - ${w.role}`,
        desc: w.desc,
        stats: [
          { label: 'Esmagar', val: `${w.blunt.toFixed(1)}x`, cls: '' },
          { label: 'Defesa', val: formatSigned(w.defense), cls: w.defense < 0 ? 'negative' : (w.defense > 0 ? 'positive' : '') },
          { label: 'Penetração', val: `+${w.armourPen}%`, cls: 'positive' },
          { label: 'Ataque', val: formatSigned(w.attack), cls: w.attack < 0 ? 'negative' : '' },
          { label: 'Alcance', val: `${w.reach}`, cls: '' },
          { label: 'Sangramento', val: `${w.blood.toFixed(2)}x`, cls: w.blood < 1 ? 'negative' : '' }
        ],
        bars: [
          { label: 'Dano Esmagar', val: w.blunt, max: 1.3, cls: 'blunt', display: `${w.blunt.toFixed(1)}x` },
          { label: 'Defesa', val: w.defense + 2, max: 10, cls: 'reach', display: formatSigned(w.defense) },
          { label: 'Penetração', val: w.armourPen, max: 30, cls: 'precision', display: `+${w.armourPen}%` },
          { label: 'Alcance', val: w.reach, max: 21, cls: 'reach', display: `${w.reach}` }
        ],
        notesTitle: 'Bônus e Penalidades',
        notes: w.bonuses
      };
    }
  }
};

let currentCatalog = 'sabres';
let currentView = 'cards';
let currentSort = catalogs[currentCatalog].defaultSort;
let currentDir = catalogs[currentCatalog].defaultDir;
let rankingSort = catalogs[currentCatalog].defaultRankingSort;
let rankingDir = catalogs[currentCatalog].defaultRankingDir;

function getNumber(id, fallback) {
  const el = document.getElementById(id);
  return el ? Number(el.value) : fallback;
}

function getValue(id, fallback) {
  const el = document.getElementById(id);
  return el ? el.value : fallback;
}

function getActiveCatalog() {
  return catalogs[currentCatalog];
}

function getRankBadge(rank) {
  if (rank === 1) return { label: '1', cls: 'rank-1' };
  if (rank === 2) return { label: '2', cls: 'rank-2' };
  if (rank === 3) return { label: '3', cls: 'rank-3' };
  return { label: `${rank}`, cls: 'rank-other' };
}

function bestClass(collection, item, attr, getter) {
  const read = getter || ((entry) => entry[attr]);
  const values = collection.map(read);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const current = read(item);
  if (max !== min && current === max) return 'good';
  if (max !== min && current === min) return 'bad';
  return '';
}

function itemImage(id, defaultImg) {
  return defaultImg;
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

function renderControls() {
  const catalog = getActiveCatalog();
  document.getElementById('controls-grid').innerHTML = catalog.renderControls();
  document.getElementById('sort-attr').value = currentSort;
  document.getElementById('sort-dir').value = currentDir;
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
    grid.innerHTML = `<div class="no-results" style="grid-column:1/-1"><div class="no-results-icon">?</div><div class="no-results-text">Nenhuma arma encontrada com esses filtros.</div></div>`;
    return;
  }
  grid.innerHTML = filtered.map((item, index) => getActiveCatalog().renderCard(item, index)).join('');
}

function renderTable(filtered) {
  const tbody = document.getElementById('weapons-tbody');
  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:2rem;color:var(--sand-d)">Nenhuma arma encontrada</td></tr>';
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
  currentSort = getValue('sort-attr', catalog.defaultSort);
  currentDir = getValue('sort-dir', catalog.defaultDir);

  const filtered = catalog.items.filter(item => catalog.filterFn(item)).sort((a, b) => {
    const va = catalog.getSortValue(a, currentSort);
    const vb = catalog.getSortValue(b, currentSort);
    if (currentSort === 'name') {
      return currentDir === 'asc' ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
    }
    return currentDir === 'desc' ? vb - va : va - vb;
  });

  document.getElementById('results-count').textContent = `${filtered.length} arma${filtered.length !== 1 ? 's' : ''} encontrada${filtered.length !== 1 ? 's' : ''}`;
  renderCards(filtered);
  renderTable(filtered);
}

function sortByTable(attr) {
  const sortAttr = document.getElementById('sort-attr');
  const sortDir = document.getElementById('sort-dir');
  if (sortAttr.value === attr) {
    sortDir.value = sortDir.value === 'desc' ? 'asc' : 'desc';
  } else {
    sortAttr.value = attr;
    sortDir.value = 'desc';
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

function renderMapSources(itemName) {
  const wrap = document.getElementById('modal-sources-wrap');
  const mapData = window.KENSHI_MAP_DATA;
  if (!wrap || !mapData) return;
  const sources = mapData.getItemSources ? mapData.getItemSources(itemName) : [];
  if (!sources || !sources.length) { wrap.innerHTML = ''; return; }
  wrap.innerHTML = `<div class="modal-sources"><div class="modal-sources-title">Onde encontrar no mapa</div><div class="modal-sources-grid">${sources.map(source => `<a class="modal-source-card" href="${mapData.getLocationUrl(source.locationId)}"><div class="modal-source-zone">${source.zone}</div><div class="modal-source-local">${source.local}</div><div class="modal-source-meta">${source.quality || '-'}${source.notes ? ` • ${source.notes}` : ''}</div></a>`).join('')}</div></div>`;
}

function openModal(id) {
  const item = getActiveCatalog().items.find(entry => entry.id === id);
  if (!item) return;
  const modal = getActiveCatalog().getModalData(item);
  document.getElementById('modal-img').innerHTML = `<img src="${item.image}" alt="${item.name}">`;
  document.getElementById('modal-name').textContent = item.name;
  document.getElementById('modal-class').textContent = modal.subtitle;
  document.getElementById('modal-desc').textContent = modal.desc;
  document.getElementById('modal-stats').innerHTML = modal.stats.map(stat => `<div class="modal-stat"><div class="modal-stat-val ${stat.cls}">${stat.val}</div><div class="modal-stat-lbl">${stat.label}</div></div>`).join('');
  document.getElementById('modal-bars').innerHTML = modal.bars.map(bar => `<div class="modal-bar-row"><span class="modal-bar-label">${bar.label}</span><div class="modal-bar-track"><div class="modal-bar-fill ${bar.cls}" style="width:${clamp((bar.val / bar.max) * 100, 0, 100)}%"></div></div><span class="modal-bar-val">${bar.display}</span></div>`).join('');
  const bonusWrap = document.getElementById('modal-bonuses-wrap');
  if (modal.notes && modal.notes.length) {
    bonusWrap.innerHTML = `<div class="modal-bonuses"><div class="modal-bonuses-title">${modal.notesTitle}</div>${modal.notes.map(note => `<div class="modal-bonus-item">${note}</div>`).join('')}</div>`;
  } else { bonusWrap.innerHTML = ''; }
  renderMapSources(item.name);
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
  setCatalog('sabres');
  setView(currentView);
});
