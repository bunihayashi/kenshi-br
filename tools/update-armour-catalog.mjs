import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const dataPath = path.join(root, 'armaduras-data.js');
const translationsPath = path.join(root, 'kenshi_translations_pt_br.json');
const weaponsDir = path.join(root, 'weapons');
const api = 'https://kenshi.fandom.com/api.php';

const categories = [
  { key: 'headgear', title: 'Headgear', slot: 'Capacete' },
  { key: 'shirts', title: 'Shirts', slot: 'Camisa' },
  { key: 'bodyArmour', title: 'Body Armour', slot: 'Armadura Corporal' },
  { key: 'legwear', title: 'Legwear', slot: 'Calças' },
  { key: 'footwear', title: 'Footwear', slot: 'Calçado' },
  { key: 'backpacks', title: 'Backpacks', slot: 'Mochila' },
  { key: 'robotLimbs', title: 'Robot Limbs', slot: 'Membro Robótico' }
];

const skipTitles = new Set([
  'Headgear',
  'Shirts',
  'Body Armour',
  'Legwear',
  'Footwear',
  'Durable Arms (Tech)',
  'Extra Durable Legs (Tech)',
  'Extra Strong Arms (Tech)',
  'Hiver Skeleton Arms (Tech)',
  'Hiver Skeleton Legs (Tech)',
  'Skeleton Arms (Tech)',
  'Skeleton Legs (Tech)',
  'Stealth Legs (Tech)'
]);

const fallbackSources = {
  headgear: ['Lojas de capacetes', 'Saque', 'Blueprints'],
  shirts: ['Lojas de armaduras', 'Crafting', 'Saque'],
  bodyArmour: ['Lojas de armaduras', 'Facções', 'Blueprints'],
  legwear: ['Lojas de armaduras', 'Crafting', 'Saque'],
  footwear: ['Lojas de armaduras', 'Saque'],
  backpacks: ['Lojas gerais', 'Mercadores de viagem'],
  robotLimbs: ['Lojas de robótica', 'Oficinas de robótica', 'Ruínas antigas']
};

const ptLabels = {
  Acid: 'Ácido',
  Burning: 'Queimadura',
  Duststorms: 'Tempestades de poeira',
  Gas: 'Gás',
  Head: 'Cabeça',
  Chest: 'Peito',
  Stomach: 'Estomago',
  'Right Arm': 'Braço direito',
  'Left Arm': 'Braço esquerdo',
  'Right Leg': 'Perna direita',
  'Left Leg': 'Perna esquerda',
  Stealth: 'Furtividade',
  Athletics: 'Atletismo',
  Swimming: 'Natação',
  Dexterity: 'Destreza',
  Strength: 'Força',
  Lockpicking: 'Arrombamento',
  Thievery: 'Roubo',
  'Melee attack': 'Ataque corpo a corpo',
  'Martial arts': 'Artes marciais',
  'Combat speed': 'Velocidade de combate',
  'Dodge skill': 'Esquiva',
  'Crossbows': 'Bestas',
  'Precision shooting': 'Tiro preciso',
  'Attack damage': 'Dano de ataque',
  Assassination: 'Assassinato',
  'Fist protection': 'Proteção dos punhos',
  'Combat skills': 'Habilidades de combate',
  'Athletics effect': 'Atletismo',
  'Combat speed effect': 'Velocidade de combate',
  'Stealth skill effect': 'Furtividade',
  'Dodge skill effect': 'Esquiva',
  'Encumbrance reduction': 'Redução de carga'
};

function normalizeTitle(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/\s*\((left|right)\)\s*/g, ' $1 ')
    .replace(/[^a-z0-9]+/g, '');
}

function withoutSide(value) {
  return String(value || '').replace(/\s*\((left|right)\)\s*/i, '').trim();
}

function itemId(title) {
  return String(title)
    .replace(/'/g, '')
    .replace(/&/g, 'and')
    .replace(/\((left|right)\)/gi, '$1')
    .replace(/[^A-Za-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .toLowerCase();
}

function imageFile(title) {
  return `Armour_${String(title)
    .replace(/'/g, '')
    .replace(/&/g, 'and')
    .replace(/[()]/g, '')
    .replace(/[^A-Za-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')}.png`;
}

function decodeEntities(value) {
  return String(value || '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function textFromHtml(html) {
  return decodeEntities(String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|div|tr|h[1-6])>/gi, '\n')
    .replace(/<[^>]+>/g, ' '))
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s+/g, '\n')
    .trim();
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function titleVariants(title) {
  const variants = [title];
  const variantMatch = String(title).match(/^(.+?)\s+\(([^)]+)\)$/);
  if (variantMatch) {
    const base = variantMatch[1];
    const variant = variantMatch[2];
    variants.push(`${base} [${variant}]`);
    variants.push(`${base} [${variant[0].toUpperCase()}${variant.slice(1)}]`);
  }
  return [...new Set(variants)];
}

function numberFrom(value) {
  if (!value) return 0;
  return Number(String(value).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/)?.[0] || 0);
}

function parseStat(block, label) {
  const match = block.match(new RegExp(`-${escapeRegex(label)}\\s+(?:c\\.)?\\s*([+\\-]?[\\d,.]+)`, 'i'));
  return match ? numberFrom(match[1]) : undefined;
}

function parsePercentRows(block, labels) {
  const details = [];
  for (const label of labels) {
    const value = parseStat(block, label);
    if (value !== undefined) details.push(`${ptLabels[label] || label}: ${value}%`);
  }
  return details;
}

function gradeFromBlock(block, key) {
  const match = block.match(/\[(Clothing|Light|Medium|Heavy) Armour Class\]/i);
  if (match) return match[1][0].toUpperCase() + match[1].slice(1).toLowerCase();
  if (key === 'backpacks' || key === 'robotLimbs') return 'None';
  return 'Clothing';
}

function pickGradeBlock(text, title, key) {
  const desired = key === 'robotLimbs' ? 'Masterwork' : 'Standard';
  for (const variant of titleVariants(title)) {
    const gradePattern = `${escapeRegex(variant)}\\s*\\[${desired}\\s+Grade\\]([\\s\\S]*?)(?=${escapeRegex(variant)}\\s*\\[[^\\]]+\\s+Grade\\]|\\n(?:Source|Locations|Blueprints|Crafting|Appearance|Trivia)\\b|$)`;
    let match = text.match(new RegExp(gradePattern, 'i'));
    if (match) return match[1];

    match = text.match(new RegExp(`${escapeRegex(variant)}\\s*\\[[^\\]]+\\s+Grade\\]([\\s\\S]*?)(?=${escapeRegex(variant)}\\s*\\[[^\\]]+\\s+Grade\\]|\\n(?:Source|Locations|Blueprints|Crafting|Appearance|Trivia)\\b|$)`, 'i'));
    if (match) return match[1];
  }

  const first = text.indexOf(title);
  if (first >= 0) {
    const tail = text.slice(first + title.length);
    const end = tail.search(/\n(?:Slot:|Source|Locations|Blueprints|Crafting|Appearance|Trivia)\b/i);
    return end >= 0 ? tail.slice(0, end) : tail.slice(0, 2500);
  }
  return text.slice(0, 2500);
}

function parseImageUrl(html, title) {
  const firstTable = html.match(/<table[\s\S]{0,8000}?<\/table>/i)?.[0] || html.slice(0, 9000);
  const staticLinks = [...firstTable.matchAll(/href="(https:\/\/static\.wikia\.nocookie\.net\/kenshi\/images\/[^"]+\.(?:png|jpg|jpeg|webp)[^"]*)"/gi)]
    .map(match => decodeEntities(match[1]));
  const titleNeedle = title.toLowerCase().replace(/[^a-z0-9]/g, '');
  return staticLinks.find(url => url.toLowerCase().replace(/[^a-z0-9]/g, '').includes(titleNeedle.slice(0, 14)))
    || staticLinks[0]
    || null;
}

function translateName(title, translations) {
  const candidates = [
    title,
    title.replace(/\((left|right)\)/i, side => side.toLowerCase()),
    title.replace(/^Drifters /, "Drifter's "),
    title.replace(/^Shopkeepers goods bag$/, 'Shopkeepers Backpack'),
    `${title} `
  ];
  for (const candidate of candidates) {
    if (translations[candidate]) return translations[candidate].trim();
  }

  const trimmedMap = translateName.trimmedMap || new Map(Object.entries(translations).map(([key, value]) => [key.trim(), String(value).trim()]));
  translateName.trimmedMap = trimmedMap;
  return trimmedMap.get(title.trim()) || title;
}

function roleFor(item, key) {
  if (key === 'backpacks') {
    if ((item.combatPenalty || 0) === 0) return 'Furtivo / Carga leve';
    if ((item.capacity || 0) >= 200) return 'Carga pesada';
    return 'Carga utilitaria';
  }
  if (key === 'robotLimbs') {
    const stats = item.bonusStats || '';
    if (stats.includes('Atletismo')) return 'Mobilidade';
    if (stats.includes('Força')) return 'Força';
    if (stats.includes('Furtividade') || stats.includes('Roubo')) return 'Furtividade';
    return 'Protese';
  }
  if (item.grade === 'Heavy') return 'Tanque / Proteção máxima';
  if (item.grade === 'Medium') return 'Equilibrado / Proteção';
  if (item.grade === 'Light') return 'Leve / Mobilidade';
  return 'Vestuário / Utilidade';
}

function coverageAverage(details) {
  const values = details.map(detail => numberFrom(detail)).filter(value => value > 0);
  if (!values.length) return 0;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

function backpackCapacity(title, text) {
  const known = {
    "Shopkeepers goods bag": 400,
    "Trader's Wooden Backpack": 64,
    "Traders Backpack Large": 240,
    "Traders Backpack Medium": 140
  };
  if (known[title]) return known[title];
  const grid = text.match(/(?:grid|dimensions?)\D+(\d+)\s*x\s*(\d+)/i);
  if (grid) return Number(grid[1]) * Number(grid[2]);
  return 0;
}

function limbType(title) {
  const lower = title.toLowerCase();
  if (lower.includes('arm') && lower.includes('left')) return 'Braço Esquerdo';
  if (lower.includes('arm') && lower.includes('right')) return 'Braço Direito';
  if (lower.includes('leg') && lower.includes('left')) return 'Perna Esquerda';
  if (lower.includes('leg') && lower.includes('right')) return 'Perna Direita';
  if (lower.includes('arm')) return 'Braço Esquerdo';
  if (lower.includes('leg')) return 'Perna Esquerda';
  return 'Membro Robótico';
}

function bonusStats(block, key) {
  const labels = key === 'backpacks'
    ? ['Encumbrance reduction', 'Combat skills', 'Athletics effect', 'Combat speed effect', 'Stealth skill effect', 'Dodge skill effect']
    : ['Stealth', 'Athletics', 'Swimming', 'Dexterity', 'Strength', 'Lockpicking', 'Thievery'];
  const parts = [];
  for (const label of labels) {
    const match = block.match(new RegExp(`-${escapeRegex(label)}\\s+([+\\-]?[\\d,.]+%?|[\\d.]+x)`, 'i'));
    if (match) parts.push(`${ptLabels[label] || label} ${match[1]}`);
  }
  return parts.join(', ');
}

function buildItem(title, key, category, page, existing, translations) {
  const text = textFromHtml(page.html);
  const block = pickGradeBlock(text, title, key);
  const coverageDetails = parsePercentRows(block, ['Head', 'Chest', 'Stomach', 'Right Arm', 'Left Arm', 'Right Leg', 'Left Leg']);
  const weather = parsePercentRows(block, ['Acid', 'Burning', 'Duststorms', 'Gas']);
  const blunt = parseStat(block, 'Blunt resistance') ?? existing?.blunt ?? 0;
  const cut = parseStat(block, 'Cut resistance') ?? existing?.cut ?? 0;
  const weight = parseStat(block, 'Weight') ?? existing?.weight ?? 0;
  const value = parseStat(block, key === 'backpacks' ? 'Price' : 'Value') ?? existing?.value ?? 0;
  const maxHp = parseStat(block, 'Max HP') ?? existing?.maxHp;
  const grade = existing?.grade && existing.grade !== 'None' ? existing.grade : gradeFromBlock(block, key);
  const translated = translateName(title, translations);
  const image = existing?.image || `weapons/${imageFile(title)}`;

  const item = {
    id: existing?.id || itemId(title),
    name: translated,
    nameEn: existing?.nameEn || title,
    slot: existing?.slot || category.slot,
    image,
    blunt,
    cut,
    burn: weather.find(entry => entry.startsWith('Queimadura:')) ? numberFrom(weather.find(entry => entry.startsWith('Queimadura:'))) : (existing?.burn || 0),
    coverage: coverageDetails.length ? coverageAverage(coverageDetails) : (existing?.coverage || 0),
    weight,
    value,
    grade,
    desc: existing?.desc || `${translated} é um item de ${category.slot.toLowerCase()} de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.`,
    role: existing?.role || '',
    sources: existing?.sources?.length ? existing.sources : fallbackSources[key]
  };

  if (weather.length) item.weather = weather;
  if (coverageDetails.length) item.coverageDetails = coverageDetails;

  if (key === 'backpacks') {
    item.grade = 'None';
    item.capacity = existing?.capacity || backpackCapacity(title, text);
    item.combatPenalty = parseStat(block, 'Combat skills bonus') ?? parseStat(block, 'Combat skills') ?? existing?.combatPenalty ?? 0;
    item.stackable = existing?.stackable || /stack/i.test(text);
    item.bonusStats = bonusStats(block, key) || existing?.bonusStats || '';
  }

  if (key === 'robotLimbs') {
    item.grade = existing?.grade || 'None';
    item.efficiency = existing?.efficiency || (item.nameEn.toLowerCase().includes('economy') ? 50 : 100);
    item.maxHp = maxHp ?? existing?.maxHp ?? 0;
    item.limbType = existing?.limbType || limbType(title);
    item.bonusStats = bonusStats(block, key) || existing?.bonusStats || '';
  }

  item.role = item.role || roleFor(item, key);
  return item;
}

async function fetchJson(params) {
  const url = `${api}?${new URLSearchParams(params)}`;
  const response = await fetch(url, { headers: { 'User-Agent': 'KenshiSiteUpdater/1.0' } });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  return response.json();
}

async function categoryTitles(title) {
  const json = await fetchJson({
    action: 'query',
    list: 'categorymembers',
    cmtitle: `Category:${title}`,
    cmlimit: '500',
    format: 'json'
  });
  return (json.query?.categorymembers || [])
    .map(entry => entry.title)
    .filter(entry => !skipTitles.has(entry));
}

async function fetchPage(title) {
  const json = await fetchJson({
    action: 'parse',
    page: title,
    prop: 'text',
    format: 'json'
  });
  const html = json.parse?.text?.['*'] || '';
  return { html, imageUrl: parseImageUrl(html, title) };
}

async function download(url, destination) {
  const response = await fetch(url, { headers: { 'User-Agent': 'KenshiSiteUpdater/1.0' } });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  await fs.writeFile(destination, bytes);
}

function findExisting(existingByNorm, title, key) {
  const exact = existingByNorm.get(normalizeTitle(title))
    || existingByNorm.get(normalizeTitle(title.replace(/^Drifters /, "Drifter's ")));
  if (exact) return exact;

  if (key === 'robotLimbs') {
    return /^(Steady Arm|Thief's Arm)\b/i.test(title)
      ? existingByNorm.get(normalizeTitle(withoutSide(title)))
      : undefined;
  }

  return existingByNorm.get(normalizeTitle(title))
    || existingByNorm.get(normalizeTitle(title.replace(/^Drifters /, "Drifter's ")))
    || existingByNorm.get(normalizeTitle(withoutSide(title)));
}

function stableItem(item) {
  const ordered = {};
  for (const key of ['id', 'name', 'nameEn', 'slot', 'image', 'blunt', 'cut', 'burn', 'coverage', 'weight', 'value', 'grade', 'desc', 'role', 'sources', 'weather', 'coverageDetails', 'capacity', 'combatPenalty', 'stackable', 'efficiency', 'maxHp', 'bonusStats', 'limbType']) {
    if (item[key] !== undefined) ordered[key] = item[key];
  }
  return ordered;
}

async function main() {
  const source = await fs.readFile(dataPath, 'utf8');
  const translations = JSON.parse(await fs.readFile(translationsPath, 'utf8'));
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: 'armaduras-data.js' });
  const existingData = sandbox.window.ARMOUR_DATA;

  await fs.mkdir(weaponsDir, { recursive: true });

  const nextData = {};
  const report = { added: 0, updated: 0, downloaded: 0, failedImages: [], failedPages: [] };

  for (const category of categories) {
    const existingItems = existingData[category.key] || [];
    const existingByNorm = new Map();
    for (const item of existingItems) {
      existingByNorm.set(normalizeTitle(item.nameEn), item);
      if (!/\((left|right)\)/i.test(item.nameEn)) {
        existingByNorm.set(normalizeTitle(withoutSide(item.nameEn)), item);
      }
    }

    const titles = await categoryTitles(category.title);
    const items = [];
    const usedIds = new Set();

    for (const title of titles) {
      let page;
      try {
        page = await fetchPage(title);
      } catch (error) {
        report.failedPages.push(`${title}: ${error.message}`);
        const existing = findExisting(existingByNorm, title, category.key);
        if (existing) items.push(existing);
        continue;
      }

      const existing = findExisting(existingByNorm, title, category.key);
      const item = buildItem(title, category.key, category, page, existing, translations);
      item.name = translateName(title, translations);
      item.nameEn = existing?.nameEn || title;

      if (usedIds.has(item.id)) item.id = `${item.id}_${items.length + 1}`;
      usedIds.add(item.id);
      items.push(stableItem(item));

      if (existing) report.updated += 1;
      else report.added += 1;

      const imagePath = path.join(root, item.image);
      try {
        await fs.access(imagePath);
      } catch {
        if (page.imageUrl) {
          try {
            await download(page.imageUrl, imagePath);
            report.downloaded += 1;
          } catch (error) {
            report.failedImages.push(`${title}: ${error.message}`);
          }
        } else {
          report.failedImages.push(`${title}: no image URL found`);
        }
      }
    }

    const itemNorms = new Set(items.map(item => normalizeTitle(item.nameEn)));
    for (const item of existingItems) {
      if (!itemNorms.has(normalizeTitle(item.nameEn))) items.push(stableItem(item));
    }

    nextData[category.key] = items;
  }

  const output = `/**\n * Dados de Armaduras do Kenshi BR\n * Fonte: Kenshi Wiki (kenshi.fandom.com)\n * Traduzido para PT-BR com kenshi_translations_pt_br.json\n * Gerado por tools/update-armour-catalog.mjs\n */\n\nwindow.ARMOUR_DATA = ${JSON.stringify(nextData, null, 2)};\n`;
  await fs.writeFile(dataPath, output, 'utf8');

  try {
    await fs.access(path.join(weaponsDir, 'placeholder.png'));
  } catch {
    await fs.copyFile(path.join(root, 'assets', 'armaduras.png'), path.join(weaponsDir, 'placeholder.png'));
  }

  console.log(JSON.stringify(report, null, 2));
  for (const category of categories) {
    console.log(`${category.key}: ${nextData[category.key].length}`);
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
