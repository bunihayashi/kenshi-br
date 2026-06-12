import fs from 'node:fs';
import vm from 'node:vm';

const dataPath = 'armaduras-data.js';
const source = fs.readFileSync(dataPath, 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { filename: dataPath });

const data = sandbox.window.ARMOUR_DATA;

function add(list, zone, local, quality, notes) {
  list.push({ zone, local, quality, notes });
}

function has(text, pattern) {
  return pattern.test(text);
}

function baseNotes(item, extra) {
  const parts = [item.role, extra].filter(Boolean);
  return parts.join(' - ');
}

function shopQuality(item) {
  if (item.limbType) return 'Prototype-Masterwork';
  if (item.grade === 'Heavy') return 'Standard-Specialist';
  if (item.grade === 'None' || item.grade === 'Clothing') return 'Comum';
  return 'Standard-High';
}

function uniqueSources(sources) {
  const seen = new Set();
  return sources.filter((source) => {
    const key = `${source.zone}::${source.local}::${source.quality}::${source.notes}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildMapSources(item) {
  const name = item.nameEn.toLowerCase();
  const sources = (item.sources || []).join(' ').toLowerCase();
  const haystack = `${name} ${sources} ${item.role || ''}`;
  const result = [];

  if (item.limbType) {
    if (has(haystack, /steady arm/)) add(result, 'Spine Canyon', 'Cactus Den', 'Masterwork L', baseNotes(item, 'baus do outpost'));
    if (has(haystack, /thief/)) add(result, 'The Crags', 'Iron HQ', 'Specialist R', baseNotes(item, 'loot unico'));
    if (has(haystack, /industrial lifter/)) add(result, 'Venge', 'Tower of Abuse', name.includes('right') ? 'Masterwork R' : 'Specialist-Masterwork', baseNotes(item, 'locked chest no topo'));
    if (has(haystack, /klr.*arm/)) add(result, 'Fishman Island', 'Island Lab', 'Masterwork R', baseNotes(item, 'loot de laboratorio'));
    if (has(haystack, /klr.*arm/)) add(result, 'Cannibal Plains', 'Cannibal Capital', 'Masterwork L', baseNotes(item, 'chest atras do Grand Wizard'));
    if (has(haystack, /klr.*leg/)) add(result, 'The Pits East', 'Crab Town', 'Masterwork R', baseNotes(item, 'edificio da Crab Queen'));
    if (has(haystack, /stealth leg/)) add(result, 'Deadlands', 'Scraphouse', 'Specialist-Masterwork', baseNotes(item, 'estoque raro de robotics'));
    if (has(haystack, /stealth leg/)) add(result, 'Iron Valleys', 'Lost Armoury', 'Masterwork L', baseNotes(item, 'armoury antiga'));

    add(result, 'Deadlands', 'Black Desert City', shopQuality(item), baseNotes(item, 'lojas de robotica'));
    add(result, 'Fog Islands', 'Mongrel', shopQuality(item), baseNotes(item, 'robotics workshop'));
    add(result, 'Arm of Okran', "World's End", shopQuality(item), baseNotes(item, 'Tech Hunters'));
    return uniqueSources(result).slice(0, 5);
  }

  if (has(haystack, /crab/)) add(result, 'The Pits East', 'Crab Town', 'Blueprint/loja', baseNotes(item, 'Crab Raiders'));
  if (has(haystack, /ancient samurai|mundo antigo|ancient labs/)) {
    add(result, "Stobe's Gamble", 'Lost Armour Store', 'Specialist-Masterwork', baseNotes(item, 'loja antiga'));
    add(result, 'Leviathan Coast', 'Lost Armoury (East)', 'Specialist-Masterwork', baseNotes(item, 'armoury antiga'));
  }
  if (has(haystack, /assassin/)) add(result, 'Ashlands', 'Ashland Dome III', 'Masterwork', baseNotes(item, 'ancient safe no topo'));
  if (has(haystack, /black plate jacket/)) add(result, "Stobe's Gamble", 'Lost Armour Store', 'Masterwork', baseNotes(item, 'loja antiga'));
  if (has(haystack, /\bdustcoat\b/)) add(result, 'Southern Hive', 'Southern Hive', 'Masterwork', baseNotes(item, 'locked safe perto da queen'));
  if (has(haystack, /samurai/)) {
    add(result, 'Fog Islands', 'Mongrel', 'High-Masterwork', baseNotes(item, 'lojas de gear'));
    add(result, 'Arm of Okran', "World's End", 'High-Masterwork', baseNotes(item, 'Ronin Armor Shop'));
    add(result, 'Stenn Desert', 'Admag', shopQuality(item), baseNotes(item, 'lojas Shek'));
  }
  if (has(haystack, /holy|paladin|nacao sagrada|sagrada|rebirth/)) {
    add(result, "Okran's Pride", 'Blister Hill', shopQuality(item), baseNotes(item, 'lojas e tropas da Nacao Sagrada'));
    add(result, "Okran's Gulf", 'Stack', shopQuality(item), baseNotes(item, 'lojas e tropas da Nacao Sagrada'));
  }
  if (has(haystack, /united cities|noble|police|samurai|cidades unidas/)) {
    add(result, 'The Great Desert', 'Heft', shopQuality(item), baseNotes(item, 'lojas e tropas das Cidades Unidas'));
    add(result, 'The Great Desert', 'Sho-Battai', shopQuality(item), baseNotes(item, 'lojas do deserto'));
  }
  if (has(haystack, /shek|admag|squin/)) {
    add(result, 'Stenn Desert', 'Admag', shopQuality(item), baseNotes(item, 'lojas Shek'));
    add(result, 'Border Zone', 'Squin', shopQuality(item), baseNotes(item, 'lojas Shek'));
  }
  if (has(haystack, /tech hunter|ronin|world|mongrel|flats/)) {
    add(result, 'Arm of Okran', "World's End", shopQuality(item), baseNotes(item, 'Tech Hunters'));
    add(result, 'Fog Islands', 'Mongrel', shopQuality(item), baseNotes(item, 'cidade segura nas Fog Islands'));
    add(result, 'Flats Lagoon', 'Flats Lagoon', shopQuality(item), baseNotes(item, 'mercado de mid game'));
  }
  if (has(haystack, /hive|colonos/)) add(result, 'Southern Hive', 'Southern Hive', shopQuality(item), baseNotes(item, 'hive gear'));
  if (has(haystack, /swamp|pantano|shark/)) {
    add(result, 'The Swamp', 'Shark', shopQuality(item), baseNotes(item, 'lojas e faccoes do pantano'));
    add(result, 'The Swamp', 'Swamp Ninja Base', shopQuality(item), baseNotes(item, 'Swamp Ninjas'));
  }
  if (has(haystack, /black dragon|ninjas/)) add(result, 'Border Zone', 'Tower of Ninjas', shopQuality(item), baseNotes(item, 'Black Dragon Ninjas'));
  if (has(haystack, /skin|pele humana/)) add(result, 'Sonorous Dark', 'Skinhouse HQ', 'Facção', baseNotes(item, 'Skin Bandits'));
  if (has(haystack, /thieves|ladrao|ladr/)) add(result, 'Border Zone', 'The Hub', shopQuality(item), baseNotes(item, 'Shinobi Thieves'));
  if (has(haystack, /ashland|cinerlanda/)) add(result, 'Deadlands', 'Black Desert City', shopQuality(item), baseNotes(item, 'rota para Ashlands'));
  if (has(haystack, /backpack|mochila|animal|bull|garru|trader|comerciante|gerais|mercadores/)) {
    add(result, 'The Great Desert', 'Sho-Battai', shopQuality(item), baseNotes(item, 'General Shop / Travel Gear'));
    add(result, 'The Great Desert', 'Heft', shopQuality(item), baseNotes(item, 'General Shop / Travel Gear'));
    add(result, 'Border Zone', 'Squin', shopQuality(item), baseNotes(item, 'General Shop'));
  }

  if (!result.length) {
    if (item.slot === 'Mochila') {
      add(result, 'The Great Desert', 'Sho-Battai', shopQuality(item), baseNotes(item, 'General Shop / Travel Gear'));
      add(result, 'Border Zone', 'Squin', shopQuality(item), baseNotes(item, 'General Shop'));
    } else if (item.grade === 'Heavy') {
      add(result, 'Stenn Desert', 'Admag', shopQuality(item), baseNotes(item, 'lojas de armaduras'));
      add(result, 'The Great Desert', 'Heft', shopQuality(item), baseNotes(item, 'lojas de armaduras'));
      add(result, 'Fog Islands', 'Mongrel', shopQuality(item), baseNotes(item, 'gear de alto nivel'));
    } else {
      add(result, 'Border Zone', 'Squin', shopQuality(item), baseNotes(item, 'lojas de armaduras'));
      add(result, 'The Great Desert', 'Sho-Battai', shopQuality(item), baseNotes(item, 'lojas do deserto'));
      add(result, 'Arm of Okran', "World's End", shopQuality(item), baseNotes(item, 'Tech Hunters'));
    }
  }

  return uniqueSources(result).slice(0, 5);
}

Object.values(data).forEach((items) => {
  items.forEach((item) => {
    item.mapSources = buildMapSources(item);
  });
});

const output = `/**\n * Dados de Armaduras do Kenshi BR\n * Fonte: Kenshi Wiki (kenshi.fandom.com)\n * Traduzido para PT-BR com kenshi_translations_pt_br.json\n * Gerado por tools/update-armour-catalog.mjs\n */\n\nwindow.ARMOUR_DATA = ${JSON.stringify(data, null, 2)};\n`;

fs.writeFileSync(dataPath, output, 'utf8');

const allItems = Object.values(data).flat();
const missing = allItems.filter((item) => !item.mapSources || !item.mapSources.length);
console.log(`armour items: ${allItems.length}`);
console.log(`without mapSources: ${missing.length}`);
if (missing.length) {
  console.log(missing.map((item) => item.nameEn).join('\n'));
}
