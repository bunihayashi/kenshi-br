/**
 * Dados de Armaduras do Kenshi BR
 * Fonte: Kenshi Wiki (kenshi.fandom.com)
 * Traduzido para PT-BR com kenshi_translations_pt_br.json
 * Gerado por tools/update-armour-catalog.mjs
 */

window.ARMOUR_DATA = {
  "headgear": [
    {
      "id": "ancient_samurai_helmet",
      "name": "Capacete de Samurai Antigo",
      "nameEn": "Ancient Samurai Helmet",
      "slot": "Capacete",
      "image": "weapons/Armour_Ancient_Samurai_Helmet.png",
      "blunt": 18,
      "cut": 32.5,
      "burn": 0,
      "coverage": 95,
      "weight": 5.9375,
      "value": 1818,
      "grade": "Heavy",
      "desc": "Relíquia do Mundo Antigo. Proteção elevada com cobertura de 95% e acabamento impecável.",
      "role": "Tanque / Pesado",
      "sources": [
        "Ancient Labs",
        "Mundo Antigo"
      ],
      "coverageDetails": [
        "Cabeça: 95%"
      ],
      "mapSources": [
        {
          "zone": "Stobe's Gamble",
          "local": "Lost Armour Store",
          "quality": "Specialist-Masterwork",
          "notes": "Tanque / Pesado - loja antiga"
        },
        {
          "zone": "Leviathan Coast",
          "local": "Lost Armoury (East)",
          "quality": "Specialist-Masterwork",
          "notes": "Tanque / Pesado - armoury antiga"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Tanque / Pesado - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Tanque / Pesado - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Pesado - lojas Shek"
        }
      ]
    },
    {
      "id": "armoured_face_plates",
      "name": "Placas Faciais Blindadas",
      "nameEn": "Armoured Face Plates",
      "slot": "Capacete",
      "image": "weapons/Armour_Armoured_Face_Plates.png",
      "blunt": 21,
      "cut": 35,
      "burn": 0,
      "coverage": 75,
      "weight": 4.6875,
      "value": 1693,
      "grade": "Medium",
      "desc": "Placas de metal que cobrem o rosto. Excelente proteção com custo de furtividade.",
      "role": "Anti-Corte / Médio",
      "sources": [
        "Lojas de Armaduras",
        "United Cities"
      ],
      "coverageDetails": [
        "Cabeça: 75%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas do deserto"
        }
      ]
    },
    {
      "id": "armoured_hood",
      "name": "Capuz Blindado",
      "nameEn": "Armoured Hood",
      "slot": "Capacete",
      "image": "weapons/Armour_Armoured_Hood.png",
      "blunt": 21,
      "cut": 35,
      "burn": 25,
      "coverage": 90,
      "weight": 5.625,
      "value": 1693,
      "grade": "Medium",
      "desc": "Capuz de malha reforçada com proteção ácida de 25% e cobertura de 90%.",
      "role": "Anti-Corte / Anti-Ácido",
      "sources": [
        "Lojas de Armaduras",
        "Shek Kingdom"
      ],
      "weather": [
        "Ácido: 25%",
        "Queimadura: 25%",
        "Tempestades de poeira: 25%"
      ],
      "coverageDetails": [
        "Cabeça: 90%"
      ],
      "mapSources": [
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Anti-Ácido - lojas Shek"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Anti-Ácido - lojas Shek"
        }
      ]
    },
    {
      "id": "ashland_hat",
      "name": "Chapéu da Cinerlanda",
      "nameEn": "Ashland Hat",
      "slot": "Capacete",
      "image": "weapons/Armour_Ashland_Hat.png",
      "blunt": 1,
      "cut": 8,
      "burn": 0,
      "coverage": 80,
      "weight": 1.25,
      "value": 151,
      "grade": "Clothing",
      "desc": "Chapéu típico dos habitantes das Terras de Cinzas. Oferece proteção modesta contra cortes.",
      "role": "Leve / Exploração",
      "sources": [
        "Ashland",
        "Vendedores Nômades"
      ],
      "weather": [
        "Ácido: 50%",
        "Tempestades de poeira: 50%"
      ],
      "coverageDetails": [
        "Cabeça: 80%"
      ],
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Comum",
          "notes": "Leve / Exploração - rota para Ashlands"
        }
      ]
    },
    {
      "id": "ashlander_stormgoggles",
      "name": "Óculos da Tempestade da Cinerlanda",
      "nameEn": "Ashlander Stormgoggles",
      "slot": "Capacete",
      "image": "weapons/Armour_Ashlander_Stormgoggles.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 120,
      "grade": "Clothing",
      "desc": "Óculos que protegem 100% contra tempestades de poeira. Essencial nas Terras de Cinzas.",
      "role": "Anti-Tempestade",
      "sources": [
        "Ashlanders",
        "Ashland"
      ],
      "weather": [
        "Tempestades de poeira: 100%"
      ],
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Comum",
          "notes": "Anti-Tempestade - rota para Ashlands"
        }
      ]
    },
    {
      "id": "bandana",
      "name": "Bandana",
      "nameEn": "Bandana",
      "slot": "Capacete",
      "image": "weapons/Armour_Bandana.png",
      "blunt": 12,
      "cut": 3,
      "burn": 0,
      "coverage": 40,
      "weight": 1,
      "value": 703,
      "grade": "Light",
      "desc": "Um pano amarrado na cabeça. Proteção modesta, mas não pesa nada.",
      "role": "Furtivo / Leve",
      "sources": [
        "Vendedores Ambulantes",
        "Holy Nation"
      ],
      "coverageDetails": [
        "Cabeça: 40%"
      ],
      "mapSources": [
        {
          "zone": "Okran's Pride",
          "local": "Blister Hill",
          "quality": "Standard-High",
          "notes": "Furtivo / Leve - lojas e tropas da Nacao Sagrada"
        },
        {
          "zone": "Okran's Gulf",
          "local": "Stack",
          "quality": "Standard-High",
          "notes": "Furtivo / Leve - lojas e tropas da Nacao Sagrada"
        }
      ]
    },
    {
      "id": "basket_hat",
      "name": "Chapéu de Cesto",
      "nameEn": "Basket Hat",
      "slot": "Capacete",
      "image": "weapons/Armour_Basket_Hat.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 10,
      "grade": "Clothing",
      "desc": "Um chapéu feito de palha trançada. Não oferece proteção alguma, mas é leve e barato.",
      "role": "Estética",
      "sources": [
        "Vendedores Ambulantes",
        "Lojas Gerais"
      ],
      "weather": [
        "Tempestades de poeira: 75%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Estética - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Estética - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Estética - General Shop"
        }
      ]
    },
    {
      "id": "black_bandana",
      "name": "Bandana Preta",
      "nameEn": "Black Bandana",
      "slot": "Capacete",
      "image": "weapons/Armour_Black_Bandana.png",
      "blunt": 12,
      "cut": 3,
      "burn": 0,
      "coverage": 40,
      "weight": 1,
      "value": 703,
      "grade": "Light",
      "desc": "Bandana Preta é um item de capacete de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Leve / Mobilidade",
      "sources": [
        "Lojas de capacetes",
        "Saque",
        "Blueprints"
      ],
      "coverageDetails": [
        "Cabeça: 40%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "blackened_chainmail_tagelmust",
      "name": "Tagelmust de Malha Metálica Enegrecido",
      "nameEn": "Blackened Chainmail Tagelmust",
      "slot": "Capacete",
      "image": "weapons/Armour_Blackened_Chainmail_Tagelmust.png",
      "blunt": 8,
      "cut": 36,
      "burn": 0,
      "coverage": 90,
      "weight": 5.0625,
      "value": 2285,
      "grade": "Medium",
      "desc": "Tagelmust com cota de malha enegrecida. Excelente resistência a corte com proteção a tempestades.",
      "role": "Anti-Corte / Furtivo",
      "sources": [
        "Black Dragon Ninjas",
        "Lojas Negras"
      ],
      "weather": [
        "Tempestades de poeira: 70%"
      ],
      "coverageDetails": [
        "Cabeça: 90%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Tower of Ninjas",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Furtivo - Black Dragon Ninjas"
        }
      ]
    },
    {
      "id": "bucket_zukin",
      "name": "Zukin de Balde",
      "nameEn": "Bucket Zukin",
      "slot": "Capacete",
      "image": "weapons/Armour_Bucket_Zukin.png",
      "blunt": 12,
      "cut": 28,
      "burn": 0,
      "coverage": 85,
      "weight": 4.78125,
      "value": 1788,
      "grade": "Heavy",
      "desc": "Combinação de capuz de malha com um capacete tipo balde. Boa cobertura e resistência a corte.",
      "role": "Anti-Corte / Pesado",
      "sources": [
        "Lojas Samurai",
        "Shek Kingdom"
      ],
      "coverageDetails": [
        "Cabeça: 85%"
      ],
      "mapSources": [
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Anti-Corte / Pesado - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Anti-Corte / Pesado - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Anti-Corte / Pesado - lojas Shek"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-Specialist",
          "notes": "Anti-Corte / Pesado - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-Specialist",
          "notes": "Anti-Corte / Pesado - lojas do deserto"
        }
      ]
    },
    {
      "id": "cap",
      "name": "Boné",
      "nameEn": "Cap",
      "slot": "Capacete",
      "image": "weapons/Armour_Cap.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 90,
      "grade": "Clothing",
      "desc": "Um simples boné de tecido. Sem proteção, mas melhor do que nada para o sol das Terras de Fora.",
      "role": "Estética",
      "sources": [
        "Vendedores Ambulantes"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Estética - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Estética - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Estética - Tech Hunters"
        }
      ]
    },
    {
      "id": "crab_helmet",
      "name": "Capacete de Caranguejo",
      "nameEn": "Crab Helmet",
      "slot": "Capacete",
      "image": "weapons/Armour_Crab_Helmet.png",
      "blunt": 31.5,
      "cut": 43.75,
      "burn": 60,
      "coverage": 100,
      "weight": 6.25,
      "value": 1818,
      "grade": "Heavy",
      "desc": "Capacete feito com armadura de caranguejo. A melhor proteção de cabeça do jogo, com resistência a ácido, fogo e tempestade.",
      "role": "Tanque Máximo / Pesado",
      "sources": [
        "Crab Raiders",
        "Sur Região"
      ],
      "weather": [
        "Ácido: 60%",
        "Queimadura: 60%",
        "Tempestades de poeira: 60%"
      ],
      "coverageDetails": [
        "Cabeça: 100%"
      ],
      "mapSources": [
        {
          "zone": "The Pits East",
          "local": "Crab Town",
          "quality": "Blueprint/loja",
          "notes": "Tanque Máximo / Pesado - Crab Raiders"
        }
      ]
    },
    {
      "id": "dyed_turban",
      "name": "Turbante Tingido",
      "nameEn": "Dyed Turban",
      "slot": "Capacete",
      "image": "weapons/Armour_Dyed_Turban.png",
      "blunt": 2,
      "cut": 0,
      "burn": 0,
      "coverage": 75,
      "weight": 1,
      "value": 24,
      "grade": "Clothing",
      "desc": "Turbante Tingido é um item de capacete de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de capacetes",
        "Saque",
        "Blueprints"
      ],
      "weather": [
        "Tempestades de poeira: 70%"
      ],
      "coverageDetails": [
        "Cabeça: 75%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "flared_helmet",
      "name": "Capacete Alargado",
      "nameEn": "Flared Helmet",
      "slot": "Capacete",
      "image": "weapons/Armour_Flared_Helmet.png",
      "blunt": 2,
      "cut": 12,
      "burn": 0,
      "coverage": 90,
      "weight": 5.625,
      "value": 238,
      "grade": "Medium",
      "desc": "Capacete com abas laterais aladas. Boa proteção média com estética marcante.",
      "role": "Anti-Corte / Médio",
      "sources": [
        "Lojas de Armaduras",
        "United Cities"
      ],
      "coverageDetails": [
        "Cabeça: 90%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas do deserto"
        }
      ]
    },
    {
      "id": "fog_mask",
      "name": "Máscara da Névoa",
      "nameEn": "Fog Mask",
      "slot": "Capacete",
      "image": "weapons/Armour_Fog_Mask.png",
      "blunt": 16.8,
      "cut": 32,
      "burn": 0,
      "coverage": 70,
      "weight": 4.375,
      "value": 1386,
      "grade": "Light",
      "desc": "Máscara usada pelos Príncipes da Névoa. Cobre 70% da cabeça e oferece 100% de proteção a gás.",
      "role": "Anti-Gás / Médio-Leve",
      "sources": [
        "Fog Islands",
        "Lojas de Armaduras"
      ],
      "weather": [
        "Tempestades de poeira: 100%",
        "Gás: 100%"
      ],
      "coverageDetails": [
        "Cabeça: 70%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Gás / Médio-Leve - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Gás / Médio-Leve - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Anti-Gás / Médio-Leve - Tech Hunters"
        }
      ]
    },
    {
      "id": "hachigane",
      "name": "Hachigane",
      "nameEn": "Hachigane",
      "slot": "Capacete",
      "image": "weapons/Armour_Hachigane.png",
      "blunt": 16,
      "cut": 32,
      "burn": 0,
      "coverage": 45,
      "weight": 2.8125,
      "value": 693,
      "grade": "Light",
      "desc": "Proteção frontal samurai para a testa. Leve e fácil de usar para guerreiros de cavalaria.",
      "role": "Anti-Corte / Leve",
      "sources": [
        "Shek Kingdom",
        "Lojas Samurai"
      ],
      "coverageDetails": [
        "Cabeça: 45%"
      ],
      "mapSources": [
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Anti-Corte / Leve - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Anti-Corte / Leve - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - lojas Shek"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - lojas do deserto"
        }
      ]
    },
    {
      "id": "iron_hat",
      "name": "Chapéu de Ferro",
      "nameEn": "Iron Hat",
      "slot": "Capacete",
      "image": "weapons/Armour_Iron_Hat.png",
      "blunt": 21,
      "cut": 35,
      "burn": 0,
      "coverage": 70,
      "weight": 4.375,
      "value": 1693,
      "grade": "Medium",
      "desc": "Capacete simples de ferro em forma de chapéu. Proteção sólida com resistência ácida de 35%.",
      "role": "Anti-Corte / Anti-Ácido",
      "sources": [
        "Lojas de Armaduras",
        "Holy Nation"
      ],
      "weather": [
        "Ácido: 35%"
      ],
      "coverageDetails": [
        "Cabeça: 70%"
      ],
      "mapSources": [
        {
          "zone": "Okran's Pride",
          "local": "Blister Hill",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Anti-Ácido - lojas e tropas da Nacao Sagrada"
        },
        {
          "zone": "Okran's Gulf",
          "local": "Stack",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Anti-Ácido - lojas e tropas da Nacao Sagrada"
        }
      ]
    },
    {
      "id": "karuta_zukin",
      "name": "Zukin de Karuta",
      "nameEn": "Karuta Zukin",
      "slot": "Capacete",
      "image": "weapons/Armour_Karuta_Zukin.png",
      "blunt": 10,
      "cut": 26,
      "burn": 0,
      "coverage": 80,
      "weight": 4.5,
      "value": 1959,
      "grade": "Medium",
      "desc": "Cobertura de cabeça samurai com placas de karuta embutidas. Discreta e resistente.",
      "role": "Anti-Corte / Furtivo",
      "sources": [
        "Lojas Samurai",
        "Shek Kingdom"
      ],
      "weather": [
        "Ácido: 20%",
        "Tempestades de poeira: 20%"
      ],
      "coverageDetails": [
        "Cabeça: 80%"
      ],
      "mapSources": [
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Anti-Corte / Furtivo - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Anti-Corte / Furtivo - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Furtivo - lojas Shek"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Furtivo - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Furtivo - lojas do deserto"
        }
      ]
    },
    {
      "id": "kusari_zukin",
      "name": "Zukin de Kusari",
      "nameEn": "Kusari Zukin",
      "slot": "Capacete",
      "image": "weapons/Armour_Kusari_Zukin.png",
      "blunt": 10,
      "cut": 26,
      "burn": 0,
      "coverage": 80,
      "weight": 4.5,
      "value": 1632,
      "grade": "Medium",
      "desc": "Capuz de cota de malha samurai. Cobre 80% da cabeça com proteção moderada a poeira e ácido.",
      "role": "Anti-Corte / Médio",
      "sources": [
        "Lojas Samurai",
        "Shek Kingdom"
      ],
      "weather": [
        "Ácido: 20%",
        "Tempestades de poeira: 20%"
      ],
      "coverageDetails": [
        "Cabeça: 80%"
      ],
      "mapSources": [
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Anti-Corte / Médio - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Anti-Corte / Médio - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas Shek"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas do deserto"
        }
      ]
    },
    {
      "id": "mask_type_iii",
      "name": "Máscara Tipo III",
      "nameEn": "Mask Type III",
      "slot": "Capacete",
      "image": "weapons/Armour_Mask_Type_III.png",
      "blunt": 11,
      "cut": 17,
      "burn": 0,
      "coverage": 70,
      "weight": 1.09375,
      "value": 894,
      "grade": "Light",
      "desc": "Máscara de combate padrão. 70% de cobertura craniana e proteção total contra gás.",
      "role": "Anti-Gás / Leve",
      "sources": [
        "Lojas de Armaduras",
        "United Cities"
      ],
      "weather": [
        "Tempestades de poeira: 100%",
        "Gás: 100%"
      ],
      "coverageDetails": [
        "Cabeça: 70%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Gás / Leve - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Gás / Leve - lojas do deserto"
        }
      ]
    },
    {
      "id": "masked_helmet",
      "name": "Capacete Mascarado",
      "nameEn": "Masked Helmet",
      "slot": "Capacete",
      "image": "weapons/Armour_Masked_Helmet.png",
      "blunt": 21,
      "cut": 35,
      "burn": 0,
      "coverage": 100,
      "weight": 6.25,
      "value": 1693,
      "grade": "Medium",
      "desc": "Capacete integral com máscara. 100% de cobertura craniana, ideal para combate frontal.",
      "role": "Tanque / Médio",
      "sources": [
        "Lojas de Armaduras",
        "United Cities"
      ],
      "coverageDetails": [
        "Cabeça: 100%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Tanque / Médio - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Tanque / Médio - lojas do deserto"
        }
      ]
    },
    {
      "id": "ninja_mask",
      "name": "Máscara de Ninja",
      "nameEn": "Ninja Mask",
      "slot": "Capacete",
      "image": "weapons/Armour_Ninja_Mask.png",
      "blunt": 14,
      "cut": 3,
      "burn": 0,
      "coverage": 90,
      "weight": 1,
      "value": 830,
      "grade": "Medium",
      "desc": "Máscara ninja que cobre 90% da cabeça. 40% de proteção a gás e bônus de furtividade.",
      "role": "Furtivo / Anti-Gás",
      "sources": [
        "Ninjas",
        "Lojas Negras"
      ],
      "weather": [
        "Tempestades de poeira: 40%",
        "Gás: 40%"
      ],
      "coverageDetails": [
        "Cabeça: 90%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Tower of Ninjas",
          "quality": "Standard-High",
          "notes": "Furtivo / Anti-Gás - Black Dragon Ninjas"
        }
      ]
    },
    {
      "id": "paladins_heavy_hachigane",
      "name": "Hachigane Pesado do Paladino",
      "nameEn": "Paladin's Heavy Hachigane",
      "slot": "Capacete",
      "image": "weapons/Armour_Paladins_Heavy_Hachigane.png",
      "blunt": 3,
      "cut": 13,
      "burn": 0,
      "coverage": 90,
      "weight": 5.625,
      "value": 134,
      "grade": "Heavy",
      "desc": "Versão pesada do hachigane dos paladinos. Alta proteção com cobertura generosa.",
      "role": "Tanque / Anti-Corte",
      "sources": [
        "Holy Nation",
        "Holy Paladins"
      ],
      "coverageDetails": [
        "Cabeça: 90%"
      ],
      "mapSources": [
        {
          "zone": "Okran's Pride",
          "local": "Blister Hill",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Anti-Corte - lojas e tropas da Nacao Sagrada"
        },
        {
          "zone": "Okran's Gulf",
          "local": "Stack",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Anti-Corte - lojas e tropas da Nacao Sagrada"
        }
      ]
    },
    {
      "id": "police_helmet",
      "name": "Capacete de Polícia",
      "nameEn": "Police Helmet",
      "slot": "Capacete",
      "image": "weapons/Armour_Police_Helmet.png",
      "blunt": 25,
      "cut": 35,
      "burn": 0,
      "coverage": 100,
      "weight": 6.25,
      "value": 1693,
      "grade": "Medium",
      "desc": "Capacete integral das forças policiais. 100% de cobertura com 75% de proteção a tempestades.",
      "role": "Anti-Corte / Anti-Tempestade",
      "sources": [
        "United Cities",
        "Police Shops"
      ],
      "weather": [
        "Tempestades de poeira: 75%"
      ],
      "coverageDetails": [
        "Cabeça: 100%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Anti-Tempestade - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Anti-Tempestade - lojas do deserto"
        }
      ]
    },
    {
      "id": "rattan_hat",
      "name": "Chapéu de Ratã",
      "nameEn": "Rattan Hat",
      "slot": "Capacete",
      "image": "weapons/Armour_Rattan_Hat.png",
      "blunt": 11,
      "cut": 17,
      "burn": 0,
      "coverage": 70,
      "weight": 1.09375,
      "value": 894,
      "grade": "Light",
      "desc": "Chapéu de palha reforçado com rattan. Cobre 70% e tem proteção ácida de 20%.",
      "role": "Anti-Ácido / Leve",
      "sources": [
        "Mercadores",
        "Lojas de Armaduras"
      ],
      "weather": [
        "Ácido: 20%"
      ],
      "coverageDetails": [
        "Cabeça: 70%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Ácido / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Ácido / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Ácido / Leve - General Shop"
        }
      ]
    },
    {
      "id": "red_bandana",
      "name": "Bandana Vermelha",
      "nameEn": "Red Bandana",
      "slot": "Capacete",
      "image": "weapons/Armour_Red_Bandana.png",
      "blunt": 12,
      "cut": 3,
      "burn": 0,
      "coverage": 40,
      "weight": 1,
      "value": 703,
      "grade": "Light",
      "desc": "Bandana Vermelha é um item de capacete de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Leve / Mobilidade",
      "sources": [
        "Lojas de capacetes",
        "Saque",
        "Blueprints"
      ],
      "coverageDetails": [
        "Cabeça: 40%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "rusty_chainmail_tagelmust",
      "name": "Tagelmust de Malha Metálica Enferrujado",
      "nameEn": "Rusty Chainmail Tagelmust",
      "slot": "Capacete",
      "image": "weapons/Armour_Rusty_Chainmail_Tagelmust.png",
      "blunt": 5,
      "cut": 26,
      "burn": 0,
      "coverage": 90,
      "weight": 5.0625,
      "value": 1795,
      "grade": "Medium",
      "desc": "Tagelmust de Malha Metálica Enferrujado é um item de capacete de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Equilibrado / Proteção",
      "sources": [
        "Lojas de capacetes",
        "Saque",
        "Blueprints"
      ],
      "weather": [
        "Tempestades de poeira: 70%"
      ],
      "coverageDetails": [
        "Cabeça: 90%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - Tech Hunters"
        }
      ]
    },
    {
      "id": "samurai_helmet",
      "name": "Capacete Samurai",
      "nameEn": "Samurai Helmet",
      "slot": "Capacete",
      "image": "weapons/Armour_Samurai_Helmet.png",
      "blunt": 29,
      "cut": 52,
      "burn": 0,
      "coverage": 100,
      "weight": 6.25,
      "value": 1818,
      "grade": "Heavy",
      "desc": "O capacete samurai definitivo. 100% de cobertura, máxima resistência a corte e proteção total a tempestades.",
      "role": "Tanque / Elite",
      "sources": [
        "Shek Kingdom",
        "Lojas Samurai Elite"
      ],
      "weather": [
        "Tempestades de poeira: 100%"
      ],
      "coverageDetails": [
        "Cabeça: 100%"
      ],
      "mapSources": [
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite - lojas Shek"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite - lojas do deserto"
        }
      ]
    },
    {
      "id": "sandogasa",
      "name": "Sandogasa",
      "nameEn": "Sandogasa",
      "slot": "Capacete",
      "image": "weapons/Armour_Sandogasa.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 10,
      "grade": "Clothing",
      "desc": "Chapéu cônico de estilo asiático. Fornece 40% de proteção ácida.",
      "role": "Anti-Ácido",
      "sources": [
        "Shek Kingdom",
        "Lojas de Armaduras"
      ],
      "weather": [
        "Ácido: 40%"
      ],
      "mapSources": [
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Comum",
          "notes": "Anti-Ácido - lojas Shek"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Anti-Ácido - lojas Shek"
        }
      ]
    },
    {
      "id": "side_angle_hachigane",
      "name": "Hachigane Lateral",
      "nameEn": "Side-Angle Hachigane",
      "slot": "Capacete",
      "image": "weapons/Armour_Side_Angle_Hachigane.png",
      "blunt": 16,
      "cut": 32,
      "burn": 0,
      "coverage": 45,
      "weight": 2,
      "value": 693,
      "grade": "Light",
      "desc": "Hachigane Lateral é um item de capacete de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Leve / Mobilidade",
      "sources": [
        "Lojas de capacetes",
        "Saque",
        "Blueprints"
      ],
      "coverageDetails": [
        "Cabeça: 45%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "skeleton_mask",
      "name": "Máscara de Esqueleto",
      "nameEn": "Skeleton Mask",
      "slot": "Capacete",
      "image": "weapons/Armour_Skeleton_Mask.png",
      "blunt": 16,
      "cut": 32,
      "burn": 0,
      "coverage": 70,
      "weight": 4.375,
      "value": 1386,
      "grade": "Light",
      "desc": "Máscara robótica que imita feições de esqueleto. Boa proteção balanceada.",
      "role": "Anti-Corte / Leve",
      "sources": [
        "Skeletons",
        "Lojas de Armaduras"
      ],
      "coverageDetails": [
        "Cabeça: 70%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - Tech Hunters"
        }
      ]
    },
    {
      "id": "spiked_helmet",
      "name": "Capacete Espinhoso",
      "nameEn": "Spiked Helmet",
      "slot": "Capacete",
      "image": "weapons/Armour_Spiked_Helmet.png",
      "blunt": 24,
      "cut": 39,
      "burn": 0,
      "coverage": 90,
      "weight": 5.625,
      "value": 1273,
      "grade": "Heavy",
      "desc": "Capacete robusto com espinhos de intimidação. Boa proteção contra corte e contusão.",
      "role": "Anti-Corte / Intimidador",
      "sources": [
        "Mercenários",
        "Lojas de Armaduras"
      ],
      "coverageDetails": [
        "Cabeça: 90%"
      ],
      "mapSources": [
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Anti-Corte / Intimidador - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-Specialist",
          "notes": "Anti-Corte / Intimidador - lojas de armaduras"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Standard-Specialist",
          "notes": "Anti-Corte / Intimidador - gear de alto nivel"
        }
      ]
    },
    {
      "id": "square_goggles",
      "name": "Óculos Quadrados",
      "nameEn": "Square Goggles",
      "slot": "Capacete",
      "image": "weapons/Armour_Square_Goggles.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 60,
      "grade": "Clothing",
      "desc": "Óculos de lente quadrada que bloqueiam 100% das tempestades de poeira.",
      "role": "Anti-Tempestade",
      "sources": [
        "Lojas Gerais",
        "Vendedores Ambulantes"
      ],
      "weather": [
        "Tempestades de poeira: 100%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Anti-Tempestade - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Anti-Tempestade - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Anti-Tempestade - General Shop"
        }
      ]
    },
    {
      "id": "straw_hat",
      "name": "Chapéu de Palha",
      "nameEn": "Straw Hat",
      "slot": "Capacete",
      "image": "weapons/Armour_Straw_Hat.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 10,
      "grade": "Clothing",
      "desc": "Chapéu de palha trançada com proteção ácida de 40%. Popular entre agricultores.",
      "role": "Anti-Ácido",
      "sources": [
        "Vendedores Ambulantes",
        "Fazendas"
      ],
      "weather": [
        "Ácido: 40%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Anti-Ácido - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Anti-Ácido - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Anti-Ácido - Tech Hunters"
        }
      ]
    },
    {
      "id": "swamp_ninja_mask",
      "name": "Máscara de Ninja do Pântano",
      "nameEn": "Swamp Ninja Mask",
      "slot": "Capacete",
      "image": "weapons/Armour_Swamp_Ninja_Mask.png",
      "blunt": 11,
      "cut": 17,
      "burn": 0,
      "coverage": 70,
      "weight": 1.09375,
      "value": 894,
      "grade": "Light",
      "desc": "Máscara dos ninjas do pântano. Proteção total contra gás, favorita de batedores furtivos.",
      "role": "Furtivo / Anti-Gás",
      "sources": [
        "Swamp Ninjas",
        "Lojas Negras"
      ],
      "weather": [
        "Tempestades de poeira: 100%",
        "Gás: 100%"
      ],
      "coverageDetails": [
        "Cabeça: 70%"
      ],
      "mapSources": [
        {
          "zone": "The Swamp",
          "local": "Shark",
          "quality": "Standard-High",
          "notes": "Furtivo / Anti-Gás - lojas e faccoes do pantano"
        },
        {
          "zone": "The Swamp",
          "local": "Swamp Ninja Base",
          "quality": "Standard-High",
          "notes": "Furtivo / Anti-Gás - Swamp Ninjas"
        },
        {
          "zone": "Border Zone",
          "local": "Tower of Ninjas",
          "quality": "Standard-High",
          "notes": "Furtivo / Anti-Gás - Black Dragon Ninjas"
        }
      ]
    },
    {
      "id": "tagelmust",
      "name": "Tagelmust",
      "nameEn": "Tagelmust",
      "slot": "Capacete",
      "image": "weapons/Armour_Tagelmust.png",
      "blunt": 20,
      "cut": 3,
      "burn": 0,
      "coverage": 90,
      "weight": 1,
      "value": 703,
      "grade": "Light",
      "desc": "Turbante-véu do deserto. Cobre 90% da cabeça com ótima absorção de contusão e 70% de proteção a tempestades.",
      "role": "Anti-Contusão / Deserto",
      "sources": [
        "Ashlanders",
        "Wanderers"
      ],
      "weather": [
        "Tempestades de poeira: 70%"
      ],
      "coverageDetails": [
        "Cabeça: 90%"
      ],
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Standard-High",
          "notes": "Anti-Contusão / Deserto - rota para Ashlands"
        }
      ]
    },
    {
      "id": "tin_can",
      "name": "Lata",
      "nameEn": "Tin Can",
      "slot": "Capacete",
      "image": "weapons/Armour_Tin_Can.png",
      "blunt": 27,
      "cut": 48.25,
      "burn": 0,
      "coverage": 100,
      "weight": 6.25,
      "value": 1818,
      "grade": "Heavy",
      "desc": "Uma verdadeira caixa de ferro na cabeça. Proteção integral massiva, mas zero furtividade.",
      "role": "Tanque Total / Pesado",
      "sources": [
        "Forjas",
        "Lojas de Armaduras Pesadas"
      ],
      "coverageDetails": [
        "Cabeça: 100%"
      ],
      "mapSources": [
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque Total / Pesado - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-Specialist",
          "notes": "Tanque Total / Pesado - lojas de armaduras"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Standard-Specialist",
          "notes": "Tanque Total / Pesado - gear de alto nivel"
        }
      ]
    },
    {
      "id": "tricorn_hat",
      "name": "Chapéu Tricorne",
      "nameEn": "Tricorn Hat",
      "slot": "Capacete",
      "image": "weapons/Armour_Tricorn_Hat.png",
      "blunt": 11,
      "cut": 17,
      "burn": 0,
      "coverage": 60,
      "weight": 1,
      "value": 447,
      "grade": "Light",
      "desc": "Chapéu de aba virada nos três lados. Estilo de viajante com proteção leve.",
      "role": "Explorador / Leve",
      "sources": [
        "Mercadores",
        "Traders"
      ],
      "weather": [
        "Ácido: 20%"
      ],
      "coverageDetails": [
        "Cabeça: 60%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - General Shop"
        }
      ]
    },
    {
      "id": "turban",
      "name": "Turbante",
      "nameEn": "Turban",
      "slot": "Capacete",
      "image": "weapons/Armour_Turban.png",
      "blunt": 16,
      "cut": 3,
      "burn": 0,
      "coverage": 75,
      "weight": 1,
      "value": 703,
      "grade": "Light",
      "desc": "Cobertura de cabeça tradicional. Boa cobertura e proteção a tempestades de poeira.",
      "role": "Leve / Deserto",
      "sources": [
        "Wanderers",
        "Lojas Gerais"
      ],
      "weather": [
        "Tempestades de poeira: 70%"
      ],
      "coverageDetails": [
        "Cabeça: 75%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Leve / Deserto - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Leve / Deserto - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Leve / Deserto - General Shop"
        }
      ]
    },
    {
      "id": "visored_helmet",
      "name": "Capacete com Viseira",
      "nameEn": "Visored Helmet",
      "slot": "Capacete",
      "image": "weapons/Armour_Visored_Helmet.png",
      "blunt": 21,
      "cut": 35,
      "burn": 0,
      "coverage": 90,
      "weight": 5.625,
      "value": 1693,
      "grade": "Medium",
      "desc": "Capacete com viseira articulada. Boa proteção média e cobertura de 90%.",
      "role": "Anti-Corte / Médio",
      "sources": [
        "Lojas de Armaduras",
        "United Cities"
      ],
      "coverageDetails": [
        "Cabeça: 90%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas do deserto"
        }
      ]
    },
    {
      "id": "wool_hat",
      "name": "Gorro de Lã",
      "nameEn": "Wool Hat",
      "slot": "Capacete",
      "image": "weapons/Armour_Wool_Hat.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 90,
      "grade": "Clothing",
      "desc": "Chapéu de lã macia. Quente e sem proteção.",
      "role": "Estética",
      "sources": [
        "Vendedores Ambulantes"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Estética - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Estética - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Estética - Tech Hunters"
        }
      ]
    }
  ],
  "shirts": [
    {
      "id": "black_cloth_shirt",
      "name": "Camisa de Pano Preto",
      "nameEn": "Black Cloth Shirt",
      "slot": "Camisa",
      "image": "weapons/Armour_Black_Cloth_Shirt.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 225,
      "grade": "Clothing",
      "desc": "Camisa de Pano Preto é um item de camisa de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "blackened_chain_hive_shirt",
      "name": "Cota de Malha Metálica Enegrecida da Colônia",
      "nameEn": "Blackened Chain Hive Shirt",
      "slot": "Camisa",
      "image": "weapons/Armour_Blackened_Chain_Hive_Shirt.png",
      "blunt": 8,
      "cut": 20,
      "burn": 0,
      "coverage": 100,
      "weight": 5.625,
      "value": 11427,
      "grade": "Medium",
      "desc": "Cota de Malha Metálica Enegrecida da Colônia é um item de camisa de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Equilibrado / Proteção",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%"
      ],
      "mapSources": [
        {
          "zone": "Southern Hive",
          "local": "Southern Hive",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - hive gear"
        }
      ]
    },
    {
      "id": "blackened_chain_shirt",
      "name": "Camisa de Malha Metálica Enegrecida",
      "nameEn": "Blackened Chain Shirt",
      "slot": "Camisa",
      "image": "weapons/Armour_Blackened_Chain_Shirt.png",
      "blunt": 8,
      "cut": 20,
      "burn": 0,
      "coverage": 63,
      "weight": 6.75,
      "value": 11427,
      "grade": "Medium",
      "desc": "Camisa de Malha Metálica Enegrecida é um item de camisa de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Equilibrado / Proteção",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 25%",
        "Braço esquerdo: 25%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - Tech Hunters"
        }
      ]
    },
    {
      "id": "blackened_chainmail",
      "name": "Cota de Malha Enegrecida",
      "nameEn": "Blackened Chainmail",
      "slot": "Camisa",
      "image": "weapons/Armour_Blackened_Chainmail.png",
      "blunt": 10.8,
      "cut": 25.2,
      "burn": 0,
      "coverage": 100,
      "weight": 10.125,
      "value": 11427,
      "grade": "Medium",
      "desc": "Cota de malha enegrecida para reduzir reflexos. Furtividade levemente melhorada.",
      "role": "Anti-Corte / Furtivo Médio",
      "sources": [
        "Black Dragon Ninjas",
        "Lojas Negras"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Tower of Ninjas",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Furtivo Médio - Black Dragon Ninjas"
        }
      ]
    },
    {
      "id": "chain_shirt",
      "name": "Camisa de Malha Metálica",
      "nameEn": "Chain Shirt",
      "slot": "Camisa",
      "image": "weapons/Armour_Chain_Shirt.png",
      "blunt": 8,
      "cut": 20,
      "burn": 0,
      "coverage": 63,
      "weight": 6.75,
      "value": 8163,
      "grade": "Medium",
      "desc": "Versão menor da cota de malha. Menos pesada, boa para moblidade com proteção média.",
      "role": "Anti-Corte / Médio",
      "sources": [
        "Lojas de Armaduras",
        "United Cities"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 25%",
        "Braço esquerdo: 25%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas do deserto"
        }
      ]
    },
    {
      "id": "chainmail",
      "name": "Cota de Malha",
      "nameEn": "Chainmail",
      "slot": "Camisa",
      "image": "weapons/Armour_Chainmail.png",
      "blunt": 8.64,
      "cut": 20.88,
      "burn": 0,
      "coverage": 100,
      "weight": 10.125,
      "value": 8163,
      "grade": "Medium",
      "desc": "Cota de malha metálica clássica. Alta resistência a corte com cobertura total do torso.",
      "role": "Anti-Corte / Médio",
      "sources": [
        "Lojas de Armaduras",
        "Holy Nation",
        "Shek Kingdom"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%"
      ],
      "mapSources": [
        {
          "zone": "Okran's Pride",
          "local": "Blister Hill",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas e tropas da Nacao Sagrada"
        },
        {
          "zone": "Okran's Gulf",
          "local": "Stack",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas e tropas da Nacao Sagrada"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas Shek"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas Shek"
        }
      ]
    },
    {
      "id": "cloth_shirt",
      "name": "Camisa de Pano",
      "nameEn": "Cloth Shirt",
      "slot": "Camisa",
      "image": "weapons/Armour_Cloth_Shirt.png",
      "blunt": 1,
      "cut": 1,
      "burn": 0,
      "coverage": 80,
      "weight": 1,
      "value": 225,
      "grade": "Clothing",
      "desc": "Camisa básica de tecido. Proteção mínima mas disponível em todo lugar.",
      "role": "Estética / Vestuário",
      "sources": [
        "Lojas Gerais",
        "Vendedores Ambulantes"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Estética / Vestuário - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Estética / Vestuário - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Estética / Vestuário - General Shop"
        }
      ]
    },
    {
      "id": "dark_leather_shirt",
      "name": "Camisa de Couro Escuro",
      "nameEn": "Dark Leather Shirt",
      "slot": "Camisa",
      "image": "weapons/Armour_Dark_Leather_Shirt.png",
      "blunt": 10.528,
      "cut": 16.544,
      "burn": 0,
      "coverage": 65,
      "weight": 1.9375,
      "value": 6258,
      "grade": "Light",
      "desc": "Camisa de couro escuro tingido. Boa furtividade combinada com proteção leve.",
      "role": "Furtivo / Leve",
      "sources": [
        "Mercadores",
        "Lojas de Couro"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 30%",
        "Braço esquerdo: 30%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Furtivo / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Furtivo / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Furtivo / Leve - General Shop"
        }
      ]
    },
    {
      "id": "dyed_turtleneck",
      "name": "Camisa Comprida Tingida",
      "nameEn": "Dyed Turtleneck",
      "slot": "Camisa",
      "image": "weapons/Armour_Dyed_Turtleneck.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 300,
      "grade": "Clothing",
      "desc": "Camisa Comprida Tingida é um item de camisa de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "hiver_chain_shirt",
      "name": "Camisa de Malha Metálica para Colonos",
      "nameEn": "Hiver Chain Shirt",
      "slot": "Camisa",
      "image": "weapons/Armour_Hiver_Chain_Shirt.png",
      "blunt": 8,
      "cut": 20,
      "burn": 0,
      "coverage": 100,
      "weight": 5.625,
      "value": 8163,
      "grade": "Medium",
      "desc": "Versão Hive da camisa de cota de malha, adaptada para a anatomia única dos Hive.",
      "role": "Anti-Corte / Médio (Hive)",
      "sources": [
        "Hive Village",
        "Lojas Hive"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%"
      ],
      "mapSources": [
        {
          "zone": "Southern Hive",
          "local": "Southern Hive",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio (Hive) - hive gear"
        }
      ]
    },
    {
      "id": "leather_hive_vest",
      "name": "Colete de Couro para Colonos",
      "nameEn": "Leather Hive Vest",
      "slot": "Camisa",
      "image": "weapons/Armour_Leather_Hive_Vest.png",
      "blunt": 8,
      "cut": 14,
      "burn": 0,
      "coverage": 100,
      "weight": 1.5625,
      "value": 2682,
      "grade": "Light",
      "desc": "Colete de Couro para Colonos é um item de camisa de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Leve / Mobilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%"
      ],
      "mapSources": [
        {
          "zone": "Southern Hive",
          "local": "Southern Hive",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - hive gear"
        }
      ]
    },
    {
      "id": "leather_shirt",
      "name": "Camisa de Couro",
      "nameEn": "Leather Shirt",
      "slot": "Camisa",
      "image": "weapons/Armour_Leather_Shirt.png",
      "blunt": 8,
      "cut": 14,
      "burn": 0,
      "coverage": 65,
      "weight": 1.9375,
      "value": 4470,
      "grade": "Light",
      "desc": "Camisa de couro curtido. Boa proteção leve para o torso, favorita de viajantes.",
      "role": "Anti-Corte / Leve",
      "sources": [
        "Lojas de Couro",
        "Mercadores"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 30%",
        "Braço esquerdo: 30%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - General Shop"
        }
      ]
    },
    {
      "id": "leather_turtleneck",
      "name": "Camisa Comprida de Couro",
      "nameEn": "Leather Turtleneck",
      "slot": "Camisa",
      "image": "weapons/Armour_Leather_Turtleneck.png",
      "blunt": 8.98,
      "cut": 14.08,
      "burn": 0,
      "coverage": 95,
      "weight": 2.6875,
      "value": 4470,
      "grade": "Light",
      "desc": "Versão de couro da gola alta. Cobertura excepcional com boa proteção leve.",
      "role": "Anti-Corte / Proteção Alta",
      "sources": [
        "Lojas de Couro",
        "Mercadores"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 90%",
        "Braço esquerdo: 90%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Proteção Alta - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Proteção Alta - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Proteção Alta - General Shop"
        }
      ]
    },
    {
      "id": "leather_vest",
      "name": "Colete de Couro",
      "nameEn": "Leather Vest",
      "slot": "Camisa",
      "image": "weapons/Armour_Leather_Vest.png",
      "blunt": 8,
      "cut": 14,
      "burn": 0,
      "coverage": 70,
      "weight": 1.5,
      "value": 380,
      "grade": "Light",
      "desc": "Colete de couro sem mangas. Menos cobertura mas mais manobral.",
      "role": "Anti-Corte / Leve",
      "sources": [
        "Lojas de Couro",
        "Mercadores"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Leve - General Shop"
        }
      ]
    },
    {
      "id": "martial_artist_bindings",
      "name": "Ataduras de Lutador Marcial",
      "nameEn": "Martial Artist Bindings",
      "slot": "Camisa",
      "image": "weapons/Armour_Martial_Artist_Bindings.png",
      "blunt": 4,
      "cut": 4,
      "burn": 0,
      "coverage": 60,
      "weight": 1,
      "value": 150,
      "grade": "Light",
      "desc": "Ataduras de pano no torso. Proteção mínima com bônus para Artes Marciais.",
      "role": "Artes Marciais / Leve",
      "sources": [
        "Monks",
        "Monastic Shops"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Artes Marciais / Leve - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Artes Marciais / Leve - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Artes Marciais / Leve - Tech Hunters"
        }
      ]
    },
    {
      "id": "rusted_hive_shirt",
      "name": "Camisa Enferrujada para Colonos",
      "nameEn": "Rusted Hive Shirt",
      "slot": "Camisa",
      "image": "weapons/Armour_Rusted_Hive_Shirt.png",
      "blunt": 6,
      "cut": 16,
      "burn": 0,
      "coverage": 100,
      "weight": 5.625,
      "value": 8163,
      "grade": "Medium",
      "desc": "Camisa Enferrujada para Colonos é um item de camisa de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Equilibrado / Proteção",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%"
      ],
      "mapSources": [
        {
          "zone": "Southern Hive",
          "local": "Southern Hive",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - hive gear"
        }
      ]
    },
    {
      "id": "rusty_chain_shirt",
      "name": "Camisa de Malha Metálica Enferrujada",
      "nameEn": "Rusty Chain Shirt",
      "slot": "Camisa",
      "image": "weapons/Armour_Rusty_Chain_Shirt.png",
      "blunt": 6,
      "cut": 16,
      "burn": 0,
      "coverage": 63,
      "weight": 6.75,
      "value": 8163,
      "grade": "Medium",
      "desc": "Camisa de Malha Metálica Enferrujada é um item de camisa de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Equilibrado / Proteção",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 25%",
        "Braço esquerdo: 25%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - Tech Hunters"
        }
      ]
    },
    {
      "id": "rusty_chainmail",
      "name": "Cota de Malha Enferrujada",
      "nameEn": "Rusty Chainmail",
      "slot": "Camisa",
      "image": "weapons/Armour_Rusty_Chainmail.png",
      "blunt": 6,
      "cut": 16,
      "burn": 0,
      "coverage": 100,
      "weight": 10.125,
      "value": 8163,
      "grade": "Medium",
      "desc": "Cota de malha velha e enferrujada. Proteção reduzida, mas barata e acessível.",
      "role": "Orçamento / Médio",
      "sources": [
        "Salteadores",
        "Vendedores Duvidosos"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Orçamento / Médio - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Orçamento / Médio - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Orçamento / Médio - Tech Hunters"
        }
      ]
    },
    {
      "id": "turtleneck",
      "name": "Camisa Comprida",
      "nameEn": "Turtleneck",
      "slot": "Camisa",
      "image": "weapons/Armour_Turtleneck.png",
      "blunt": 1,
      "cut": 1,
      "burn": 0,
      "coverage": 90,
      "weight": 1,
      "value": 300,
      "grade": "Clothing",
      "desc": "Camisa de gola alta. Boa cobertura de pescoço com proteção mínima.",
      "role": "Vestuário",
      "sources": [
        "Lojas Gerais"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Vestuário - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário - General Shop"
        }
      ]
    },
    {
      "id": "white_vest",
      "name": "Colete Branco",
      "nameEn": "White Vest",
      "slot": "Camisa",
      "image": "weapons/Armour_White_Vest.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 0.1,
      "value": 150,
      "grade": "Clothing",
      "desc": "Colete Branco é um item de camisa de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    }
  ],
  "bodyArmour": [
    {
      "id": "ancient_samurai_armour",
      "name": "Armadura de Samurai Antiga",
      "nameEn": "Ancient Samurai Armour",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Ancient_Samurai_Armour.png",
      "blunt": 18,
      "cut": 29,
      "burn": 0,
      "coverage": 75,
      "weight": 17.25,
      "value": 6061,
      "grade": "Heavy",
      "desc": "Armadura do Mundo Antigo em estilo samurai. Proteção alta com cobertura quase total.",
      "role": "Tanque / Elite Antigo",
      "sources": [
        "Ancient Labs",
        "Mundo Antigo"
      ],
      "coverageDetails": [
        "Peito: 90%",
        "Estomago: 70%",
        "Braço direito: 70%",
        "Braço esquerdo: 70%"
      ],
      "mapSources": [
        {
          "zone": "Stobe's Gamble",
          "local": "Lost Armour Store",
          "quality": "Specialist-Masterwork",
          "notes": "Tanque / Elite Antigo - loja antiga"
        },
        {
          "zone": "Leviathan Coast",
          "local": "Lost Armoury (East)",
          "quality": "Specialist-Masterwork",
          "notes": "Tanque / Elite Antigo - armoury antiga"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Antigo - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Antigo - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Antigo - lojas Shek"
        }
      ]
    },
    {
      "id": "armoured_rags",
      "name": "Trapos Blindados",
      "nameEn": "Armoured Rags",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Armoured_Rags.png",
      "blunt": 21,
      "cut": 35,
      "burn": 0,
      "coverage": 68,
      "weight": 15.75,
      "value": 3668,
      "grade": "Medium",
      "desc": "Trapos reforçados com placas de metal. Proteção média excelente disfarçada de roupa velha.",
      "role": "Anti-Corte / Furtivo Médio",
      "sources": [
        "Bandits",
        "Lojas de Armaduras"
      ],
      "coverageDetails": [
        "Peito: 90%",
        "Estomago: 20%",
        "Braço direito: 80%",
        "Braço esquerdo: 80%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Furtivo Médio - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Furtivo Médio - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Furtivo Médio - Tech Hunters"
        }
      ]
    },
    {
      "id": "armoured_rags_colored",
      "name": "Trapos Blindados (coloridos)",
      "nameEn": "Armoured Rags (colored)",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Armoured_Rags_colored.png",
      "blunt": 5,
      "cut": 15,
      "burn": 0,
      "coverage": 68,
      "weight": 15,
      "value": 636,
      "grade": "Medium",
      "desc": "Trapos Blindados (coloridos) é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Equilibrado / Proteção",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "coverageDetails": [
        "Peito: 90%",
        "Estomago: 20%",
        "Braço direito: 80%",
        "Braço esquerdo: 80%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - Tech Hunters"
        }
      ]
    },
    {
      "id": "assassins_rags",
      "name": "Trapos de Assassino",
      "nameEn": "Assassin's Rags",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Assassins_Rags.png",
      "blunt": 11.2,
      "cut": 17.6,
      "burn": 0,
      "coverage": 50,
      "weight": 2.65,
      "value": 2980,
      "grade": "Light",
      "desc": "Trapos reforçados de assassinos. Boa proteção leve com excelente bônus de furtividade.",
      "role": "Furtivo / Anti-Corte",
      "sources": [
        "Assassins",
        "Lojas Negras"
      ],
      "coverageDetails": [
        "Cabeça: 25%",
        "Peito: 25%",
        "Estomago: 50%",
        "Braço direito: 100%"
      ],
      "mapSources": [
        {
          "zone": "Ashlands",
          "local": "Ashland Dome III",
          "quality": "Masterwork",
          "notes": "Furtivo / Anti-Corte - ancient safe no topo"
        }
      ]
    },
    {
      "id": "black_plate_jacket",
      "name": "Jaqueta de Placa Preta",
      "nameEn": "Black Plate Jacket",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Black_Plate_Jacket.png",
      "blunt": 14,
      "cut": 24,
      "burn": 0,
      "coverage": 100,
      "weight": 5.625,
      "value": 4273,
      "grade": "Medium",
      "desc": "Jaqueta de placas metálicas enegrecidas. Boa proteção com estética intimidante.",
      "role": "Anti-Corte / Médio",
      "sources": [
        "Black Dragon",
        "Lojas de Armaduras"
      ],
      "weather": [
        "Ácido: 40%"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%"
      ],
      "mapSources": [
        {
          "zone": "Stobe's Gamble",
          "local": "Lost Armour Store",
          "quality": "Masterwork",
          "notes": "Anti-Corte / Médio - loja antiga"
        },
        {
          "zone": "Border Zone",
          "local": "Tower of Ninjas",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - Black Dragon Ninjas"
        }
      ]
    },
    {
      "id": "black_rag_shirt",
      "name": "Camisa de Trapos Preta",
      "nameEn": "Black Rag Shirt",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Black_Rag_Shirt.png",
      "blunt": 1.2,
      "cut": 1.6,
      "burn": 0,
      "coverage": 43,
      "weight": 1,
      "value": 393,
      "grade": "Clothing",
      "desc": "Camisa de Trapos Preta é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "coverageDetails": [
        "Cabeça: 25%",
        "Peito: 10%",
        "Braço direito: 95%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "conscript_leather_armour",
      "name": "Armadura de Couro de Conscrito",
      "nameEn": "Conscript Leather Armour",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Conscript_Leather_Armour.png",
      "blunt": 16,
      "cut": 26,
      "burn": 0,
      "coverage": 83,
      "weight": 4.75,
      "value": 2136,
      "grade": "Medium",
      "desc": "Armadura padrão dos recrutas do exército. Boa proteção custo-benefício.",
      "role": "Soldado / Médio",
      "sources": [
        "United Cities",
        "Military Shops"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 70%",
        "Braço direito: 80%",
        "Braço esquerdo: 80%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Soldado / Médio - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Soldado / Médio - lojas do deserto"
        }
      ]
    },
    {
      "id": "crab_armour",
      "name": "Armadura de Caranguejo",
      "nameEn": "Crab Armour",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Crab_Armour.png",
      "blunt": 28,
      "cut": 44,
      "burn": 50,
      "coverage": 95,
      "weight": 21.5,
      "value": 4848,
      "grade": "Heavy",
      "desc": "A melhor armadura corporal do jogo. Feita com placas de caranguejo, com resistência máxima a ácido e fogo.",
      "role": "Tanque Máximo / Lenda",
      "sources": [
        "Crab Raiders",
        "Sur Região"
      ],
      "weather": [
        "Ácido: 50%",
        "Queimadura: 50%"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 90%",
        "Braço esquerdo: 90%"
      ],
      "mapSources": [
        {
          "zone": "The Pits East",
          "local": "Crab Town",
          "quality": "Blueprint/loja",
          "notes": "Tanque Máximo / Lenda - Crab Raiders"
        }
      ]
    },
    {
      "id": "drifters_leather_jacket",
      "name": "Jaqueta de Couro de Retirante",
      "nameEn": "Drifter's Leather Jacket",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Drifters_Leather_Jacket.png",
      "blunt": 14,
      "cut": 19,
      "burn": 0,
      "coverage": 90,
      "weight": 3.5,
      "value": 4470,
      "grade": "Light",
      "desc": "Jaqueta de couro grossa do viajante. Boa cobertura e proteção balanceada para iniciantes.",
      "role": "Explorador / Leve",
      "sources": [
        "Mercadores",
        "Lojas de Couro",
        "United Cities"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - lojas do deserto"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - General Shop"
        }
      ]
    },
    {
      "id": "dustcoat",
      "name": "Guarda-pó",
      "nameEn": "Dustcoat",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Dustcoat.png",
      "blunt": 12.6,
      "cut": 19.8,
      "burn": 80,
      "coverage": 78,
      "weight": 7.4375,
      "value": 2980,
      "grade": "Light",
      "desc": "Casaco longo para ambientes ácidos e quentes. 80% de resistência a ácido e queimadura.",
      "role": "Anti-Ácido / Anti-Fogo",
      "sources": [
        "Dustcoat Shops",
        "Mercadores"
      ],
      "weather": [
        "Ácido: 80%",
        "Queimadura: 80%"
      ],
      "coverageDetails": [
        "Cabeça: 25%",
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%",
        "Perna direita: 60%",
        "Perna esquerda: 60%"
      ],
      "mapSources": [
        {
          "zone": "Southern Hive",
          "local": "Southern Hive",
          "quality": "Masterwork",
          "notes": "Anti-Ácido / Anti-Fogo - locked safe perto da queen"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Ácido / Anti-Fogo - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Ácido / Anti-Fogo - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Ácido / Anti-Fogo - General Shop"
        }
      ]
    },
    {
      "id": "dyed_rag_shirt",
      "name": "Camisa de Trapo Tingida",
      "nameEn": "Dyed Rag Shirt",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Dyed_Rag_Shirt.png",
      "blunt": 1.2,
      "cut": 1.6,
      "burn": 0,
      "coverage": 48,
      "weight": 1,
      "value": 393,
      "grade": "Clothing",
      "desc": "Camisa de Trapo Tingida é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "coverageDetails": [
        "Cabeça: 40%",
        "Peito: 10%",
        "Braço direito: 95%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "dyed_robes",
      "name": "Túnica Tingida",
      "nameEn": "Dyed Robes",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Dyed_Robes.png",
      "blunt": 1.2,
      "cut": 1.6,
      "burn": 0,
      "coverage": 100,
      "weight": 2.25,
      "value": 393,
      "grade": "Clothing",
      "desc": "Túnica Tingida é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "empire_samurai_armour",
      "name": "Armadura de Samurai Imperial",
      "nameEn": "Empire Samurai Armour",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Empire_Samurai_Armour.png",
      "blunt": 26,
      "cut": 39,
      "burn": 0,
      "coverage": 89,
      "weight": 20.25,
      "value": 6061,
      "grade": "Heavy",
      "desc": "Armadura pesada do Sacro Império. Proteção máxima para guerreiros de elite.",
      "role": "Tanque / Elite Imperial",
      "sources": [
        "Holy Nation",
        "Holy Paladins"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 85%",
        "Braço direito: 85%",
        "Braço esquerdo: 85%"
      ],
      "mapSources": [
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Imperial - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Imperial - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Imperial - lojas Shek"
        },
        {
          "zone": "Okran's Pride",
          "local": "Blister Hill",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Imperial - lojas e tropas da Nacao Sagrada"
        },
        {
          "zone": "Okran's Gulf",
          "local": "Stack",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Imperial - lojas e tropas da Nacao Sagrada"
        }
      ]
    },
    {
      "id": "gi",
      "name": "Gi",
      "nameEn": "Gi",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Gi.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 200,
      "grade": "Clothing",
      "desc": "Gi é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "hack_stopper_jacket",
      "name": "Jaqueta Anticortes",
      "nameEn": "Hack Stopper Jacket",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Hack_Stopper_Jacket.png",
      "blunt": 12,
      "cut": 17,
      "burn": 0,
      "coverage": 100,
      "weight": 5.625,
      "value": 2492,
      "grade": "Medium",
      "desc": "Jaqueta Anticortes é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Equilibrado / Proteção",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - Tech Hunters"
        }
      ]
    },
    {
      "id": "heart_protector",
      "name": "Protetor de Coração",
      "nameEn": "Heart Protector",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Heart_Protector.png",
      "blunt": 16,
      "cut": 32,
      "burn": 0,
      "coverage": 50,
      "weight": 3.75,
      "value": 4621,
      "grade": "Light",
      "desc": "Placa peitoral focada. Alta proteção no peito, mas deixa o resto do corpo exposto.",
      "role": "Proteção Vital / Leve",
      "sources": [
        "Lojas de Armaduras",
        "Holy Nation"
      ],
      "coverageDetails": [
        "Peito: 50%"
      ],
      "mapSources": [
        {
          "zone": "Okran's Pride",
          "local": "Blister Hill",
          "quality": "Standard-High",
          "notes": "Proteção Vital / Leve - lojas e tropas da Nacao Sagrada"
        },
        {
          "zone": "Okran's Gulf",
          "local": "Stack",
          "quality": "Standard-High",
          "notes": "Proteção Vital / Leve - lojas e tropas da Nacao Sagrada"
        }
      ]
    },
    {
      "id": "hive_prisoner_shackles",
      "name": "Grilhões de Prisioneiro da Colônia",
      "nameEn": "Hive Prisoner Shackles",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Hive_Prisoner_Shackles.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 20,
      "value": 0,
      "grade": "Clothing",
      "desc": "Grilhões usados nos prisioneiros Hive. Sem proteção e penalidade de movimento.",
      "role": "Prisão",
      "sources": [
        "Encontrado em prisioneiros Hive"
      ],
      "mapSources": [
        {
          "zone": "Southern Hive",
          "local": "Southern Hive",
          "quality": "Comum",
          "notes": "Prisão - hive gear"
        }
      ]
    },
    {
      "id": "holy_chest_plate",
      "name": "Placa Peitoral Sagrada",
      "nameEn": "Holy Chest Plate",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Holy_Chest_Plate.png",
      "blunt": 22.4,
      "cut": 39,
      "burn": 0,
      "coverage": 55,
      "weight": 19,
      "value": 6061,
      "grade": "Heavy",
      "desc": "Peitoral abençoado da Holy Nation. Alta proteção com símbolo sagrado gravado.",
      "role": "Tanque / Holy Nation",
      "sources": [
        "Holy Nation",
        "Holy Church"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 25%",
        "Braço esquerdo: 25%",
        "Perna direita: 40%",
        "Perna esquerda: 40%"
      ],
      "mapSources": [
        {
          "zone": "Okran's Pride",
          "local": "Blister Hill",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Holy Nation - lojas e tropas da Nacao Sagrada"
        },
        {
          "zone": "Okran's Gulf",
          "local": "Stack",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Holy Nation - lojas e tropas da Nacao Sagrada"
        }
      ]
    },
    {
      "id": "holy_servant_rags",
      "name": "Trapos de Serviçal Sagrado",
      "nameEn": "Holy Servant Rags",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Holy_Servant_Rags.png",
      "blunt": 1.2,
      "cut": 1.6,
      "burn": 0,
      "coverage": 43,
      "weight": 1,
      "value": 393,
      "grade": "Clothing",
      "desc": "Trapos de Serviçal Sagrado é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "coverageDetails": [
        "Cabeça: 25%",
        "Peito: 10%",
        "Braço direito: 95%"
      ],
      "mapSources": [
        {
          "zone": "Okran's Pride",
          "local": "Blister Hill",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas e tropas da Nacao Sagrada"
        },
        {
          "zone": "Okran's Gulf",
          "local": "Stack",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas e tropas da Nacao Sagrada"
        }
      ]
    },
    {
      "id": "human_skin",
      "name": "Pele Humana",
      "nameEn": "Human Skin",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Human_Skin.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 100,
      "grade": "Clothing",
      "desc": "Pele Humana é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "mapSources": [
        {
          "zone": "Sonorous Dark",
          "local": "Skinhouse HQ",
          "quality": "Facção",
          "notes": "Vestuário / Utilidade - Skin Bandits"
        }
      ]
    },
    {
      "id": "human_skin_suit",
      "name": "Traje de Pele Humana",
      "nameEn": "Human Skin Suit",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Human_Skin_Suit.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 100,
      "grade": "Clothing",
      "desc": "Traje de Pele Humana é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "mapSources": [
        {
          "zone": "Sonorous Dark",
          "local": "Skinhouse HQ",
          "quality": "Facção",
          "notes": "Vestuário / Utilidade - Skin Bandits"
        }
      ]
    },
    {
      "id": "longcoat",
      "name": "Casaco Longo",
      "nameEn": "Longcoat",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Longcoat.png",
      "blunt": 11,
      "cut": 17,
      "burn": 0,
      "coverage": 78,
      "weight": 7.4375,
      "value": 2980,
      "grade": "Light",
      "desc": "Casaco comprido de couro. Cobertura alta com proteção ácida de 70%.",
      "role": "Anti-Ácido / Explorador",
      "sources": [
        "Mercadores",
        "Lojas de Couro"
      ],
      "weather": [
        "Ácido: 70%"
      ],
      "coverageDetails": [
        "Cabeça: 25%",
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%",
        "Perna direita: 60%",
        "Perna esquerda: 60%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Ácido / Explorador - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Ácido / Explorador - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Ácido / Explorador - General Shop"
        }
      ]
    },
    {
      "id": "mercenary_leather_armour",
      "name": "Armadura de Couro do Mercenário",
      "nameEn": "Mercenary Leather Armour",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Mercenary_Leather_Armour.png",
      "blunt": 16,
      "cut": 24,
      "burn": 0,
      "coverage": 83,
      "weight": 4.75,
      "value": 2848,
      "grade": "Medium",
      "desc": "Armadura leve de mercenário com proteção balanceada para combates variados.",
      "role": "Mercenário / Versátil",
      "sources": [
        "Mercenários",
        "Lojas de Armaduras"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 70%",
        "Braço direito: 80%",
        "Braço esquerdo: 80%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Mercenário / Versátil - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Mercenário / Versátil - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Mercenário / Versátil - Tech Hunters"
        }
      ]
    },
    {
      "id": "mercenary_plate",
      "name": "Placas de Mercenário",
      "nameEn": "Mercenary Plate",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Mercenary_Plate.png",
      "blunt": 21,
      "cut": 32,
      "burn": 0,
      "coverage": 88,
      "weight": 20,
      "value": 6061,
      "grade": "Heavy",
      "desc": "Armadura de placas mercenária. Proteção pesada sem fidelidade a nenhuma facção.",
      "role": "Tanque / Mercenário",
      "sources": [
        "Mercenários",
        "Lojas de Armaduras Pesadas"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 70%",
        "Braço direito: 90%",
        "Braço esquerdo: 90%"
      ],
      "mapSources": [
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Mercenário - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Mercenário - lojas de armaduras"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Mercenário - gear de alto nivel"
        }
      ]
    },
    {
      "id": "monk_robe",
      "name": "Túnica de Monge",
      "nameEn": "Monk Robe",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Monk_Robe.png",
      "blunt": 1.2,
      "cut": 1.6,
      "burn": 0,
      "coverage": 100,
      "weight": 2.25,
      "value": 393,
      "grade": "Clothing",
      "desc": "Hábito comprido dos monges budistas. Cobertura total com proteção simbólica.",
      "role": "Artes Marciais / Monge",
      "sources": [
        "Monks",
        "Monastic Shops"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Artes Marciais / Monge - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Artes Marciais / Monge - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Artes Marciais / Monge - Tech Hunters"
        }
      ]
    },
    {
      "id": "ninja_gi",
      "name": "Gi de Ninja",
      "nameEn": "Ninja Gi",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Ninja_Gi.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 200,
      "grade": "Clothing",
      "desc": "Gi de Ninja é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "ninja_rags",
      "name": "Trapos de Ninja",
      "nameEn": "Ninja Rags",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Ninja_Rags.png",
      "blunt": 11,
      "cut": 17,
      "burn": 0,
      "coverage": 74,
      "weight": 5.25,
      "value": 2980,
      "grade": "Light",
      "desc": "Traje ninja leve e escuro. Bônus de furtividade com proteção leve.",
      "role": "Furtivo / Assassino",
      "sources": [
        "Ninjas",
        "Lojas Negras"
      ],
      "coverageDetails": [
        "Cabeça: 50%",
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 60%",
        "Braço esquerdo: 60%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Tower of Ninjas",
          "quality": "Standard-High",
          "notes": "Furtivo / Assassino - Black Dragon Ninjas"
        }
      ]
    },
    {
      "id": "nobles_robe",
      "name": "Túnica de Nobre",
      "nameEn": "Noble's Robe",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Nobles_Robe.png",
      "blunt": 1.2,
      "cut": 1.6,
      "burn": 0,
      "coverage": 100,
      "weight": 2.25,
      "value": 393,
      "grade": "Clothing",
      "desc": "Robe luxuoso de tecido nobre. Sem proteção real, mas impressiona socialmente.",
      "role": "Diplomacia / Estética",
      "sources": [
        "United Cities",
        "Noble Shops"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Diplomacia / Estética - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Diplomacia / Estética - lojas do deserto"
        }
      ]
    },
    {
      "id": "plate_jacket",
      "name": "Jaqueta com Placas",
      "nameEn": "Plate Jacket",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Plate_Jacket.png",
      "blunt": 14,
      "cut": 24,
      "burn": 0,
      "coverage": 100,
      "weight": 5.625,
      "value": 3917,
      "grade": "Medium",
      "desc": "Jaqueta com placas de metal costuradas. Proteção média sólida para combatentes.",
      "role": "Anti-Corte / Médio",
      "sources": [
        "Lojas de Armaduras",
        "Shek Kingdom"
      ],
      "weather": [
        "Ácido: 40%"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%"
      ],
      "mapSources": [
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas Shek"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas Shek"
        }
      ]
    },
    {
      "id": "rag_shirt",
      "name": "Camisa de Trapos",
      "nameEn": "Rag Shirt",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Rag_Shirt.png",
      "blunt": 1.2,
      "cut": 1.6,
      "burn": 0,
      "coverage": 48,
      "weight": 1,
      "value": 393,
      "grade": "Clothing",
      "desc": "Camisa rasgada de sobrevivente. A mais básica das coberturas corporais.",
      "role": "Início de Jogo",
      "sources": [
        "Item inicial",
        "Encontrado por aí"
      ],
      "coverageDetails": [
        "Cabeça: 40%",
        "Peito: 10%",
        "Braço direito: 95%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Início de Jogo - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Início de Jogo - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Início de Jogo - Tech Hunters"
        }
      ]
    },
    {
      "id": "samurai_armour",
      "name": "Armadura de Samurai",
      "nameEn": "Samurai Armour",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Samurai_Armour.png",
      "blunt": 26,
      "cut": 40,
      "burn": 0,
      "coverage": 89,
      "weight": 20.25,
      "value": 6061,
      "grade": "Heavy",
      "desc": "A armadura samurai clássica. Cobertura total e proteção de alto nível para guerreiros lendários.",
      "role": "Tanque / Elite Samurai",
      "sources": [
        "Shek Kingdom",
        "Lojas Samurai Elite"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 85%",
        "Braço direito: 85%",
        "Braço esquerdo: 85%"
      ],
      "mapSources": [
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Samurai - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Samurai - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Samurai - lojas Shek"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Samurai - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Samurai - lojas do deserto"
        }
      ]
    },
    {
      "id": "sleeveless_dustcoat",
      "name": "Guarda-pó sem Mangas",
      "nameEn": "Sleeveless Dustcoat",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Sleeveless_Dustcoat.png",
      "blunt": 12,
      "cut": 19,
      "burn": 60,
      "coverage": 69,
      "weight": 4.9375,
      "value": 2980,
      "grade": "Light",
      "desc": "Guarda-pó sem Mangas é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Leve / Mobilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "weather": [
        "Ácido: 60%",
        "Queimadura: 60%"
      ],
      "coverageDetails": [
        "Cabeça: 25%",
        "Peito: 100%",
        "Estomago: 100%",
        "Perna direita: 60%",
        "Perna esquerda: 60%"
      ],
      "mapSources": [
        {
          "zone": "Southern Hive",
          "local": "Southern Hive",
          "quality": "Masterwork",
          "notes": "Leve / Mobilidade - locked safe perto da queen"
        }
      ]
    },
    {
      "id": "sleeveless_longcoat",
      "name": "Casaco Longo sem Mangas",
      "nameEn": "Sleeveless Longcoat",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Sleeveless_Longcoat.png",
      "blunt": 11,
      "cut": 17,
      "burn": 0,
      "coverage": 80,
      "weight": 4.625,
      "value": 2980,
      "grade": "Light",
      "desc": "Casaco Longo sem Mangas é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Leve / Mobilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "weather": [
        "Ácido: 60%"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Perna direita: 60%",
        "Perna esquerda: 60%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "swamp_ninja_rags",
      "name": "Trapos de Ninja do Pântano",
      "nameEn": "Swamp Ninja Rags",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Swamp_Ninja_Rags.png",
      "blunt": 5,
      "cut": 8,
      "burn": 0,
      "coverage": 78,
      "weight": 5.4375,
      "value": 834,
      "grade": "Light",
      "desc": "Trapos de Ninja do Pântano é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Leve / Mobilidade",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "weather": [
        "Tempestades de poeira: 20%",
        "Gás: 20%"
      ],
      "coverageDetails": [
        "Cabeça: 50%",
        "Peito: 90%",
        "Estomago: 90%",
        "Braço direito: 80%",
        "Braço esquerdo: 80%"
      ],
      "mapSources": [
        {
          "zone": "The Swamp",
          "local": "Shark",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - lojas e faccoes do pantano"
        },
        {
          "zone": "The Swamp",
          "local": "Swamp Ninja Base",
          "quality": "Standard-High",
          "notes": "Leve / Mobilidade - Swamp Ninjas"
        }
      ]
    },
    {
      "id": "traders_leathers",
      "name": "Couros de Comerciante",
      "nameEn": "Trader's Leathers",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Traders_Leathers.png",
      "blunt": 11,
      "cut": 17,
      "burn": 0,
      "coverage": 65,
      "weight": 3.875,
      "value": 2980,
      "grade": "Light",
      "desc": "Roupa de couro do mercador viajante. Balanceada para longas jornadas.",
      "role": "Explorador / Versátil",
      "sources": [
        "Mercadores",
        "Lojas de Couro"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 50%",
        "Braço esquerdo: 10%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Explorador / Versátil - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Explorador / Versátil - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Explorador / Versátil - General Shop"
        }
      ]
    },
    {
      "id": "unholy_chest_plate",
      "name": "Placa Peitoral Profana",
      "nameEn": "Unholy Chest Plate",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_Unholy_Chest_Plate.png",
      "blunt": 22.4,
      "cut": 39,
      "burn": 0,
      "coverage": 55,
      "weight": 19,
      "value": 6061,
      "grade": "Heavy",
      "desc": "Peitoral profano com runes de poder sombrio. Mesmas estatísticas do sagrado, mas de origem diferente.",
      "role": "Tanque / Facções Sombrias",
      "sources": [
        "Dark Factions",
        "Lojas Sombrias"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 25%",
        "Braço esquerdo: 25%",
        "Perna direita: 40%",
        "Perna esquerda: 40%"
      ],
      "mapSources": [
        {
          "zone": "Okran's Pride",
          "local": "Blister Hill",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Facções Sombrias - lojas e tropas da Nacao Sagrada"
        },
        {
          "zone": "Okran's Gulf",
          "local": "Stack",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Facções Sombrias - lojas e tropas da Nacao Sagrada"
        }
      ]
    },
    {
      "id": "white_plate_jacket",
      "name": "Jaqueta de Placas Brancas",
      "nameEn": "White Plate Jacket",
      "slot": "Armadura Corporal",
      "image": "weapons/Armour_White_Plate_Jacket.png",
      "blunt": 14,
      "cut": 24,
      "burn": 0,
      "coverage": 100,
      "weight": 5.625,
      "value": 4273,
      "grade": "Medium",
      "desc": "Jaqueta de Placas Brancas é um item de armadura corporal de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Equilibrado / Proteção",
      "sources": [
        "Lojas de armaduras",
        "Facções",
        "Blueprints"
      ],
      "weather": [
        "Ácido: 40%"
      ],
      "coverageDetails": [
        "Peito: 100%",
        "Estomago: 100%",
        "Braço direito: 100%",
        "Braço esquerdo: 100%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - Tech Hunters"
        }
      ]
    }
  ],
  "legwear": [
    {
      "id": "ancient_samurai_legplates",
      "name": "Perneiras Blindadas de Samurai Antigas",
      "nameEn": "Ancient Samurai Legplates",
      "slot": "Calça",
      "image": "weapons/Armour_Ancient_Samurai_Legplates.png",
      "blunt": 18,
      "cut": 32,
      "burn": 0,
      "coverage": 83,
      "weight": 12.5,
      "value": 3030,
      "grade": "Heavy",
      "desc": "Placas de perna do Mundo Antigo. Proteção elevada com estilo clássico ancestral.",
      "role": "Tanque / Elite Antigo",
      "sources": [
        "Ancient Labs",
        "Mundo Antigo"
      ],
      "coverageDetails": [
        "Estomago: 50%",
        "Perna direita: 100%",
        "Perna esquerda: 100%"
      ],
      "mapSources": [
        {
          "zone": "Stobe's Gamble",
          "local": "Lost Armour Store",
          "quality": "Specialist-Masterwork",
          "notes": "Tanque / Elite Antigo - loja antiga"
        },
        {
          "zone": "Leviathan Coast",
          "local": "Lost Armoury (East)",
          "quality": "Specialist-Masterwork",
          "notes": "Tanque / Elite Antigo - armoury antiga"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Antigo - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Antigo - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Antigo - lojas Shek"
        }
      ]
    },
    {
      "id": "armoured_rag_skirt",
      "name": "Camisa de Trapos Blindada",
      "nameEn": "Armoured Rag Skirt",
      "slot": "Calça",
      "image": "weapons/Armour_Armoured_Rag_Skirt.png",
      "blunt": 24,
      "cut": 39,
      "burn": 0,
      "coverage": 60,
      "weight": 6,
      "value": 2822,
      "grade": "Medium",
      "desc": "Saia assimétrica de trapos blindados. Boa proteção média com estética única.",
      "role": "Anti-Corte / Médio",
      "sources": [
        "Bandits",
        "Lojas de Armaduras"
      ],
      "coverageDetails": [
        "Perna direita: 60%",
        "Perna esquerda: 60%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - Tech Hunters"
        }
      ]
    },
    {
      "id": "armoured_rag_skirt_colored",
      "name": "Camisa de Trapos Blindada (colorida)",
      "nameEn": "Armoured Rag Skirt (colored)",
      "slot": "Calças",
      "image": "weapons/Armour_Armoured_Rag_Skirt_colored.png",
      "blunt": 24,
      "cut": 39,
      "burn": 0,
      "coverage": 60,
      "weight": 6,
      "value": 2822,
      "grade": "Medium",
      "desc": "Camisa de Trapos Blindada (colorida) é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Equilibrado / Proteção",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "coverageDetails": [
        "Perna direita: 60%",
        "Perna esquerda: 60%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Standard-High",
          "notes": "Equilibrado / Proteção - Tech Hunters"
        }
      ]
    },
    {
      "id": "cargo_pants",
      "name": "Calças Cargo",
      "nameEn": "Cargopants",
      "slot": "Calça",
      "image": "weapons/Armour_Cargopants.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 0,
      "value": 50,
      "grade": "Clothing",
      "desc": "Calça cargo simples. Sem proteção mas com muitos bolsos.",
      "role": "Vestuário",
      "sources": [
        "Lojas Gerais",
        "Vendedores"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Vestuário - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário - General Shop"
        }
      ]
    },
    {
      "id": "cargopants_colored",
      "name": "Calças Cargo (coloridas)",
      "nameEn": "Cargopants (colored)",
      "slot": "Calças",
      "image": "weapons/Armour_Cargopants_colored.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 50,
      "grade": "Clothing",
      "desc": "Calças Cargo (coloridas) é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "cargopants_padded",
      "name": "Cargopants (padded)",
      "nameEn": "Cargopants (padded)",
      "slot": "Calça",
      "image": "weapons/Armour_Cargopants_padded.png",
      "blunt": 16,
      "cut": 3,
      "burn": 0,
      "coverage": 100,
      "weight": 1,
      "value": 820,
      "grade": "Light",
      "desc": "Calça cargo com acolchoamento interno. Boa absorção de contusão para as pernas.",
      "role": "Anti-Contusão / Leve",
      "sources": [
        "Lojas de Armaduras",
        "United Cities"
      ],
      "coverageDetails": [
        "Perna direita: 100%",
        "Perna esquerda: 100%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Contusão / Leve - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Contusão / Leve - lojas do deserto"
        }
      ]
    },
    {
      "id": "cargopants_reinforced",
      "name": "Cargopants (reinforced)",
      "nameEn": "Cargopants (reinforced)",
      "slot": "Calça",
      "image": "weapons/Armour_Cargopants_reinforced.png",
      "blunt": 15,
      "cut": 17,
      "burn": 0,
      "coverage": 100,
      "weight": 2.5,
      "value": 1043,
      "grade": "Light",
      "desc": "Calça cargo com reforços metálicos. Proteção balanceada para corte e contusão.",
      "role": "Versátil / Leve",
      "sources": [
        "Lojas de Armaduras",
        "United Cities"
      ],
      "coverageDetails": [
        "Perna direita: 100%",
        "Perna esquerda: 100%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Versátil / Leve - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Versátil / Leve - lojas do deserto"
        }
      ]
    },
    {
      "id": "cargopants_sneaky_chain",
      "name": "Cargopants (sneaky chain)",
      "nameEn": "Cargopants (sneaky chain)",
      "slot": "Calças",
      "image": "weapons/Armour_Cargopants_sneaky_chain.png",
      "blunt": 8,
      "cut": 23,
      "burn": 0,
      "coverage": 100,
      "weight": 9,
      "value": 1582,
      "grade": "Clothing",
      "desc": "Cargopants (sneaky chain) é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "coverageDetails": [
        "Perna direita: 100%",
        "Perna esquerda: 100%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "crab_trousers",
      "name": "Calças de Caranguejo",
      "nameEn": "Crab Trousers",
      "slot": "Calça",
      "image": "weapons/Armour_Crab_Trousers.png",
      "blunt": 21,
      "cut": 36,
      "burn": 50,
      "coverage": 95,
      "weight": 9.5,
      "value": 2424,
      "grade": "Heavy",
      "desc": "Calças feitas com couraça de caranguejo. Proteção máxima com resistência a ácido e fogo.",
      "role": "Tanque Máximo / Pesado",
      "sources": [
        "Crab Raiders",
        "Sur Região"
      ],
      "coverageDetails": [
        "Perna direita: 95%",
        "Perna esquerda: 95%"
      ],
      "mapSources": [
        {
          "zone": "The Pits East",
          "local": "Crab Town",
          "quality": "Blueprint/loja",
          "notes": "Tanque Máximo / Pesado - Crab Raiders"
        }
      ]
    },
    {
      "id": "drifters_leather_pants",
      "name": "Calças de Couro de Retirante",
      "nameEn": "Drifter's Leather Pants",
      "slot": "Calça",
      "image": "weapons/Armour_Drifters_Leather_Pants.png",
      "blunt": 19,
      "cut": 17,
      "burn": 0,
      "coverage": 90,
      "weight": 2.25,
      "value": 596,
      "grade": "Light",
      "desc": "Calça de couro do viajante com reforço nas áreas vitais. Popular entre aventureiros.",
      "role": "Explorador / Anti-Contusão",
      "sources": [
        "Mercadores",
        "Lojas de Couro"
      ],
      "weather": [
        "Ácido: 10%"
      ],
      "coverageDetails": [
        "Perna direita: 90%",
        "Perna esquerda: 90%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Explorador / Anti-Contusão - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Explorador / Anti-Contusão - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Explorador / Anti-Contusão - General Shop"
        }
      ]
    },
    {
      "id": "dyed_trousers",
      "name": "Calças Tingidas",
      "nameEn": "Dyed Trousers",
      "slot": "Calças",
      "image": "weapons/Armour_Dyed_Trousers.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 50,
      "grade": "Clothing",
      "desc": "Calças Tingidas é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "gi_pants",
      "name": "Calças Gi",
      "nameEn": "Gi Pants",
      "slot": "Calça",
      "image": "weapons/Armour_Gi_Pants.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 50,
      "grade": "Clothing",
      "desc": "Calça de uniforme de artes marciais. Sem proteção, liberdade de movimento total.",
      "role": "Artes Marciais",
      "sources": [
        "Monks",
        "Monastic Shops"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Artes Marciais - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Artes Marciais - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Artes Marciais - Tech Hunters"
        }
      ]
    },
    {
      "id": "hack_stopper_pants",
      "name": "Calças Anticortes",
      "nameEn": "Hack Stopper Pants",
      "slot": "Calça",
      "image": "weapons/Armour_Hack_Stopper_Pants.png",
      "blunt": 14,
      "cut": 19,
      "burn": 0,
      "coverage": 70,
      "weight": 2.625,
      "value": 1246,
      "grade": "Medium",
      "desc": "Calça anti-corte de alta resistência. Protege 100% das pernas de ataques de lâmina.",
      "role": "Anti-Corte / Tanque Médio",
      "sources": [
        "Lojas de Armaduras",
        "United Cities"
      ],
      "coverageDetails": [
        "Estomago: 10%",
        "Perna direita: 100%",
        "Perna esquerda: 100%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Tanque Médio - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Tanque Médio - lojas do deserto"
        }
      ]
    },
    {
      "id": "halfpants_colored",
      "name": "Calças Curtas (coloridas)",
      "nameEn": "Halfpants (colored)",
      "slot": "Calças",
      "image": "weapons/Armour_Halfpants_colored.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 50,
      "grade": "Clothing",
      "desc": "Calças Curtas (coloridas) é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "halfpants_padded",
      "name": "Halfpants (padded)",
      "nameEn": "Halfpants (padded)",
      "slot": "Calças",
      "image": "weapons/Armour_Halfpants_padded.png",
      "blunt": 16,
      "cut": 3,
      "burn": 0,
      "coverage": 100,
      "weight": 1,
      "value": 820,
      "grade": "Clothing",
      "desc": "Halfpants (padded) é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "coverageDetails": [
        "Perna direita: 100%",
        "Perna esquerda: 100%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "halfpants_ragged",
      "name": "Calças Curtas (esfarrapadas)",
      "nameEn": "Halfpants (ragged)",
      "slot": "Calças",
      "image": "weapons/Armour_Halfpants_ragged.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 50,
      "grade": "Clothing",
      "desc": "Calças Curtas (esfarrapadas) é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "halfpants_reinforced",
      "name": "Halfpants (reinforced)",
      "nameEn": "Halfpants (reinforced)",
      "slot": "Calças",
      "image": "weapons/Armour_Halfpants_reinforced.png",
      "blunt": 15,
      "cut": 17,
      "burn": 0,
      "coverage": 100,
      "weight": 2.5,
      "value": 1043,
      "grade": "Clothing",
      "desc": "Halfpants (reinforced) é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "coverageDetails": [
        "Perna direita: 100%",
        "Perna esquerda: 100%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "halfpants_sneaky_chain",
      "name": "Halfpants (sneaky chain)",
      "nameEn": "Halfpants (sneaky chain)",
      "slot": "Calças",
      "image": "weapons/Armour_Halfpants_sneaky_chain.png",
      "blunt": 8,
      "cut": 23,
      "burn": 0,
      "coverage": 100,
      "weight": 9,
      "value": 1582,
      "grade": "Clothing",
      "desc": "Halfpants (sneaky chain) é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "coverageDetails": [
        "Perna direita: 100%",
        "Perna esquerda: 100%"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "monk_pants",
      "name": "Calças de Monge",
      "nameEn": "Monk Pants",
      "slot": "Calças",
      "image": "weapons/Armour_Monk_Pants.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 50,
      "grade": "Clothing",
      "desc": "Calças de Monge é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "ninja_pants",
      "name": "Calças de Ninja",
      "nameEn": "Ninja Pants",
      "slot": "Calça",
      "image": "weapons/Armour_Ninja_Pants.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 50,
      "grade": "Clothing",
      "desc": "Calça ninja preta leve. Bônus de furtividade total sem proteção.",
      "role": "Furtivo",
      "sources": [
        "Ninjas",
        "Lojas Negras"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Tower of Ninjas",
          "quality": "Comum",
          "notes": "Furtivo - Black Dragon Ninjas"
        }
      ]
    },
    {
      "id": "nobles_trousers",
      "name": "Calças de Nobre",
      "nameEn": "Noble's Trousers",
      "slot": "Calças",
      "image": "weapons/Armour_Nobles_Trousers.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 900,
      "grade": "Clothing",
      "desc": "Calças de Nobre é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        }
      ]
    },
    {
      "id": "plated_drifters_leather_pants",
      "name": "Calças de Couro de Retirante com Placas",
      "nameEn": "Plated Drifter's Leather Pants",
      "slot": "Calça",
      "image": "weapons/Armour_Plated_Drifters_Leather_Pants.png",
      "blunt": 18,
      "cut": 26,
      "burn": 0,
      "coverage": 90,
      "weight": 8.1,
      "value": 1904,
      "grade": "Medium",
      "desc": "Calça de couro reforçada com placas metálicas. Ótimo equilíbrio entre proteção e mobilidade.",
      "role": "Versátil / Médio",
      "sources": [
        "Mercadores",
        "Lojas de Armaduras"
      ],
      "weather": [
        "Ácido: 10%"
      ],
      "coverageDetails": [
        "Perna direita: 90%",
        "Perna esquerda: 90%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Versátil / Médio - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Versátil / Médio - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Versátil / Médio - General Shop"
        }
      ]
    },
    {
      "id": "rag_loincloth",
      "name": "Tanga de Trapos",
      "nameEn": "Rag Loincloth",
      "slot": "Calças",
      "image": "weapons/Armour_Rag_Loincloth.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 50,
      "grade": "Clothing",
      "desc": "Tanga de Trapos é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "rag_loincloth_dyed",
      "name": "Tanga de Trapos (Tingida)",
      "nameEn": "Rag Loincloth (Dyed)",
      "slot": "Calças",
      "image": "weapons/Armour_Rag_Loincloth_Dyed.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 50,
      "grade": "Clothing",
      "desc": "Tanga de Trapos (Tingida) é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "samurai_clothpants",
      "name": "Calças de Tecido de Samurai",
      "nameEn": "Samurai Clothpants",
      "slot": "Calça",
      "image": "weapons/Armour_Samurai_Clothpants.png",
      "blunt": 11.2,
      "cut": 17.6,
      "burn": 0,
      "coverage": 83,
      "weight": 3.125,
      "value": 1490,
      "grade": "Light",
      "desc": "Calça samurai de pano reforçado. Cobre abdômen e pernas com proteção leve.",
      "role": "Samurai / Leve",
      "sources": [
        "Shek Kingdom",
        "Lojas Samurai"
      ],
      "coverageDetails": [
        "Estomago: 50%",
        "Perna direita: 100%",
        "Perna esquerda: 100%"
      ],
      "mapSources": [
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Samurai / Leve - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Samurai / Leve - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-High",
          "notes": "Samurai / Leve - lojas Shek"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Samurai / Leve - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Samurai / Leve - lojas do deserto"
        }
      ]
    },
    {
      "id": "samurai_legplates",
      "name": "Perneiras Blindadas de Samurai",
      "nameEn": "Samurai Legplates",
      "slot": "Calça",
      "image": "weapons/Armour_Samurai_Legplates.png",
      "blunt": 26,
      "cut": 39,
      "burn": 0,
      "coverage": 83,
      "weight": 12.5,
      "value": 3030,
      "grade": "Heavy",
      "desc": "Placas de perna samurai de alta qualidade. Proteção pesada com cobertura total.",
      "role": "Tanque / Elite Samurai",
      "sources": [
        "Shek Kingdom",
        "Lojas Samurai Elite"
      ],
      "coverageDetails": [
        "Estomago: 50%",
        "Perna direita: 100%",
        "Perna esquerda: 100%"
      ],
      "mapSources": [
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Samurai - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Samurai - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Samurai - lojas Shek"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Samurai - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Samurai - lojas do deserto"
        }
      ]
    },
    {
      "id": "stout_hessian",
      "name": "Serapilheira Robusta",
      "nameEn": "Stout Hessian",
      "slot": "Calças",
      "image": "weapons/Armour_Stout_Hessian.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 200,
      "grade": "Clothing",
      "desc": "Serapilheira Robusta é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "stout_hessian_uniform",
      "name": "Uniforme de Serapilheira Robusta",
      "nameEn": "Stout Hessian Uniform",
      "slot": "Calças",
      "image": "weapons/Armour_Stout_Hessian_Uniform.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 200,
      "grade": "Clothing",
      "desc": "Uniforme de Serapilheira Robusta é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "worn_out_shorts",
      "name": "Bermudas Desgastadas",
      "nameEn": "Worn-out Shorts",
      "slot": "Calças",
      "image": "weapons/Armour_Worn_out_Shorts.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 2,
      "value": 20,
      "grade": "Clothing",
      "desc": "Bermudas Desgastadas é um item de calcas de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Crafting",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    }
  ],
  "footwear": [
    {
      "id": "ancient_samurai_boots",
      "name": "Botas de Samurai Antigas",
      "nameEn": "Ancient Samurai Boots",
      "slot": "Calçado",
      "image": "weapons/Armour_Ancient_Samurai_Boots.png",
      "blunt": 18,
      "cut": 32,
      "burn": 0,
      "coverage": 40,
      "weight": 4,
      "value": 727,
      "grade": "Heavy",
      "desc": "Botas do Mundo Antigo em estilo samurai. Excelente proteção e acabamento histórico.",
      "role": "Tanque / Elite Antigo",
      "sources": [
        "Ancient Labs",
        "Mundo Antigo"
      ],
      "coverageDetails": [
        "Perna direita: 40%",
        "Perna esquerda: 40%"
      ],
      "mapSources": [
        {
          "zone": "Stobe's Gamble",
          "local": "Lost Armour Store",
          "quality": "Specialist-Masterwork",
          "notes": "Tanque / Elite Antigo - loja antiga"
        },
        {
          "zone": "Leviathan Coast",
          "local": "Lost Armoury (East)",
          "quality": "Specialist-Masterwork",
          "notes": "Tanque / Elite Antigo - armoury antiga"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Antigo - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Antigo - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Antigo - lojas Shek"
        }
      ]
    },
    {
      "id": "crab_shoes",
      "name": "Sapatos de Caranguejo",
      "nameEn": "Crab Shoes",
      "slot": "Calçado",
      "image": "weapons/Armour_Crab_Shoes.png",
      "blunt": 18,
      "cut": 32,
      "burn": 40,
      "coverage": 25,
      "weight": 2.5,
      "value": 606,
      "grade": "Heavy",
      "desc": "Calçado feito de carapaça de caranguejo. Enorme proteção com cobertura menor.",
      "role": "Tanque / Anti-Ácido",
      "sources": [
        "Crab Raiders",
        "Sur Região"
      ],
      "coverageDetails": [
        "Perna direita: 25%",
        "Perna esquerda: 25%"
      ],
      "mapSources": [
        {
          "zone": "The Pits East",
          "local": "Crab Town",
          "quality": "Blueprint/loja",
          "notes": "Tanque / Anti-Ácido - Crab Raiders"
        }
      ]
    },
    {
      "id": "drifters_boots",
      "name": "Botas de Retirante",
      "nameEn": "Drifter's Boots",
      "slot": "Calçado",
      "image": "weapons/Armour_Drifters_Boots.png",
      "blunt": 11,
      "cut": 17,
      "burn": 0,
      "coverage": 40,
      "weight": 1,
      "value": 596,
      "grade": "Light",
      "desc": "Botas de couro do viajante. Proteção leve nas pernas com boa durabilidade.",
      "role": "Explorador / Leve",
      "sources": [
        "Lojas de Couro",
        "Mercadores",
        "United Cities"
      ],
      "coverageDetails": [
        "Perna direita: 40%",
        "Perna esquerda: 40%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - lojas do deserto"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Standard-High",
          "notes": "Explorador / Leve - General Shop"
        }
      ]
    },
    {
      "id": "faulty_prisoner_shackles",
      "name": "Grilhões de Prisioneiro Defeituosos",
      "nameEn": "Faulty Prisoner Shackles",
      "slot": "Calçado",
      "image": "weapons/Armour_Faulty_Prisoner_Shackles.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 20,
      "value": 0,
      "grade": "Clothing",
      "desc": "Grilhões de Prisioneiro Defeituosos é um item de calcado de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Vestuário / Utilidade",
      "sources": [
        "Lojas de armaduras",
        "Saque"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Vestuário / Utilidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "plated_longboots",
      "name": "Botas Longas com Placas",
      "nameEn": "Plated Longboots",
      "slot": "Calçado",
      "image": "weapons/Armour_Plated_Longboots.png",
      "blunt": 16,
      "cut": 29,
      "burn": 0,
      "coverage": 40,
      "weight": 4,
      "value": 1128,
      "grade": "Medium",
      "desc": "Botas longas com placas metálicas. Boa proteção com penalidade leve de furtividade.",
      "role": "Anti-Corte / Médio",
      "sources": [
        "Lojas de Armaduras",
        "United Cities"
      ],
      "coverageDetails": [
        "Perna direita: 40%",
        "Perna esquerda: 40%"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-High",
          "notes": "Anti-Corte / Médio - lojas do deserto"
        }
      ]
    },
    {
      "id": "prisoner_shackles",
      "name": "Grilhões de Prisioneiro",
      "nameEn": "Prisoner Shackles",
      "slot": "Calçado",
      "image": "weapons/Armour_Prisoner_Shackles.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 20,
      "value": 0,
      "grade": "Clothing",
      "desc": "Grilhões pesados de prisioneiro. Reduzem atletismo e furtividade dramaticamente.",
      "role": "Prisão / Penalidade",
      "sources": [
        "Encontrado em prisioneiros"
      ],
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Prisão / Penalidade - lojas de armaduras"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Prisão / Penalidade - lojas do deserto"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Comum",
          "notes": "Prisão / Penalidade - Tech Hunters"
        }
      ]
    },
    {
      "id": "samurai_boots",
      "name": "Botas de Samurai",
      "nameEn": "Samurai Boots",
      "slot": "Calçado",
      "image": "weapons/Armour_Samurai_Boots.png",
      "blunt": 26,
      "cut": 39,
      "burn": 0,
      "coverage": 40,
      "weight": 4,
      "value": 1212,
      "grade": "Heavy",
      "desc": "Botas pesadas samurai com proteção máxima. Alta penalidade de furtividade e velocidade.",
      "role": "Tanque / Elite Samurai",
      "sources": [
        "Shek Kingdom",
        "Lojas Samurai Elite"
      ],
      "coverageDetails": [
        "Perna direita: 40%",
        "Perna esquerda: 40%"
      ],
      "mapSources": [
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Samurai - lojas de gear"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "High-Masterwork",
          "notes": "Tanque / Elite Samurai - Ronin Armor Shop"
        },
        {
          "zone": "Stenn Desert",
          "local": "Admag",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Samurai - lojas Shek"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Samurai - lojas e tropas das Cidades Unidas"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Standard-Specialist",
          "notes": "Tanque / Elite Samurai - lojas do deserto"
        }
      ]
    },
    {
      "id": "wooden_sandals",
      "name": "Sandálias de Madeira",
      "nameEn": "Wooden Sandals",
      "slot": "Calçado",
      "image": "weapons/Armour_Wooden_Sandals.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 0.5,
      "value": 50,
      "grade": "Clothing",
      "desc": "Sandálias simples de madeira. Bônus de atletismo 1.1x.",
      "role": "Atletismo",
      "sources": [
        "Lojas Gerais",
        "Mercadores"
      ],
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Atletismo - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Atletismo - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Atletismo - General Shop"
        }
      ]
    }
  ],
  "backpacks": [
    {
      "id": "bull_backpack",
      "name": "Mochila de Touro",
      "nameEn": "Bull Backpack",
      "slot": "Mochila",
      "image": "weapons/Armour_Bull_Backpack.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 6,
      "value": 2000,
      "grade": "None",
      "desc": "Mochila especial para bois Bull. Capacidade máxima com 90% de redução de encumbrance.",
      "role": "Animal de Carga",
      "sources": [
        "Bull Shops",
        "Animal Merchants"
      ],
      "capacity": 400,
      "combatPenalty": -4,
      "stackable": true,
      "bonusStats": "Redução de carga 90%, Atletismo 1.00, Velocidade de combate 0.80, Furtividade 1.00, Esquiva 1.00",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Animal de Carga - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Animal de Carga - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Animal de Carga - General Shop"
        }
      ]
    },
    {
      "id": "garru_backpack",
      "name": "Mochila de Garru",
      "nameEn": "Garru Backpack",
      "slot": "Mochila",
      "image": "weapons/Armour_Garru_Backpack.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 6,
      "value": 2000,
      "grade": "None",
      "desc": "Mochila especial para Garru. Capacidade máxima com 90% de redução de encumbrance.",
      "role": "Animal de Carga",
      "sources": [
        "Garru Merchants",
        "Animal Shops"
      ],
      "capacity": 400,
      "combatPenalty": -4,
      "stackable": true,
      "bonusStats": "Redução de carga 90%, Atletismo 1.00, Velocidade de combate 0.80",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Animal de Carga - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Animal de Carga - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Animal de Carga - General Shop"
        }
      ]
    },
    {
      "id": "large_backpack",
      "name": "Mochila Grande",
      "nameEn": "Large Backpack",
      "slot": "Mochila",
      "image": "weapons/Armour_Large_Backpack.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 8,
      "value": 3000,
      "grade": "None",
      "desc": "Mochila enorme para transportar grandes volumes. Alta penalidade de combate.",
      "role": "Carregador / Comércio",
      "sources": [
        "Lojas Gerais",
        "Mercadores"
      ],
      "capacity": 240,
      "combatPenalty": -10,
      "stackable": true,
      "bonusStats": "Redução de carga 50%, Atletismo 1.00, Velocidade de combate 0.80, Furtividade 0.25, Esquiva 0.25",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Carregador / Comércio - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Carregador / Comércio - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Carregador / Comércio - General Shop"
        }
      ]
    },
    {
      "id": "medium_backpack",
      "name": "Mochila Média",
      "nameEn": "Medium Backpack",
      "slot": "Mochila",
      "image": "weapons/Armour_Medium_Backpack.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 4,
      "value": 1500,
      "grade": "None",
      "desc": "Mochila de tamanho médio. Bom equilíbrio entre capacidade e penalidade.",
      "role": "Explorador / Balanceado",
      "sources": [
        "Lojas Gerais",
        "Mercadores"
      ],
      "capacity": 140,
      "combatPenalty": -5,
      "stackable": true,
      "bonusStats": "Redução de carga 50%, Atletismo 1.00, Velocidade de combate 0.90, Furtividade 0.50, Esquiva 0.50",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Explorador / Balanceado - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Explorador / Balanceado - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Explorador / Balanceado - General Shop"
        }
      ]
    },
    {
      "id": "scavengers_basket",
      "name": "Mochila de Catador",
      "nameEn": "Scavenger's Basket",
      "slot": "Mochila",
      "image": "weapons/Armour_Scavengers_Basket.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 250,
      "grade": "None",
      "desc": "Cesto de vime barato. Grande capacidade, mas baixa redução de encumbrance.",
      "role": "Orçamento / Sucateiro",
      "sources": [
        "Lojas Gerais",
        "Vendedores Ambulantes"
      ],
      "capacity": 140,
      "combatPenalty": -5,
      "stackable": true,
      "bonusStats": "Redução de carga 30%, Atletismo 1.00, Velocidade de combate 0.90, Furtividade 0.50, Esquiva 0.50",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Orçamento / Sucateiro - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Orçamento / Sucateiro - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Orçamento / Sucateiro - General Shop"
        }
      ]
    },
    {
      "id": "shopkeepers_goods_bag",
      "name": "Mochila de Lojista",
      "nameEn": "Shopkeepers goods bag",
      "slot": "Mochila",
      "image": "weapons/Armour_Shopkeepers_goods_bag.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 100,
      "value": 5000,
      "grade": "None",
      "desc": "Mochila de Lojista é um item de mochila de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Carga utilitaria",
      "sources": [
        "Lojas gerais",
        "Mercadores de viagem"
      ],
      "capacity": 400,
      "combatPenalty": -10,
      "stackable": false,
      "bonusStats": "Redução de carga 0%, Atletismo 1.00, Velocidade de combate 0.50, Furtividade 0.00, Esquiva 0.00",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop"
        }
      ]
    },
    {
      "id": "small_backpack",
      "name": "Mochila Pequena",
      "nameEn": "Small Backpack",
      "slot": "Mochila",
      "image": "weapons/Armour_Small_Backpack.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 1000,
      "grade": "None",
      "desc": "Mochila compacta básica. Leve e acessível para iniciantes.",
      "role": "Básico / Leve",
      "sources": [
        "Lojas Gerais",
        "Mercadores"
      ],
      "capacity": 64,
      "combatPenalty": -2,
      "stackable": true,
      "bonusStats": "Redução de carga 50%, Atletismo 1.00, Velocidade de combate 0.95, Furtividade 0.85, Esquiva 0.85",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Básico / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Básico / Leve - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Básico / Leve - General Shop"
        }
      ]
    },
    {
      "id": "small_thieves_backpack",
      "name": "Mochila de Ladrão Pequena",
      "nameEn": "Small Thieves Backpack",
      "slot": "Mochila",
      "image": "weapons/Armour_Small_Thieves_Backpack.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 1,
      "value": 3000,
      "grade": "None",
      "desc": "Mochila pequena de ladrão. Zero penalidade de combate e 60% de redução de encumbrance.",
      "role": "Ladrão / Furtivo",
      "sources": [
        "Lojas Negras",
        "Thieves Guild"
      ],
      "capacity": 64,
      "combatPenalty": 0,
      "stackable": false,
      "bonusStats": "Redução de carga 60%, Atletismo 1.00, Velocidade de combate 1.00, Furtividade 1.00, Esquiva 1.00",
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "The Hub",
          "quality": "Comum",
          "notes": "Ladrão / Furtivo - Shinobi Thieves"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Ladrão / Furtivo - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Ladrão / Furtivo - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Ladrão / Furtivo - General Shop"
        }
      ]
    },
    {
      "id": "thieves_backpack",
      "name": "Mochila de Ladrão",
      "nameEn": "Thieves Backpack",
      "slot": "Mochila",
      "image": "weapons/Armour_Thieves_Backpack.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 2,
      "value": 5000,
      "grade": "None",
      "desc": "Mochila de ladrão tamanho completo. Penalidade de -2 de combate, 60% de redução de encumbrance.",
      "role": "Ladrão / Grande Capacidade",
      "sources": [
        "Lojas Negras",
        "Thieves Guild"
      ],
      "capacity": 140,
      "combatPenalty": -2,
      "stackable": false,
      "bonusStats": "Redução de carga 60%, Atletismo 1.00, Velocidade de combate 1.00, Furtividade 1.00, Esquiva 1.00",
      "mapSources": [
        {
          "zone": "Border Zone",
          "local": "The Hub",
          "quality": "Comum",
          "notes": "Ladrão / Grande Capacidade - Shinobi Thieves"
        },
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Ladrão / Grande Capacidade - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Ladrão / Grande Capacidade - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Ladrão / Grande Capacidade - General Shop"
        }
      ]
    },
    {
      "id": "traders_wooden_backpack",
      "name": "Mochila de Madeira de Comerciante",
      "nameEn": "Trader's Wooden Backpack",
      "slot": "Mochila",
      "image": "weapons/Armour_Traders_Wooden_Backpack.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 4,
      "value": 800,
      "grade": "None",
      "desc": "Mochila de Madeira de Comerciante é um item de mochila de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Carga utilitaria",
      "sources": [
        "Lojas gerais",
        "Mercadores de viagem"
      ],
      "capacity": 64,
      "combatPenalty": -5,
      "stackable": true,
      "bonusStats": "Redução de carga 50%, Atletismo 1.00, Velocidade de combate 0.90, Furtividade 0.40, Esquiva 0.40",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop"
        }
      ]
    },
    {
      "id": "traders_backpack_large",
      "name": "Mochila Grande de Comerciante",
      "nameEn": "Traders Backpack Large",
      "slot": "Mochila",
      "image": "weapons/Armour_Traders_Backpack_Large.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 8,
      "value": 4500,
      "grade": "None",
      "desc": "Mochila Grande de Comerciante é um item de mochila de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Carga utilitaria",
      "sources": [
        "Lojas gerais",
        "Mercadores de viagem"
      ],
      "capacity": 240,
      "combatPenalty": -10,
      "stackable": true,
      "bonusStats": "Redução de carga 50%, Atletismo 1, Velocidade de combate 0.8, Furtividade 0.20, Esquiva 0.20",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop"
        }
      ]
    },
    {
      "id": "traders_backpack_medium",
      "name": "Mochila Média de Comerciante",
      "nameEn": "Traders Backpack Medium",
      "slot": "Mochila",
      "image": "weapons/Armour_Traders_Backpack_Medium.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 4,
      "value": 2500,
      "grade": "None",
      "desc": "Mochila Média de Comerciante é um item de mochila de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Carga utilitaria",
      "sources": [
        "Lojas gerais",
        "Mercadores de viagem"
      ],
      "capacity": 140,
      "combatPenalty": -5,
      "stackable": true,
      "bonusStats": "Redução de carga 50%, Atletismo 1, Velocidade de combate 0.9, Furtividade .5, Esquiva .5",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Carga utilitaria - General Shop"
        }
      ]
    },
    {
      "id": "wooden_backpack",
      "name": "Mochila de Madeira",
      "nameEn": "Wooden Backpack",
      "slot": "Mochila",
      "image": "weapons/Armour_Wooden_Backpack.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 4,
      "value": 800,
      "grade": "None",
      "desc": "Mochila de caixas de madeira. Rígida e durável, mas pesada.",
      "role": "Mercador / Carga",
      "sources": [
        "Lojas Gerais",
        "Carpinteiros"
      ],
      "capacity": 64,
      "combatPenalty": -5,
      "stackable": true,
      "bonusStats": "Redução de carga 50%, Atletismo 1.00, Velocidade de combate 0.90, Furtividade 0.50, Esquiva 0.50",
      "mapSources": [
        {
          "zone": "The Great Desert",
          "local": "Sho-Battai",
          "quality": "Comum",
          "notes": "Mercador / Carga - General Shop / Travel Gear"
        },
        {
          "zone": "The Great Desert",
          "local": "Heft",
          "quality": "Comum",
          "notes": "Mercador / Carga - General Shop / Travel Gear"
        },
        {
          "zone": "Border Zone",
          "local": "Squin",
          "quality": "Comum",
          "notes": "Mercador / Carga - General Shop"
        }
      ]
    }
  ],
  "robotLimbs": [
    {
      "id": "economy_arm_left",
      "name": "Braço Econômico (esquerdo)",
      "nameEn": "Economy Arm (Left)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Economy_Arm.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 4,
      "value": 3207,
      "grade": "None",
      "desc": "Braço robótico básico de baixo custo. Penalidades em lockpicking e destreza.",
      "role": "Orçamento",
      "sources": [
        "Skeleton Mechanics",
        "Robot Shops"
      ],
      "efficiency": 50,
      "maxHp": 95,
      "bonusStats": "Natação -25%, Destreza -20%, Arrombamento -52%, Roubo -52%",
      "limbType": "Braço Esquerdo",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - Tech Hunters"
        }
      ]
    },
    {
      "id": "economy_arm_right",
      "name": "Braço Econômico (direito)",
      "nameEn": "Economy Arm (Right)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Economy_Arm.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 4,
      "value": 3207,
      "grade": "None",
      "desc": "Braço robótico básico direito. Penalidades em lockpicking e furtividade.",
      "role": "Orçamento",
      "sources": [
        "Skeleton Mechanics",
        "Robot Shops"
      ],
      "efficiency": 50,
      "maxHp": 95,
      "bonusStats": "Natação -25%, Destreza -20%, Arrombamento -52%, Roubo -52%",
      "limbType": "Braço Direito",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - Tech Hunters"
        }
      ]
    },
    {
      "id": "economy_leg_left",
      "name": "Perna Econômica (esquerda)",
      "nameEn": "Economy Leg (Left)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Economy_Leg.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 5,
      "value": 4561,
      "grade": "None",
      "desc": "Perna robótica econômica. Penalidades em furtividade, atletismo e natação.",
      "role": "Orçamento",
      "sources": [
        "Skeleton Mechanics",
        "Robot Shops"
      ],
      "efficiency": 50,
      "maxHp": 95,
      "bonusStats": "Furtividade -14%, Atletismo -14%, Natação -50%",
      "limbType": "Perna Esquerda",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - Tech Hunters"
        }
      ]
    },
    {
      "id": "economy_leg_right",
      "name": "Perna Econômica (direita)",
      "nameEn": "Economy Leg (Right)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Economy_Leg.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 5,
      "value": 4561,
      "grade": "None",
      "desc": "Perna robótica econômica direita. Penalidades idênticas ao lado esquerdo.",
      "role": "Orçamento",
      "sources": [
        "Skeleton Mechanics",
        "Robot Shops"
      ],
      "efficiency": 50,
      "maxHp": 95,
      "bonusStats": "Furtividade -14%, Atletismo -14%, Natação -50%",
      "limbType": "Perna Direita",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Orçamento - Tech Hunters"
        }
      ]
    },
    {
      "id": "industrial_lifter_arm_left_6",
      "name": "Braço de Levantamento Industrial (esquerdo)",
      "nameEn": "Industrial Lifter Arm (Left)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Industrial_Lifter_Arm.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 14,
      "value": 25660,
      "grade": "Heavy",
      "desc": "Braço industrial para tarefas de carga pesada. Enorme bônus de força.",
      "role": "Carga / Força",
      "sources": [
        "Industrial Shops",
        "Robot Merchants"
      ],
      "efficiency": 100,
      "maxHp": 195,
      "bonusStats": "Natação -25%, Força +23.75%, Arrombamento -12%, Roubo -12%",
      "limbType": "Braço Esquerdo",
      "mapSources": [
        {
          "zone": "Venge",
          "local": "Tower of Abuse",
          "quality": "Specialist-Masterwork",
          "notes": "Carga / Força - locked chest no topo"
        },
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Carga / Força - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Carga / Força - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Carga / Força - Tech Hunters"
        }
      ]
    },
    {
      "id": "industrial_lifter_arm_right",
      "name": "Braço de Levantamento Industrial (direito)",
      "nameEn": "Industrial Lifter Arm (right)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Industrial_Lifter_Arm_right.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 14,
      "value": 25660,
      "grade": "None",
      "desc": "Braço de Levantamento Industrial (direito) é um item de membro robótico de Kenshi. Dados importados da Kenshi Wiki para comparar proteção, peso, valor e efeitos principais.",
      "role": "Força",
      "sources": [
        "Lojas de robótica",
        "Oficinas de robótica",
        "Ruínas antigas"
      ],
      "efficiency": 100,
      "maxHp": 195,
      "bonusStats": "Natação -25%, Força +23.75%, Arrombamento -12%, Roubo -12%",
      "limbType": "Braço Direito",
      "mapSources": [
        {
          "zone": "Venge",
          "local": "Tower of Abuse",
          "quality": "Masterwork R",
          "notes": "Força - locked chest no topo"
        },
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Força - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Força - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Força - Tech Hunters"
        }
      ]
    },
    {
      "id": "klr_arm_left",
      "name": "Braço Série KLR (esquerdo)",
      "nameEn": "KLR Series Arm (Left)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_KLR_Arm.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 12,
      "value": 32075,
      "grade": "Heavy",
      "desc": "Braço de combate KLR de alta performance. Bônus de força e destreza.",
      "role": "Combate / Elite",
      "sources": [
        "Advanced Skeleton Shops",
        "Mundo Antigo"
      ],
      "efficiency": 100,
      "maxHp": 245,
      "bonusStats": "Natação -25%, Destreza +10%, Força +10%, Arrombamento -8%, Roubo -8%",
      "limbType": "Braço Esquerdo",
      "mapSources": [
        {
          "zone": "Fishman Island",
          "local": "Island Lab",
          "quality": "Masterwork R",
          "notes": "Combate / Elite - loot de laboratorio"
        },
        {
          "zone": "Cannibal Plains",
          "local": "Cannibal Capital",
          "quality": "Masterwork L",
          "notes": "Combate / Elite - chest atras do Grand Wizard"
        },
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Elite - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Elite - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Elite - Tech Hunters"
        }
      ]
    },
    {
      "id": "klr_arm_right",
      "name": "Braço Série KLR (direito)",
      "nameEn": "KLR Series Arm (Right)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_KLR_Arm.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 12,
      "value": 32075,
      "grade": "Heavy",
      "desc": "Braço KLR direito de combate. O melhor braço disponível para guerreiros.",
      "role": "Combate / Elite",
      "sources": [
        "Advanced Shops",
        "Mundo Antigo"
      ],
      "efficiency": 100,
      "maxHp": 245,
      "bonusStats": "Natação -25%, Destreza +10%, Força +10%, Arrombamento -8%, Roubo -8%",
      "limbType": "Braço Direito",
      "mapSources": [
        {
          "zone": "Fishman Island",
          "local": "Island Lab",
          "quality": "Masterwork R",
          "notes": "Combate / Elite - loot de laboratorio"
        },
        {
          "zone": "Cannibal Plains",
          "local": "Cannibal Capital",
          "quality": "Masterwork L",
          "notes": "Combate / Elite - chest atras do Grand Wizard"
        },
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Elite - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Elite - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Elite - Tech Hunters"
        }
      ]
    },
    {
      "id": "klr_leg_left",
      "name": "Perna Série KLR (esquerda)",
      "nameEn": "KLR Series Leg (Left)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_KLR_Leg.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 25,
      "value": 27367,
      "grade": "Heavy",
      "desc": "Perna KLR de combate pesado. Alto HP máximo, penalidades de furtividade e natação.",
      "role": "Tanque / Resistência",
      "sources": [
        "Advanced Shops",
        "Mundo Antigo"
      ],
      "efficiency": 100,
      "maxHp": 290,
      "bonusStats": "Furtividade -52%, Natação -50%",
      "limbType": "Perna Esquerda",
      "mapSources": [
        {
          "zone": "The Pits East",
          "local": "Crab Town",
          "quality": "Masterwork R",
          "notes": "Tanque / Resistência - edificio da Crab Queen"
        },
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Tanque / Resistência - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Tanque / Resistência - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Tanque / Resistência - Tech Hunters"
        }
      ]
    },
    {
      "id": "klr_leg_right",
      "name": "Perna Série KLR (direita)",
      "nameEn": "KLR Series Leg (Right)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_KLR_Leg.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 25,
      "value": 27367,
      "grade": "Heavy",
      "desc": "Perna KLR direita. A perna com maior HP máximo disponível.",
      "role": "Tanque / Resistência",
      "sources": [
        "Advanced Shops",
        "Mundo Antigo"
      ],
      "efficiency": 100,
      "maxHp": 290,
      "bonusStats": "Furtividade -52%, Natação -50%",
      "limbType": "Perna Direita",
      "mapSources": [
        {
          "zone": "The Pits East",
          "local": "Crab Town",
          "quality": "Masterwork R",
          "notes": "Tanque / Resistência - edificio da Crab Queen"
        },
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Tanque / Resistência - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Tanque / Resistência - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Tanque / Resistência - Tech Hunters"
        }
      ]
    },
    {
      "id": "scout_leg_left",
      "name": "Perna de Batedor (esquerda)",
      "nameEn": "Scout Leg (Left)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Scout_Leg.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 10,
      "value": 18440,
      "grade": "Medium",
      "desc": "Perna de reconhecimento de alta velocidade. Enorme bônus de atletismo.",
      "role": "Velocidade / Explorador",
      "sources": [
        "Special Shops",
        "Rare Merchants"
      ],
      "efficiency": 100,
      "maxHp": 145,
      "bonusStats": "Furtividade -8%, Atletismo +38%, Natação -1%",
      "limbType": "Perna Esquerda",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Velocidade / Explorador - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Velocidade / Explorador - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Velocidade / Explorador - Tech Hunters"
        }
      ]
    },
    {
      "id": "scout_leg_right",
      "name": "Perna de Batedor (direita)",
      "nameEn": "Scout Leg (Right)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Scout_Leg.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 10,
      "value": 18440,
      "grade": "Medium",
      "desc": "Perna de batedor direita. A melhor perna para velocidade de movimento.",
      "role": "Velocidade / Explorador",
      "sources": [
        "Special Shops",
        "Rare Merchants"
      ],
      "efficiency": 100,
      "maxHp": 145,
      "bonusStats": "Furtividade -8%, Atletismo +38%, Natação -1%",
      "limbType": "Perna Direita",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Velocidade / Explorador - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Velocidade / Explorador - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Velocidade / Explorador - Tech Hunters"
        }
      ]
    },
    {
      "id": "skeleton_arm_left",
      "name": "Braço de Esqueleto (esquerdo)",
      "nameEn": "Skeleton Arm (Left)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Skeleton_Arm.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 9,
      "value": 16586,
      "grade": "Medium",
      "desc": "Braço padrão de esqueleto. Bônus de destreza e força no combate desarmado.",
      "role": "Combate / Balanceado",
      "sources": [
        "Skeleton Mechanics",
        "Ancient Labs"
      ],
      "efficiency": 100,
      "maxHp": 170,
      "bonusStats": "Natação -25%, Destreza +25%, Arrombamento -10%, Roubo -10%",
      "limbType": "Braço Esquerdo",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Balanceado - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Balanceado - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Balanceado - Tech Hunters"
        }
      ]
    },
    {
      "id": "skeleton_arm_right",
      "name": "Braço de Esqueleto (direito)",
      "nameEn": "Skeleton Arm (Right)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Skeleton_Arm.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 10,
      "value": 18391,
      "grade": "Medium",
      "desc": "Braço direito de esqueleto. Bônus de destreza e combate desarmado.",
      "role": "Combate / Balanceado",
      "sources": [
        "Skeleton Mechanics",
        "Ancient Labs"
      ],
      "efficiency": 100,
      "maxHp": 170,
      "bonusStats": "Natação -25%, Destreza +25%, Arrombamento -10%, Roubo -10%",
      "limbType": "Braço Direito",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Balanceado - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Balanceado - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Combate / Balanceado - Tech Hunters"
        }
      ]
    },
    {
      "id": "skeleton_leg_left",
      "name": "Perna de Esqueleto (esquerda)",
      "nameEn": "Skeleton Leg (Left)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Skeleton_Leg.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 15,
      "value": 18293,
      "grade": "Medium",
      "desc": "Perna padrão de esqueleto. Bônus de atletismo, com penalidade de natação.",
      "role": "Mobilidade / Balanceado",
      "sources": [
        "Skeleton Mechanics",
        "Ancient Labs"
      ],
      "efficiency": 100,
      "maxHp": 170,
      "bonusStats": "Furtividade -42%, Atletismo +10%, Natação -25%",
      "limbType": "Perna Esquerda",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Mobilidade / Balanceado - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Mobilidade / Balanceado - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Mobilidade / Balanceado - Tech Hunters"
        }
      ]
    },
    {
      "id": "skeleton_leg_right",
      "name": "Perna de Esqueleto (direita)",
      "nameEn": "Skeleton Leg (Right)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Skeleton_Leg.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 15,
      "value": 18293,
      "grade": "Medium",
      "desc": "Perna padrão de esqueleto direita. Bônus de atletismo padrão.",
      "role": "Mobilidade / Balanceado",
      "sources": [
        "Skeleton Mechanics",
        "Ancient Labs"
      ],
      "efficiency": 100,
      "maxHp": 170,
      "bonusStats": "Furtividade -42%, Atletismo +10%, Natação -25%",
      "limbType": "Perna Direita",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Mobilidade / Balanceado - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Mobilidade / Balanceado - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Mobilidade / Balanceado - Tech Hunters"
        }
      ]
    },
    {
      "id": "steady_arm",
      "name": "Braço Firme (esquerdo)",
      "nameEn": "Steady Arm",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Steady_Arm.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 10,
      "value": 25660,
      "grade": "Medium",
      "desc": "Braço especializado para atiradores. Bônus massivo de Bestas e Destreza.",
      "role": "Atirador / Suporte",
      "sources": [
        "Special Shops",
        "Rare Merchants"
      ],
      "efficiency": 100,
      "maxHp": 145,
      "bonusStats": "Natação -25%, Destreza +20%",
      "limbType": "Braço Esquerdo",
      "mapSources": [
        {
          "zone": "Spine Canyon",
          "local": "Cactus Den",
          "quality": "Masterwork L",
          "notes": "Atirador / Suporte - baus do outpost"
        },
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Atirador / Suporte - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Atirador / Suporte - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Atirador / Suporte - Tech Hunters"
        }
      ]
    },
    {
      "id": "stealth_leg_left",
      "name": "Perna Furtiva (esquerda)",
      "nameEn": "Stealth Leg (Left)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Stealth_Leg.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 15,
      "value": 4040,
      "grade": "Medium",
      "desc": "Perna especializada em furtividade. Bônus massivo de stealth.",
      "role": "Furtivo / Infiltração",
      "sources": [
        "Special Shops",
        "Thieves Guild"
      ],
      "efficiency": 100,
      "maxHp": 55,
      "bonusStats": "Furtividade -25%, Atletismo -30%, Natação -25%",
      "limbType": "Perna Esquerda",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Scraphouse",
          "quality": "Specialist-Masterwork",
          "notes": "Furtivo / Infiltração - estoque raro de robotics"
        },
        {
          "zone": "Iron Valleys",
          "local": "Lost Armoury",
          "quality": "Masterwork L",
          "notes": "Furtivo / Infiltração - armoury antiga"
        },
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Furtivo / Infiltração - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Furtivo / Infiltração - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Furtivo / Infiltração - Tech Hunters"
        }
      ]
    },
    {
      "id": "stealth_leg_right",
      "name": "Perna Furtiva (direita)",
      "nameEn": "Stealth Leg (Right)",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Stealth_Leg.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 15,
      "value": 18440,
      "grade": "Medium",
      "desc": "Perna furtiva direita. Bônus de stealth idêntico ao lado esquerdo.",
      "role": "Furtivo / Infiltração",
      "sources": [
        "Special Shops",
        "Thieves Guild"
      ],
      "efficiency": 100,
      "maxHp": 170,
      "bonusStats": "Furtividade +25%, Atletismo +4%, Natação -25%",
      "limbType": "Perna Direita",
      "mapSources": [
        {
          "zone": "Deadlands",
          "local": "Scraphouse",
          "quality": "Specialist-Masterwork",
          "notes": "Furtivo / Infiltração - estoque raro de robotics"
        },
        {
          "zone": "Iron Valleys",
          "local": "Lost Armoury",
          "quality": "Masterwork L",
          "notes": "Furtivo / Infiltração - armoury antiga"
        },
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Furtivo / Infiltração - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Furtivo / Infiltração - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Furtivo / Infiltração - Tech Hunters"
        }
      ]
    },
    {
      "id": "thiefs_arm",
      "name": "Braço de Ladrão (direito)",
      "nameEn": "Thief's Arm",
      "slot": "Membro Robótico",
      "image": "weapons/Armour_Thiefs_Arm.png",
      "blunt": 0,
      "cut": 0,
      "burn": 0,
      "coverage": 0,
      "weight": 10,
      "value": 25660,
      "grade": "Medium",
      "desc": "Braço especializado para furtividade. Bônus massivo de lockpicking e furto.",
      "role": "Ladrão / Furtivo",
      "sources": [
        "Thieves Guild",
        "Lojas Negras Especiais"
      ],
      "efficiency": 100,
      "maxHp": 145,
      "bonusStats": "Natação -16%, Destreza +20%, Arrombamento +25%, Roubo +25%",
      "limbType": "Braço Direito",
      "mapSources": [
        {
          "zone": "The Crags",
          "local": "Iron HQ",
          "quality": "Specialist R",
          "notes": "Ladrão / Furtivo - loot unico"
        },
        {
          "zone": "Deadlands",
          "local": "Black Desert City",
          "quality": "Prototype-Masterwork",
          "notes": "Ladrão / Furtivo - lojas de robotica"
        },
        {
          "zone": "Fog Islands",
          "local": "Mongrel",
          "quality": "Prototype-Masterwork",
          "notes": "Ladrão / Furtivo - robotics workshop"
        },
        {
          "zone": "Arm of Okran",
          "local": "World's End",
          "quality": "Prototype-Masterwork",
          "notes": "Ladrão / Furtivo - Tech Hunters"
        }
      ]
    }
  ]
};
