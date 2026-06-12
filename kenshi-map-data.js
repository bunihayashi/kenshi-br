(function () {
  const WORLD_SIZE = 4000;
  const MERCATOR_MAX = 20037509.92;
  const IMAGE_PATH = 'assets/kenshi-map-highres.jpg';

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  const PT_TO_EN_MAP = {
    'sabre do deserto': 'desert sabre',
    'sabre estrangeiro': 'foreign sabre',
    'sabre perfurado': 'holed sabre',
    'corta cavalo': 'horse chopper',
    'espada longa': 'longsword',
    'sabre anelado': 'ringed sabre',
    'arco ruim': 'junkbow',
    'palito de dente': 'tooth pick',
    'patrulheiro': 'ranger',
    'morcego mola': 'spring bat',
    'arco do mundo antigo mki': 'oldworld bow mki',
    'arco do mundo antigo mkii': 'oldworld bow mkii',
    'cruz da aguia': "eagle s cross",
    'arma de haste pesada': 'heavy polearm',
    'katana naginata': 'naginata katana',
    'arma de haste': 'polearm',
    'cajado': 'staff',
    'katana sem guarda mao': 'guardless katana',
    'lamina ninja': 'ninja blade',
    'superiora': 'topper',
    'sol poente': 'falling sun',
    'machado fragmentado': 'fragment axe',
    'tabua': 'plank',
    'machado de chifre de touro': 'bull horn axe',
    'tabua do exilio': 'exile plank',
    'cruz do paladino': 'paladin\'s cross',
    'cutelo de combate': 'combat cleaver',
    'cutelo de carne': 'flesh cleaver',
    'cutelo longo': 'long cleaver',
    'cutelo da lua': 'moon cleaver',
    'cutelo curto': 'short-cleaver',
    'jitte pesada': 'heavy jitte',
    'porrete de ferro': 'iron club',
    'bastao de ferro': 'iron stick',
    'jitte': 'jitte',
    'porrete de mercenario': 'mercenary club',
    'porrete com espinhos': 'spiked club'
  };

  function normalizeItemName(value) {
    let name = normalize(value);
    
    if (PT_TO_EN_MAP[name]) {
      name = PT_TO_EN_MAP[name];
    }

    return name
      .replace(/\bmk\s+i\b/g, 'mki')
      .replace(/\bmk\s+ii\b/g, 'mkii')
      .replace(/\bmark\s+ii\b/g, 'mkii')
      .replace(/\beagles\b/g, 'eagles')
      .replace(/\beagle s\b/g, "eagles")
      .replace(/\boldworld bow mk 1\b/g, 'oldworld bow mki')
      .replace(/\boldworld bow mk 2\b/g, 'oldworld bow mkii');
  }

  function buildLocationKey(zone, local) {
    return `${normalize(zone)}::${normalize(local)}`;
  }

  function latLngToPixel(lat, lng) {
    const mercX = (lng * MERCATOR_MAX) / 180;
    const mercY =
      (Math.log(Math.tan(((90 + lat) * Math.PI) / 360)) / (Math.PI / 180)) *
      (MERCATOR_MAX / 180);
    const scaledX = mercX * 0.1;
    const scaledY = mercY * 0.1;
    const max = MERCATOR_MAX * 0.1;

    return {
      x: ((scaledX + max) / (max * 2)) * WORLD_SIZE,
      y: ((max - scaledY) / (max * 2)) * WORLD_SIZE
    };
  }

  function summarizeDescription(value) {
    const cleaned = String(value || '').replace(/\s+/g, ' ').trim();
    const firstSentenceMatch = cleaned.match(/^.*?[.!?](?=\s|$)/);
    const summary = firstSentenceMatch ? firstSentenceMatch[0].trim() : cleaned;

    if (!summary) {
      return 'Local alinhado com a referencia principal do mapa de Kenshi.';
    }

    return summary.length > 180 ? `${summary.slice(0, 177).trim()}...` : summary;
  }

  function getDistanceScore(a, b) {
    const latDelta = Number(a.lat || 0) - Number(b.lat || 0);
    const lngDelta = Number(a.lng || 0) - Number(b.lng || 0);
    return latDelta * latDelta + lngDelta * lngDelta;
  }

  function escapeRegExp(value) {
    return String(value || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function findRegionNameInDescription(point, regions) {
    const description = normalize(point.description);

    if (!description) return '';

    let bestMatch = null;

    regions.forEach(function (region) {
      const regionName = normalize(region.name);
      if (!regionName) return;

      const patterns = [
        {
          score: 4,
          regex: new RegExp(
            `\\blocated\\s+(?:in|on|at|within|inside|near)\\s+[^.]*\\b${escapeRegExp(regionName)}\\b`
          )
        },
        {
          score: 3,
          regex: new RegExp(`\\b(?:capital|city|town|village|outpost)\\s+of\\s+[^.]*\\b${escapeRegExp(regionName)}\\b`)
        },
        {
          score: 2,
          regex: new RegExp(`\\b${escapeRegExp(regionName)}\\s+(?:region|biome|zone)\\b`)
        }
      ];

      patterns.forEach(function (pattern) {
        const match = description.match(pattern.regex);
        if (!match) return;

        const candidate = {
          name: region.name,
          score: pattern.score,
          index: match.index
        };

        if (
          !bestMatch ||
          candidate.score > bestMatch.score ||
          (candidate.score === bestMatch.score && candidate.index < bestMatch.index)
        ) {
          bestMatch = candidate;
        }
      });
    });

    return bestMatch ? bestMatch.name : '';
  }

  function inferNearestRegionName(point, regions) {
    if (!regions.length) return '';

    let bestRegion = regions[0];
    let bestScore = getDistanceScore(point, bestRegion);

    regions.forEach(function (region) {
      const score = getDistanceScore(point, region);
      if (score < bestScore) {
        bestScore = score;
        bestRegion = region;
      }
    });

    return bestRegion && bestRegion.name ? bestRegion.name : '';
  }

  function resolveZoneName(point, regions) {
    return (
      manualZoneOverrides[point.name] ||
      findRegionNameInDescription(point, regions) ||
      inferNearestRegionName(point, regions)
    );
  }

  const referenceData = window.KENSHI_REFERENCE_DATA || { points: {}, regions: {} };
  const referencePoints = Object.entries(referenceData.points || {});
  const referenceRegions = Object.values(referenceData.regions || {});
  const manualZoneOverrides = {
    Admag: 'Stenn Desert',
    'Bad Teeth': "Okran's Pride",
    Bark: 'The Great Desert',
    'Black Desert City': 'Deadlands',
    'Black Scratch': 'The Outlands',
    'Blister Hill': "Okran's Pride",
    Brink: 'Stormgap Coast',
    'Cannibal Capital': 'Cannibal Plains',
    "Cat-Lon's Exile": 'Ashlands',
    Catun: 'Bonefields',
    Clownsteady: 'The Hook',
    "Drifter's Last": 'The Hook',
    'Fish Isle': 'Fishman Islands',
    'Flats Lagoon': 'Flats Lagoon',
    Heft: 'The Great Desert',
    Heng: 'Heng',
    Mongrel: 'Fog Islands',
    Mourn: 'Bonefields',
    'Port South': 'The Great Desert',
    Rebirth: 'Rebirth',
    Shark: 'The Swamp',
    'Sho-Battai': 'The Great Desert',
    'Southern Hive': 'Southern Hive',
    Spring: "Stobe's Gamble",
    Squin: 'Border Zone',
    Stack: "Okran's Gulf",
    Stoat: 'The Great Desert',
    'The Hub': 'Border Zone',
    "World's End": 'Arm of Okran'
  };
  const autoImportedTypes = new Set(['City', 'Settlement', 'Shop', 'Farm']);

  const curatedLocations = [
    {
      id: 'ancient-tech-lab-shun',
      name: 'Ancient Tech Lab',
      zone: 'Shun',
      type: 'Ancient',
      lat: -63.99092077316325,
      lng: -168.70605468750003,
      summary: 'Ruina rica em livros de ciencia antiga e AI Cores.',
      loot: ['Ancient Science Book', 'AI Core', 'Engineering Research']
    },
    {
      id: 'ancient-tech-lab-iron-trail',
      name: 'Ancient Tech Lab',
      zone: 'The Iron Trail',
      type: 'Ancient',
      lat: 80.95776543026729,
      lng: -143.17382812500003,
      summary: 'Uma das melhores rotas do jogo para pesquisa de late game.',
      loot: ['Ancient Science Book', 'AI Core', 'Engineering Research']
    },
    {
      id: 'ashland-dome-i',
      name: 'Ashland Dome I',
      zone: 'Ashlands',
      type: 'Outpost',
      lat: -74.68029548989495,
      lng: 115.26855468750001,
      summary: 'Domo com research de alto valor no coracao das Ashlands.',
      loot: ['AI Core', 'Engineering Research']
    },
    {
      id: 'ashland-dome-iii',
      name: 'Ashland Dome III',
      zone: 'Ashlands',
      type: 'Outpost',
      lat: -77.43542305672406,
      lng: 129.59472656250003,
      summary: 'Domo com loot de alto nivel e pecas raras.',
      loot: ["Assassin's Rags", 'AI Core']
    },
    {
      id: 'ashland-dome-iv',
      name: 'Ashland Dome IV',
      zone: 'Ashlands',
      type: 'Outpost',
      lat: -79.7335424855677,
      lng: 131.22070312500003,
      summary: 'Um dos melhores spots do jogo para farmar AI Cores.',
      loot: ['AI Core']
    },
    {
      id: 'cactus-den',
      name: 'Cactus Den',
      zone: 'Spine Canyon',
      type: 'Outpost',
      lat: 57.868554097827904,
      lng: 18.7998041510582,
      summary: 'Outpost com loot especifico de armaduras e membros.',
      loot: ['Steady Arm', 'Ranger']
    },
    {
      id: 'tower-of-fog',
      name: 'Tower of Fog',
      zone: 'Vain',
      type: 'Outpost',
      lat: -9.264505302786413,
      lng: -159.82910156250003,
      summary: 'Torre isolada em uma ilha na costa de Vain, ocupada por Fogmen. Contém loot diversificado de armas.',
      loot: ['Horse Chopper', 'Ninja Blade', 'Topper']
    },
    {
      id: 'tower-of-ninjas',
      name: 'Tower of Ninjas',
      zone: 'Border Zone',
      type: 'Outpost',
      lat: 7.160227475888516,
      lng: -33.196288794279106,
      summary: 'Base dos Black Dragon Ninjas no nordeste da Border Zone.',
      loot: ['Ninja Mask', 'Ninja Rags', 'Ninja Pants']
    },
    {
      id: 'swamp-ninja-base',
      name: 'Swamp Ninja Base',
      zone: 'The Swamp',
      type: 'Outpost',
      lat: -65.61912619481136,
      lng: -50.62500000000001,
      summary: 'Base oculta dos Swamp Ninjas nos pantanos do sul.',
      loot: ['Swamp Ninja Mask', 'Swamp Ninja Rags']
    },
    {
      id: 'cannibal-capital',
      name: 'Cannibal Capital',
      zone: 'Cannibal Plains',
      type: 'City',
      labelDirection: 'left',
      labelOffset: [-16, -2],
      lat: 79.23288903171421,
      lng: -76.08691647648813,
      summary: 'Capital canibal com alguns itens raros escondidos.',
      loot: ['KLR Series Arm']
    },
    {
      id: 'cat-lons-exile',
      name: "Cat-Lon's Exile",
      zone: 'Ashlands',
      type: 'City',
      labelDirection: 'top',
      labelOffset: [0, -16],
      lat: -82.17298636124596,
      lng: 128.7509760260582,
      summary: 'Confronto de fim de jogo com loot raro nas estruturas centrais.',
      loot: ['Nodachi', 'AI Core']
    },
    {
      id: 'crab-town',
      name: 'Crab Town',
      zone: 'The Pits East',
      type: 'Settlement',
      labelDirection: 'left',
      labelOffset: [-18, 0],
      lat: -54.28521521766224,
      lng: 172.705078125,
      summary: 'Cidade dos Crab Raiders com loot valioso no predio da rainha.',
      loot: ['Moon Cleaver', 'KLR Series Leg']
    },
    {
      id: 'deadland-workshop-west',
      name: 'Deadland Workshop (West)',
      referenceName: 'Deadland Workshop',
      zone: 'Deadlands',
      type: 'Ancient',
      lat: 31.040073738815284,
      lng: -2.135742455720902,
      summary: 'Workshop ocidental das Deadlands, forte em research.',
      loot: ['Engineering Research', 'Ancient Science Book']
    },
    {
      id: 'flats-lagoon',
      name: 'Flats Lagoon',
      zone: 'Flats Lagoon',
      type: 'City',
      labelDirection: 'right',
      labelOffset: [18, 0],
      lat: -50.186507179133976,
      lng: 22.895507812500004,
      summary: 'Cidade excelente para compras de crossbows e research.',
      loot: ["Eagle's Cross", 'Ancient Science Book']
    },
    {
      id: 'iron-hq',
      name: 'Iron HQ',
      zone: 'The Crags',
      type: 'Outpost',
      lat: -54.49051153447557,
      lng: 111.53320312500001,
      summary: 'Quartel da faccao Skeleton Bandits.',
      loot: ['Oldworld Bow MKII', "Thief's Arm"]
    },
    {
      id: 'island-lab',
      name: 'Island Lab',
      zone: 'Fishman Island',
      type: 'Ancient',
      lat: -82.95556036349971,
      lng: -20.4697260260582,
      summary: 'Lab isolado com research e membros roboticos.',
      loot: ['AI Core', 'Ancient Science Book', 'KLR Series Arm']
    },
    {
      id: 'lost-armour-store',
      name: 'Lost Armour Store',
      zone: "Stobe's Gamble",
      type: 'Ancient',
      lat: -40.00264421717088,
      lng: 89.49902370572092,
      summary: 'Loja antiga com pecas de armadura e cofre escondido.',
      loot: ['Black Plate Jacket']
    },
    {
      id: 'lost-armoury-iron-valleys',
      name: 'Lost Armoury',
      zone: 'Iron Valleys',
      type: 'Ancient',
      lat: 38.77222256758282,
      lng: 2.566405981779099,
      summary: 'Armoury de alto risco com gear de late game.',
      loot: ['Stealth Leg']
    },
    {
      id: 'lost-armoury-east',
      name: 'Lost Armoury (East)',
      referenceName: 'Lost Armoury',
      zone: 'Leviathan Coast',
      type: 'Ancient',
      lat: 83.75485789318589,
      lng: -70.04882812500001,
      summary: 'Armoury da costa norte com crossbow e armadura masterwork.',
      loot: ['Spring Bat', 'Samurai Legplates']
    },
    {
      id: 'mongrel',
      name: 'Mongrel',
      zone: 'Fog Islands',
      type: 'City',
      labelDirection: 'right',
      labelOffset: [18, -2],
      lat: 41.582530773309216,
      lng: -100.986328125,
      summary: 'Cidade chave das Fog Islands para compra de gear e acesso seguro.',
      loot: ['Samurai Armour']
    },
    {
      id: 'narkos-trap',
      name: "Narko's Trap",
      zone: 'Iron Valleys',
      type: 'Settlement',
      labelDirection: 'left',
      labelOffset: [-18, 0],
      lat: 41.712857374590996,
      lng: -14.106445312500002,
      summary: 'Lab militar com research, AI Cores e armas fortes.',
      loot: ['AI Core', 'Ancient Science Book', 'Falling Sun']
    },
    {
      id: 'old-empire-supply-outpost-stobes-gamble',
      name: 'Old Empire Supply Outpost',
      zone: "Stobe's Gamble",
      type: 'Ancient',
      lat: -57.29505103460011,
      lng: 85.8251953125,
      summary: 'Outpost antigo com suprimentos, loot geral e alguns drops especiais.',
      loot: ['Oldworld Bow MkI']
    },
    {
      id: 'scraphouse',
      name: 'Scraphouse',
      zone: 'Deadlands',
      type: 'Shop',
      labelDirection: 'right',
      labelOffset: [18, 1],
      lat: 16.59104898896659,
      lng: 13.719727098941805,
      summary: 'Loja premium com pesquisa rara, limbs e armas de late game.',
      loot: ['Falling Sun', 'AI Core', 'Engineering Research', 'Stealth Leg']
    },
    {
      id: 'skinhouse-hq',
      name: 'Skinhouse HQ',
      zone: 'Sonorous Dark',
      type: 'Settlement',
      labelDirection: 'left',
      labelOffset: [-18, 0],
      lat: -70.271796545868,
      lng: 98.08593750000001,
      summary: 'HQ dos Skin Bandits com loot e alto risco.',
      loot: ['Ancient Science Book']
    },
    {
      id: 'southern-hive',
      name: 'Southern Hive',
      zone: 'Southern Hive',
      type: 'City',
      labelDirection: 'top',
      labelOffset: [0, -16],
      lat: -77.6164249357863,
      lng: 41.26464843750001,
      summary: 'Nucleo central da Southern Hive com loot guardado perto da rainha.',
      loot: ['Dustcoat', 'Ancient Science Book']
    },
    {
      id: 'spider-factory',
      name: 'Spider Factory',
      zone: 'Forbidden Isle',
      type: 'Ancient',
      lat: 21.58158172527659,
      lng: 164.44335937500003,
      summary: 'Factory lotada de spiders com research artefacts.',
      loot: ['AI Core']
    },
    {
      id: 'the-hub',
      name: 'The Hub',
      zone: 'Border Zone',
      type: 'City',
      labelDirection: 'right',
      labelOffset: [18, 0],
      lat: -3.94086148391528,
      lng: -62.53417968750001,
      summary: 'Ponto classico de early game e acesso a livros uteis.',
      loot: ['The Pacifier']
    },
    {
      id: 'tower-of-abuse',
      name: 'Tower of Abuse',
      zone: 'Venge',
      type: 'Outpost',
      lat: -21.279788161905667,
      lng: 29.135742187500004,
      summary: 'Torre com Agnu, AI Cores e loot tecnico de alto valor.',
      loot: ['AI Core', 'Ancient Science Book', 'Industrial Lifter Arm']
    },
    {
      id: 'worlds-end',
      name: "World's End",
      zone: 'Arm of Okran',
      type: 'City',
      labelDirection: 'right',
      labelOffset: [18, -2],
      lat: 71.83964534592924,
      lng: -30.498046875000004,
      summary: 'Cidade dos Tech Hunters com lojas excelentes para mid e late game.',
      loot: ['Samurai Clothpants']
    },
    {
      id: 'new-kralia',
      name: 'New Kralia',
      zone: 'Stenn Desert',
      type: 'Outpost',
      lat: -31.8187615358651,
      lng: -117.35156223177913,
      summary: 'HQ dos Escolhidos de Kral. Local perigoso guardado por Flying Bull.',
      loot: ['Bull Horn Axe']
    },
    {
      id: 'the-old-prison',
      name: 'The Old Prison',
      zone: 'Bonefields',
      type: 'Outpost',
      lat: -71.84871976310441,
      lng: 11.830077320337296,
      summary: 'Forte dos Bandidos Gorrillo. Contem a lendaria Tabua do Exilio.',
      loot: ['Exile Plank']
    },
    {
      id: 'blister-hill',
      name: 'Blister Hill',
      zone: "Okran's Pride",
      type: 'City',
      lat: 46.65278886921173,
      lng: -45.72070419788361,
      summary: 'Capital da Nação Sagrada. Sede do Holy Lord Phoenix.',
      loot: ["Paladin's Cross"]
    },
    {
      id: 'cult-village',
      name: 'Cult Village',
      zone: 'Stormgap Coast',
      type: 'Settlement',
      lat: 4.638646575836314,
      lng: 113.53711098432542,
      summary: 'Vila remota do Culto do Pregador. Local extremamente perigoso.',
      loot: ['Moon Cleaver']
    },
    {
      id: 'tengus-vault',
      name: "Tengu's Vault",
      zone: 'Skimsands',
      type: 'Outpost',
      lat: 46.62710576794297,
      lng: 33.17871093750001,
      summary: 'Prisão militar de segurança máxima dos United Cities.',
      loot: ['Jitte']
    },
    {
      id: 'ashland-dome-iv',
      name: 'Ashland Dome IV',
      zone: 'Ashlands',
      type: 'Outpost',
      lat: -79.7335424855677,
      lng: 131.22070312500003,
      summary: 'Domo da Segunda Era. HQ da Polícia da Ashland.',
      loot: ['Heavy Jitte']
    }
  ].map(function (location) {
    return Object.assign(
      {
        showLabel:
          location.type === 'City' ||
          location.type === 'Settlement' ||
          location.type === 'Shop'
      },
      location
    );
  });

  function matchReferencePoint(location) {
    const expectedName = normalize(location.referenceName || location.name);
    let bestMatch = null;

    referencePoints.forEach(function (entry) {
      const referenceId = entry[0];
      const point = entry[1];

      if (normalize(point.name) !== expectedName) return;

      const score = getDistanceScore(location, point);

      if (!bestMatch || score < bestMatch.score) {
        bestMatch = {
          referenceId: referenceId,
          point: point,
          score: score
        };
      }
    });

    return bestMatch;
  }

  const matchedReferenceIds = new Set();

  const mergedCuratedLocations = curatedLocations.map(function (location) {
    const match = matchReferencePoint(location);

    if (!match) {
      return Object.assign({}, location, latLngToPixel(location.lat, location.lng));
    }

    matchedReferenceIds.add(match.referenceId);

    return Object.assign({}, location, {
      lat: match.point.lat,
      lng: match.point.lng,
      type: match.point.type || location.type,
      sourceUrl: match.point.url,
      referenceId: match.referenceId
    }, latLngToPixel(match.point.lat, match.point.lng));
  });

  const generatedLocations = referencePoints
    .filter(function (entry) {
      return (
        !matchedReferenceIds.has(entry[0]) &&
        autoImportedTypes.has(entry[1].type)
      );
    })
    .map(function (entry) {
      const referenceId = entry[0];
      const point = entry[1];
      const zone = resolveZoneName(point, referenceRegions);

      return Object.assign(
        {
          id: `ref-${referenceId}`,
          zone: zone,
          summary: summarizeDescription(point.description),
          showLabel: point.type === 'City' || point.type === 'Shop',
          sourceUrl: point.url,
          referenceId: referenceId
        },
        point,
        latLngToPixel(point.lat, point.lng)
      );
    });

  const locations = mergedCuratedLocations.concat(generatedLocations);

  const locationsById = Object.fromEntries(
    locations.map(function (location) {
      return [location.id, location];
    })
  );

  const locationAliasMap = {
    [buildLocationKey('Shun', 'Ancient Tech Lab')]: 'ancient-tech-lab-shun',
    [buildLocationKey('The Iron Trail', 'Ancient Tech Lab')]: 'ancient-tech-lab-iron-trail',
    [buildLocationKey('Ashlands', 'Ashland Dome I')]: 'ashland-dome-i',
    [buildLocationKey('Ashlands', 'Ashland Dome III')]: 'ashland-dome-iii',
    [buildLocationKey('Ashlands', 'Ashland Dome IV')]: 'ashland-dome-iv',
    [buildLocationKey('Spine Canyon', 'Cactus Den')]: 'cactus-den',
    [buildLocationKey('Cannibal Plains', 'Cannibal Capital')]: 'cannibal-capital',
    [buildLocationKey('Ashlands', "Catlon's Exile")]: 'cat-lons-exile',
    [buildLocationKey('The Pits East', 'Crab Town')]: 'crab-town',
    [buildLocationKey('Deadlands', 'Deadland Workshop (West)')]: 'deadland-workshop-west',
    [buildLocationKey('Flats Lagoon', 'Flats Lagoon')]: 'flats-lagoon',
    [buildLocationKey('The Crags', 'Iron HQ')]: 'iron-hq',
    [buildLocationKey('Fishman Island', 'Island Lab')]: 'island-lab',
    [buildLocationKey("Stobe's Gamble", 'Lost Armour Store')]: 'lost-armour-store',
    [buildLocationKey('Iron Valleys', 'Lost Armoury')]: 'lost-armoury-iron-valleys',
    [buildLocationKey('Leviathan Coast', 'Lost Armoury (East)')]: 'lost-armoury-east',
    [buildLocationKey('Fog Islands', 'Mongrel')]: 'mongrel',
    [buildLocationKey('Iron Valleys', "Narko's Trap")]: 'narkos-trap',
    [buildLocationKey("Stobe's Gamble", 'Old Empire Supply Outpost')]:
      'old-empire-supply-outpost-stobes-gamble',
    [buildLocationKey('Deadlands', 'Scraphouse')]: 'scraphouse',
    [buildLocationKey('Sonorous Dark', 'Skinhouse HQ')]: 'skinhouse-hq',
    [buildLocationKey('Southern Hive', 'Southern Hive')]: 'southern-hive',
    [buildLocationKey('Forbidden Isle', 'Spider Factory')]: 'spider-factory',
    [buildLocationKey('Border Zone', 'The Hub')]: 'the-hub',
    [buildLocationKey('Venge', 'Tower of Abuse')]: 'tower-of-abuse',
    [buildLocationKey('Arm of Okran', "World's End")]: 'worlds-end',
    [buildLocationKey('Vain', 'Tower of Fog')]: 'tower-of-fog',
    [buildLocationKey('Border Zone', 'Tower of Ninjas')]: 'tower-of-ninjas',
    [buildLocationKey('The Swamp', 'Swamp Ninja Base')]: 'swamp-ninja-base',
    [buildLocationKey('Stenn Desert', 'New Kralia')]: 'new-kralia',
    [buildLocationKey('Bonefields', 'The Old Prison')]: 'the-old-prison',
    [buildLocationKey('Stormgap Coast', 'Cult Village')]: 'cult-village',
    [buildLocationKey('Skimsands', "Tengu's Vault")]: 'tengus-vault',
    [buildLocationKey('Ashlands', 'Ashland Dome IV')]: 'ashland-dome-iv'
  };

  function resolveArtefactLocationId(entry) {
    const aliasId = locationAliasMap[buildLocationKey(entry.zone, entry.local)];
    if (aliasId) return aliasId;

    const localName = normalize(entry.local);
    const zoneName = normalize(entry.zone);
    if (!localName) return null;

    const exactMatches = locations.filter(function (location) {
      return normalize(location.name) === localName || normalize(location.referenceName) === localName;
    });

    const zoneMatch = exactMatches.find(function (location) {
      return normalize(location.zone) === zoneName;
    });
    if (zoneMatch) return zoneMatch.id;
    if (exactMatches.length) return exactMatches[0].id;

    const containsMatches = locations.filter(function (location) {
      const locationName = normalize(location.name);
      return locationName.includes(localName) || localName.includes(locationName);
    });

    const containsZoneMatch = containsMatches.find(function (location) {
      return normalize(location.zone) === zoneName;
    });
    if (containsZoneMatch) return containsZoneMatch.id;
    return containsMatches[0] ? containsMatches[0].id : null;
  }

  function getArmourMapArtefacts() {
    const armourData = window.ARMOUR_DATA || {};
    const entries = [];

    Object.entries(armourData).forEach(function (catalogEntry) {
      const catalogKey = catalogEntry[0];
      const items = catalogEntry[1] || [];

      items.forEach(function (item) {
        const mapSources = item.mapSources || [];
        mapSources.forEach(function (source) {
          entries.push({
            zone: source.zone,
            local: source.local,
            item: item.name,
            itemEn: item.nameEn,
            catalog: catalogKey,
            kind: item.limbType ? 'limb' : 'armour',
            quality: source.quality || item.grade || '-',
            notes: source.notes || item.role || ''
          });
        });
      });
    });

    return entries;
  }

  function dedupeArtefacts(entries) {
    const seen = new Set();
    return entries.filter(function (entry) {
      const key = [
        normalize(entry.zone),
        normalize(entry.local),
        normalize(entry.item),
        entry.kind,
        normalize(entry.quality)
      ].join('::');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  const curatedArtefacts = [
    { zone: 'Deadlands', local: 'Deadland Workshop (West)', item: 'Iron Club', kind: 'weapon', quality: 'Skeleton Smiths', notes: '' },
    { zone: 'Deadlands', local: 'Deadland Workshop (West)', item: 'Jitte', kind: 'weapon', quality: 'Skeleton Smiths', notes: '' },
    { zone: 'Deadlands', local: 'Deadland Workshop (West)', item: 'Combat Cleaver', kind: 'weapon', quality: 'Catun Scrapmaster', notes: '' },
    { zone: 'Deadlands', local: 'Deadland Workshop (West)', item: 'Ancient Science Book', kind: 'research', quality: 'x4', notes: '' },
    { zone: 'Deadlands', local: 'Deadland Workshop (West)', item: 'Engineering Research', kind: 'research', quality: 'x2', notes: '' },
    { zone: 'Deadlands', local: 'Scraphouse', item: 'Cleaver', kind: 'weapon', quality: 'Edgewalker', notes: 'Frequentemente em estoque.' },
    { zone: 'The Great Desert', local: 'Sho-Battai', item: 'Holed Sabre', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: 'Stenn Desert', local: 'Admag', item: 'Holed Sabre', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: "Okran's Pride", local: 'Blister Hill', item: 'Longsword', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: 'The Great Desert', local: 'Sho-Battai', item: 'Longsword', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: 'Stenn Desert', local: 'Admag', item: 'Ringed Sabre', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: 'The Great Desert', local: 'Heft', item: 'Ringed Sabre', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: 'Border Zone', local: 'The Hub', item: 'Junkbow', kind: 'weapon', quality: 'Prototype', notes: 'Vendido em bares e lojas básicas.' },
    { zone: 'Border Zone', local: 'Squin', item: 'Junkbow', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: 'The Great Desert', local: 'Sho-Battai', item: 'Tooth Pick', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de bestas.' },
    { zone: "Okran's Pride", local: 'Blister Hill', item: 'Tooth Pick', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de bestas.' },
    { zone: 'Stenn Desert', local: 'Admag', item: 'Heavy Polearm', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: 'The Great Desert', local: 'Sho-Battai', item: 'Heavy Polearm', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: 'The Great Desert', local: 'Heft', item: 'Naginata', kind: 'weapon', quality: 'Standard', notes: 'Especialidade das Cidades Unidas.' },
    { zone: 'The Great Desert', local: 'Heft', item: 'Naginata Katana', kind: 'weapon', quality: 'Standard', notes: 'Especialidade das Cidades Unidas.' },
    { zone: 'The Great Desert', local: 'Sho-Battai', item: 'Polearm', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: "Okran's Gulf", local: 'Stack', item: 'Staff', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas da Nação Sagrada.' },
    { zone: 'The Great Desert', local: 'Sho-Battai', item: 'Guardless Katana', kind: 'weapon', quality: 'Standard', notes: 'Vendido em lojas de armas.' },
    { zone: 'Deadlands', local: 'Scraphouse', item: 'Falling Sun', kind: 'weapon', quality: 'Edgewalker', notes: 'Sempre no armario mais proximo dos Ancient Safes.' },
    { zone: 'Deadlands', local: 'Scraphouse', item: 'Flesh Cleaver', kind: 'weapon', quality: 'Catun Scrapmaster', notes: '' },
    { zone: 'Deadlands', local: 'Scraphouse', item: 'Stealth Leg', kind: 'limb', quality: 'Specialist R', notes: '' },
    { zone: 'Deadlands', local: 'Scraphouse', item: 'Map of the Ashlands', kind: 'map', quality: '-', notes: '' },
    { zone: 'Deadlands', local: 'Scraphouse', item: 'Ancient Science Book', kind: 'research', quality: 'x13', notes: '' },
    { zone: 'Deadlands', local: 'Scraphouse', item: 'Engineering Research', kind: 'research', quality: 'x3', notes: '' },
    { zone: 'Deadlands', local: 'Scraphouse', item: 'AI Core', kind: 'research', quality: 'x3', notes: '' },
    { zone: 'Ashlands', local: 'Ashland Dome IV', item: 'AI Core', kind: 'research', quality: 'x7', notes: 'Maior concentracao em um unico lugar.' },
    { zone: 'Ashlands', local: 'Ashland Dome I', item: 'AI Core', kind: 'research', quality: 'x3', notes: '' },
    { zone: 'Ashlands', local: 'Ashland Dome I', item: 'Engineering Research', kind: 'research', quality: 'x3', notes: '' },
    { zone: 'Ashlands', local: 'Ashland Dome III', item: "Assassin's Rags", kind: 'armour', quality: 'Masterwork', notes: 'Ancient safe no topo.' },
    { zone: 'Ashlands', local: "Cat-Lon's Exile", item: 'Nodachi', kind: 'weapon', quality: 'Edgewalkers', notes: "Ancient safe no topo do dome do Cat-Lon." },
    { zone: 'Vain', local: 'Tower of Fog', item: 'Horse Chopper', kind: 'weapon', quality: 'Refitted Blade', notes: 'Lootado na torre.' },
    { zone: 'Vain', local: 'Tower of Fog', item: 'Ninja Blade', kind: 'weapon', quality: 'Refitted Blade', notes: 'Lootado na torre.' },
    { zone: 'Vain', local: 'Tower of Fog', item: 'Topper', kind: 'weapon', quality: 'Refitted Blade', notes: 'Lootado na torre.' },
    { zone: 'Arm of Okran', local: "World's End", item: 'Desert Sabre', kind: 'weapon', quality: 'Catun Scrapmaster', notes: 'Vendido nas lojas de armas.' },
    { zone: 'Arm of Okran', local: "World's End", item: 'Foreign Sabre', kind: 'weapon', quality: 'Catun Scrapmaster', notes: 'Vendido nas lojas de armas.' },
    { zone: 'Arm of Okran', local: "World's End", item: 'Katana', kind: 'weapon', quality: 'Catun Scrapmaster', notes: 'Vendido nas lojas de armas.' },
    { zone: 'Arm of Okran', local: "World's End", item: 'Wakizashi', kind: 'weapon', quality: 'Catun Scrapmaster', notes: 'Vendido nas lojas de armas.' },
    { zone: 'The Iron Trail', local: 'Ancient Tech Lab', item: 'Ancient Science Book', kind: 'research', quality: 'x17', notes: 'Ruina mais rica em livros.' },
    { zone: 'The Iron Trail', local: 'Ancient Tech Lab', item: 'Engineering Research', kind: 'research', quality: 'x3', notes: '' },
    { zone: 'The Iron Trail', local: 'Ancient Tech Lab', item: 'AI Core', kind: 'research', quality: 'x4', notes: 'Containers do andar superior.' },
    { zone: 'Shun', local: 'Ancient Tech Lab', item: 'Ancient Science Book', kind: 'research', quality: 'x16', notes: '' },
    { zone: 'Shun', local: 'Ancient Tech Lab', item: 'AI Core', kind: 'research', quality: 'x4', notes: '' },
    { zone: 'Iron Valleys', local: "Narko's Trap", item: 'Ancient Science Book', kind: 'research', quality: 'x13', notes: '' },
    { zone: 'Iron Valleys', local: "Narko's Trap", item: 'AI Core', kind: 'research', quality: 'x3', notes: 'Ancient safes no topo.' },
    { zone: 'Iron Valleys', local: "Narko's Trap", item: 'Falling Sun', kind: 'weapon', quality: 'Skeleton Smiths', notes: 'Lado Holy Nation.' },
    { zone: 'Iron Valleys', local: 'Lost Armoury', item: 'Stealth Leg', kind: 'limb', quality: 'Masterwork L', notes: '' },
    { zone: 'Leviathan Coast', local: 'Lost Armoury (East)', item: 'Spring Bat', kind: 'weapon', quality: 'Masterwork', notes: 'Top floor, unlocked cabinet.' },
    { zone: 'Leviathan Coast', local: 'Lost Armoury (East)', item: 'Samurai Legplates', kind: 'armour', quality: 'Masterwork', notes: '' },
    { zone: 'Fog Islands', local: 'Mongrel', item: 'Samurai Armour', kind: 'armour', quality: 'Masterwork', notes: 'Compra no Weapon Shop.' },
    { zone: 'Flats Lagoon', local: 'Flats Lagoon', item: "Eagle's Cross", kind: 'weapon', quality: 'Masterwork', notes: '' },
    { zone: 'Flats Lagoon', local: 'Flats Lagoon', item: 'Ancient Science Book', kind: 'research', quality: 'x8', notes: 'Travel and Repairs Shop.' },
    { zone: 'Venge', local: 'Tower of Abuse', item: 'Ancient Science Book', kind: 'research', quality: 'x14', notes: '' },
    { zone: 'Venge', local: 'Tower of Abuse', item: 'AI Core', kind: 'research', quality: 'x3', notes: '' },
    { zone: 'Venge', local: 'Tower of Abuse', item: 'Industrial Lifter Arm', kind: 'limb', quality: 'Masterwork R', notes: 'Locked chest no topo.' },
    { zone: 'Fishman Island', local: 'Island Lab', item: 'Ancient Science Book', kind: 'research', quality: 'x12', notes: '' },
    { zone: 'Fishman Island', local: 'Island Lab', item: 'AI Core', kind: 'research', quality: 'x3', notes: '' },
    { zone: 'Fishman Island', local: 'Island Lab', item: 'KLR Series Arm', kind: 'limb', quality: 'Masterwork R', notes: '' },
    { zone: 'The Crags', local: 'Iron HQ', item: 'Oldworld Bow MKII', kind: 'weapon', quality: 'Masterwork', notes: '' },
    { zone: 'The Crags', local: 'Iron HQ', item: "Thief's Arm", kind: 'limb', quality: 'Specialist R', notes: '' },
    { zone: 'Sonorous Dark', local: 'Skinhouse HQ', item: 'Ancient Science Book', kind: 'research', quality: 'x7', notes: '' },
    { zone: 'Cannibal Plains', local: 'Cannibal Capital', item: 'KLR Series Arm', kind: 'limb', quality: 'Masterwork L', notes: 'Chest atras do Grand Wizard.' },
    { zone: 'Spine Canyon', local: 'Cactus Den', item: 'Steady Arm', kind: 'limb', quality: 'Masterwork L', notes: '' },
    { zone: 'Spine Canyon', local: 'Cactus Den', item: 'Ranger', kind: 'weapon', quality: 'Masterwork', notes: '' },
    { zone: 'Border Zone', local: 'The Hub', item: 'The Pacifier', kind: 'map', quality: 'Book', notes: 'Vendido no bar do Hub.' },
    { zone: 'The Pits East', local: 'Crab Town', item: 'KLR Series Leg', kind: 'limb', quality: 'Masterwork R', notes: 'Edificio da Crab Queen.' },
    { zone: 'The Pits East', local: 'Crab Town', item: 'Moon Cleaver', kind: 'weapon', quality: 'Edgewalkers', notes: 'Edificio da Crab Queen.' },
    { zone: 'Forbidden Isle', local: 'Spider Factory', item: 'AI Core', kind: 'research', quality: 'x3', notes: '' },
    { zone: 'Southern Hive', local: 'Southern Hive', item: 'Dustcoat', kind: 'armour', quality: 'Masterwork', notes: 'Locked safe perto da queen.' },
    { zone: 'Southern Hive', local: 'Southern Hive', item: 'Ancient Science Book', kind: 'research', quality: 'x9', notes: '' },
    { zone: "Stobe's Gamble", local: 'Old Empire Supply Outpost', item: 'Oldworld Bow MkI', kind: 'weapon', quality: 'Specialist', notes: '' },
    { zone: "Stobe's Gamble", local: 'Lost Armour Store', item: 'Black Plate Jacket', kind: 'armour', quality: 'Masterwork', notes: '' },
    { zone: 'Arm of Okran', local: "World's End", item: 'Samurai Clothpants', kind: 'armour', quality: 'Masterwork', notes: 'Ronin Armor Shop.' },
    { zone: 'Deadlands', local: 'Scraphouse', item: 'Falling Sun', kind: 'weapon', quality: 'Edge Type 3', notes: 'Vendido no Sucateiro.' },
    { zone: 'Iron Valleys', local: "Narko's Trap", item: 'Falling Sun', kind: 'weapon', quality: 'Skeleton Smiths', notes: '' },
    { zone: 'Stenn Desert', local: 'Admag', item: 'Fragment Axe', kind: 'weapon', quality: 'Standard', notes: 'Weapon Shop.' },
    { zone: 'Border Zone', local: 'Squin', item: 'Fragment Axe', kind: 'weapon', quality: 'Standard', notes: 'Weapon Shop.' },
    { zone: 'Stenn Desert', local: 'Admag', item: 'Plank', kind: 'weapon', quality: 'Standard', notes: 'Weapon Shop.' },
    { zone: 'Border Zone', local: 'Squin', item: 'Plank', kind: 'weapon', quality: 'Standard', notes: 'Weapon Shop.' },
    { zone: 'Stenn Desert', local: 'New Kralia', item: 'Bull Horn Axe', kind: 'weapon', quality: 'Edge Type 1', notes: 'Carregada por Flying Bull.' },
    { zone: 'Bonefields', local: 'The Old Prison', item: 'Exile Plank', kind: 'weapon', quality: 'Edge Type 1', notes: 'Carregada por Gorrillo.' },
    { zone: "Okran's Pride", local: 'Blister Hill', item: "Paladin's Cross", kind: 'weapon', quality: 'Meitou', notes: 'Carregada pelo Holy Lord Phoenix.' },
    { zone: 'Fishman Island', local: 'Island Lab', item: 'Combat Cleaver', kind: 'weapon', quality: 'Meitou', notes: 'Carregada pelo King Gurgler.' },
    { zone: 'Stormgap Coast', local: 'Cult Village', item: 'Moon Cleaver', kind: 'weapon', quality: 'Meitou', notes: 'Carregada pelo Pregador.' },
    { zone: 'Ashlands', local: 'Ashland Dome I', item: 'Short-Cleaver', kind: 'weapon', quality: 'Meitou', notes: 'Carregada pelo Head of Agriculture.' },
    { zone: 'Deadlands', local: 'Deadland Workshop (West)', item: 'Combat Cleaver', kind: 'weapon', quality: 'Catun Scrapmaster', notes: '' },
    { zone: 'Border Zone', local: 'Squin', item: 'Long Cleaver', kind: 'weapon', quality: 'Standard', notes: 'Shek Weapon Shop.' },
    { zone: 'Stenn Desert', local: 'Admag', item: 'Long Cleaver', kind: 'weapon', quality: 'Standard', notes: 'Shek Weapon Shop.' },
    { zone: 'Skimsands', local: "Tengu's Vault", item: 'Jitte', kind: 'weapon', quality: 'Meitou', notes: 'Carregada pelo Vault Warden.' },
    { zone: 'Ashlands', local: 'Ashland Dome IV', item: 'Heavy Jitte', kind: 'weapon', quality: 'Meitou', notes: 'Carregada pelo General Hat-12.' },
    { zone: 'Border Zone', local: 'The Hub', item: 'Iron Club', kind: 'weapon', quality: 'Standard', notes: 'Comum em bandidos.' }
  ];

  const artefacts = dedupeArtefacts(curatedArtefacts.concat(getArmourMapArtefacts())).map(function (entry, index) {
    const locationId = resolveArtefactLocationId(entry);
    return Object.assign(
      {
        id: `artifact-${index + 1}`,
        itemKey: normalizeItemName(entry.item),
        locationId: locationId
      },
      entry
    );
  });

  const artefactsByLocation = artefacts.reduce(function (acc, entry) {
    if (!entry.locationId) return acc;
    if (!acc[entry.locationId]) acc[entry.locationId] = [];
    acc[entry.locationId].push(entry);
    return acc;
  }, {});

  const artefactsByItem = artefacts.reduce(function (acc, entry) {
    if (!acc[entry.itemKey]) acc[entry.itemKey] = [];
    acc[entry.itemKey].push(entry);
    return acc;
  }, {});

  function getLocationById(id) {
    return locationsById[id] || null;
  }

  function getArtefactsForLocation(locationId) {
    return (artefactsByLocation[locationId] || []).map(function (entry) {
      return Object.assign({}, entry, { location: getLocationById(entry.locationId) });
    });
  }

  function getItemSources(itemName) {
    const key = normalizeItemName(itemName);
    return (artefactsByItem[key] || []).map(function (entry) {
      return Object.assign({}, entry, { location: getLocationById(entry.locationId) });
    });
  }

  function getMapUrl(params) {
    const url = new URL('mapa.html', window.location.href);
    Object.keys(params || {}).forEach(function (key) {
      const value = params[key];
      if (!value) return;
      url.searchParams.set(key, value);
    });
    return `${url.pathname}${url.search}`;
  }

  window.KENSHI_MAP_DATA = {
    imagePath: IMAGE_PATH,
    worldSize: WORLD_SIZE,
    locations: locations,
    locationsById: locationsById,
    artefacts: artefacts,
    normalize: normalize,
    normalizeItemName: normalizeItemName,
    getLocationById: getLocationById,
    getArtefactsForLocation: getArtefactsForLocation,
    getItemSources: getItemSources,
    getLocationUrl: function (locationId) {
      return getMapUrl({ location: locationId });
    },
    getItemUrl: function (itemName) {
      return getMapUrl({ item: itemName });
    }
  };
})();
