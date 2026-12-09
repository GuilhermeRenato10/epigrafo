// dados.js — 8 doenças · dados reais SINAN + grafo relacional expandido
// Camadas 1-2: dados reais (casos confirmados, 2022-2025)
// Camada 3: Raiva com dado oficial de espécie; demais por literatura

const DadosReais = {
  "periodo": {
    "inicio": 2022,
    "fim": 2025
  },
  "doencas": {
    "dengue": {
      "por_ano": {
        "2022": 1254238,
        "2023": 1426350,
        "2024": 6016264,
        "2025": 1475407
      },
      "por_mes": {
        "1": 564751,
        "2": 1313360,
        "3": 2314723,
        "4": 2593255,
        "5": 1908312,
        "6": 624911,
        "7": 238609,
        "8": 134564,
        "9": 96999,
        "10": 94208,
        "11": 111809,
        "12": 176758
      },
      "por_uf": {
        "RO": 30114,
        "AC": 20643,
        "AM": 23370,
        "RR": 1155,
        "PA": 42710,
        "AP": 13761,
        "TO": 29456,
        "MA": 21960,
        "PI": 53628,
        "CE": 71315,
        "RN": 27312,
        "PB": 50281,
        "PE": 42185,
        "AL": 62892,
        "SE": 10668,
        "BA": 244071,
        "MG": 1934011,
        "ES": 309955,
        "RJ": 341816,
        "SP": 3696833,
        "PR": 1032970,
        "SC": 544263,
        "RS": 369129,
        "MS": 90154,
        "MT": 130176,
        "GO": 688291,
        "DF": 289140
      }
    },
    "lepto": {
      "por_ano": {
        "2022": 3244,
        "2023": 3408,
        "2024": 4186,
        "2025": 3049
      },
      "por_mes": {
        "1": 1251,
        "2": 1522,
        "3": 1555,
        "4": 1410,
        "5": 1691,
        "6": 1520,
        "7": 1069,
        "8": 724,
        "9": 651,
        "10": 762,
        "11": 800,
        "12": 932
      },
      "por_uf": {
        "RO": 116,
        "AC": 469,
        "AM": 206,
        "RR": 16,
        "PA": 490,
        "AP": 135,
        "TO": 52,
        "MA": 181,
        "PI": 26,
        "CE": 387,
        "RN": 70,
        "PB": 176,
        "PE": 1325,
        "AL": 211,
        "SE": 140,
        "BA": 527,
        "MG": 739,
        "ES": 271,
        "RJ": 1168,
        "SP": 1950,
        "PR": 1493,
        "SC": 1020,
        "RS": 2431,
        "MS": 42,
        "MT": 61,
        "GO": 103,
        "DF": 77
      }
    },
    "raiva": {
      "por_ano": {
        "2022": 2,
        "2023": 1,
        "2024": 2,
        "2025": 3
      },
      "por_mes": {
        "1": 1,
        "4": 1,
        "5": 1,
        "6": 1,
        "8": 1,
        "10": 1,
        "12": 2
      },
      "por_uf": {
        "TO": 1,
        "PI": 1,
        "CE": 2,
        "PB": 2,
        "MG": 1,
        "DF": 1
      }
    },
    "maculosa": {
      "por_ano": {
        "2022": 214,
        "2023": 359,
        "2024": 409,
        "2025": 258
      },
      "por_mes": {
        "1": 60,
        "2": 66,
        "3": 30,
        "4": 32,
        "5": 54,
        "6": 107,
        "7": 125,
        "8": 153,
        "9": 200,
        "10": 219,
        "11": 127,
        "12": 67
      },
      "por_uf": {
        "RR": 2,
        "PA": 2,
        "TO": 1,
        "CE": 43,
        "RN": 1,
        "PE": 2,
        "AL": 2,
        "BA": 21,
        "MG": 284,
        "ES": 134,
        "RJ": 126,
        "SP": 319,
        "PR": 50,
        "SC": 221,
        "RS": 15,
        "MS": 2,
        "MT": 4,
        "GO": 11
      }
    },
    "hanta": {
      "por_ano": {
        "2022": 53,
        "2023": 64,
        "2024": 45,
        "2025": 34
      },
      "por_mes": {
        "1": 9,
        "2": 16,
        "3": 11,
        "4": 19,
        "5": 13,
        "6": 19,
        "7": 19,
        "8": 12,
        "9": 11,
        "10": 23,
        "11": 23,
        "12": 21
      },
      "por_uf": {
        "RO": 1,
        "PA": 9,
        "MA": 2,
        "BA": 1,
        "MG": 26,
        "RJ": 1,
        "SP": 7,
        "PR": 27,
        "SC": 67,
        "RS": 30,
        "MT": 21,
        "GO": 2,
        "DF": 2
      }
    },
    "leishv": {
      "por_ano": {
        "2022": 1983,
        "2023": 1720,
        "2024": 1459,
        "2025": 1612
      },
      "por_mes": {
        "1": 584,
        "2": 528,
        "3": 574,
        "4": 559,
        "5": 615,
        "6": 505,
        "7": 576,
        "8": 600,
        "9": 550,
        "10": 598,
        "11": 538,
        "12": 547
      },
      "por_uf": {
        "RO": 3,
        "AC": 2,
        "AM": 1,
        "RR": 68,
        "PA": 520,
        "AP": 7,
        "TO": 378,
        "MA": 1061,
        "PI": 477,
        "CE": 1012,
        "RN": 236,
        "PB": 134,
        "PE": 260,
        "AL": 92,
        "SE": 158,
        "BA": 376,
        "MG": 768,
        "ES": 10,
        "RJ": 43,
        "SP": 374,
        "PR": 17,
        "SC": 14,
        "RS": 20,
        "MS": 528,
        "MT": 104,
        "GO": 85,
        "DF": 23
      }
    },
    "chagas": {
      "por_ano": {
        "2022": 413,
        "2023": 541,
        "2024": 547,
        "2025": 626
      },
      "por_mes": {
        "1": 141,
        "2": 139,
        "3": 104,
        "4": 71,
        "5": 86,
        "6": 78,
        "7": 161,
        "8": 205,
        "9": 282,
        "10": 282,
        "11": 303,
        "12": 275
      },
      "por_uf": {
        "RO": 3,
        "AC": 33,
        "AM": 50,
        "PA": 1781,
        "AP": 165,
        "TO": 3,
        "MA": 5,
        "PI": 4,
        "CE": 6,
        "RN": 5,
        "PB": 19,
        "PE": 1,
        "SE": 1,
        "BA": 18,
        "MG": 2,
        "ES": 1,
        "RJ": 7,
        "SP": 2,
        "PR": 4,
        "SC": 2,
        "RS": 9,
        "MS": 4,
        "MT": 2
      }
    },
    "leisht": {
      "por_ano": {
        "2022": 14231,
        "2023": 14370,
        "2024": 11149,
        "2025": 11296
      },
      "por_mes": {
        "1": 4909,
        "2": 4389,
        "3": 4716,
        "4": 4093,
        "5": 4128,
        "6": 3454,
        "7": 3838,
        "8": 4227,
        "9": 4141,
        "10": 4707,
        "11": 4543,
        "12": 3901
      },
      "por_uf": {
        "RO": 2663,
        "AC": 2814,
        "AM": 3737,
        "RR": 1447,
        "PA": 8478,
        "AP": 2151,
        "TO": 1229,
        "MA": 4729,
        "PI": 402,
        "CE": 2344,
        "RN": 138,
        "PB": 260,
        "PE": 732,
        "AL": 121,
        "SE": 33,
        "BA": 3340,
        "MG": 4950,
        "ES": 277,
        "RJ": 229,
        "SP": 1157,
        "PR": 884,
        "SC": 177,
        "RS": 100,
        "MS": 640,
        "MT": 6206,
        "GO": 1480,
        "DF": 142
      }
    }
  },
  "meses": [
    "Jan",
    "Fev",
    "Mar",
    "Abr",
    "Mai",
    "Jun",
    "Jul",
    "Ago",
    "Set",
    "Out",
    "Nov",
    "Dez"
  ],
  "fonte": "SINAN microdados (DATASUS/FTP)"
};

const Dados = {
  agentes: [
  {
    "id": "dengue",
    "nome": "Vírus da Dengue (DENV)",
    "tipo": "Vírus",
    "transmissao": [
      "vetor"
    ],
    "gravidade": "media",
    "cid": "A90"
  },
  {
    "id": "lepto",
    "nome": "Leptospira spp.",
    "tipo": "Bactéria",
    "transmissao": [
      "contato_direto",
      "agua_contaminada"
    ],
    "gravidade": "alta",
    "cid": "A27"
  },
  {
    "id": "raiva",
    "nome": "Vírus da Raiva",
    "tipo": "Vírus",
    "transmissao": [
      "mordida"
    ],
    "gravidade": "fatal",
    "cid": "A82"
  },
  {
    "id": "maculosa",
    "nome": "Rickettsia rickettsii",
    "tipo": "Bactéria",
    "transmissao": [
      "vetor"
    ],
    "gravidade": "alta",
    "cid": "A77"
  },
  {
    "id": "hanta",
    "nome": "Vírus Hanta (Hantavirose)",
    "tipo": "Vírus",
    "transmissao": [
      "aerossol",
      "contato_direto"
    ],
    "gravidade": "alta",
    "cid": "A98.5"
  },
  {
    "id": "leishv",
    "nome": "Leishmania (Visceral)",
    "tipo": "Protozoário",
    "transmissao": [
      "vetor"
    ],
    "gravidade": "alta",
    "cid": "B55.0"
  },
  {
    "id": "chagas",
    "nome": "Trypanosoma cruzi",
    "tipo": "Protozoário",
    "transmissao": [
      "vetor",
      "alimento"
    ],
    "gravidade": "alta",
    "cid": "B57"
  },
  {
    "id": "leisht",
    "nome": "Leishmania (Tegumentar)",
    "tipo": "Protozoário",
    "transmissao": [
      "vetor"
    ],
    "gravidade": "media",
    "cid": "B55.1"
  }
],

  hospedeiros: [
  {
    "id": "humano",
    "nome": "Humano",
    "categoria": "humano",
    "icone": "👤"
  },
  {
    "id": "cao",
    "nome": "Cão doméstico",
    "categoria": "domestico",
    "icone": "🐕"
  },
  {
    "id": "bovino",
    "nome": "Bovino",
    "categoria": "domestico",
    "icone": "🐄"
  },
  {
    "id": "suino",
    "nome": "Suíno",
    "categoria": "domestico",
    "icone": "🐖"
  },
  {
    "id": "roedor",
    "nome": "Roedor silvestre",
    "categoria": "silvestre",
    "icone": "🐀"
  },
  {
    "id": "morcego",
    "nome": "Morcego",
    "categoria": "silvestre",
    "icone": "🦇"
  },
  {
    "id": "macaco",
    "nome": "Primata",
    "categoria": "silvestre",
    "icone": "🐒"
  },
  {
    "id": "gamba",
    "nome": "Gambá",
    "categoria": "silvestre",
    "icone": "🦝"
  },
  {
    "id": "carrapato",
    "nome": "Carrapato (Amblyomma)",
    "categoria": "vetor",
    "icone": "🕷"
  },
  {
    "id": "aedes",
    "nome": "Aedes aegypti",
    "categoria": "vetor",
    "icone": "🦟"
  },
  {
    "id": "flebotomineo",
    "nome": "Mosquito-palha",
    "categoria": "vetor",
    "icone": "🦟"
  },
  {
    "id": "barbeiro",
    "nome": "Barbeiro (triatomíneo)",
    "categoria": "vetor",
    "icone": "🪲"
  }
],

  arestas: [
  {
    "source": "aedes",
    "target": "dengue",
    "tipo": "vetor",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "dengue",
    "target": "humano",
    "tipo": "hospedeiro_final",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "roedor",
    "target": "lepto",
    "tipo": "reservatorio",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "bovino",
    "target": "lepto",
    "tipo": "reservatorio",
    "peso": 4,
    "origem": "literatura"
  },
  {
    "source": "suino",
    "target": "lepto",
    "tipo": "reservatorio",
    "peso": 3,
    "origem": "literatura"
  },
  {
    "source": "cao",
    "target": "lepto",
    "tipo": "reservatorio",
    "peso": 3,
    "origem": "literatura"
  },
  {
    "source": "lepto",
    "target": "humano",
    "tipo": "hospedeiro_final",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "morcego",
    "target": "raiva",
    "tipo": "reservatorio",
    "peso": 5,
    "origem": "oficial"
  },
  {
    "source": "cao",
    "target": "raiva",
    "tipo": "reservatorio",
    "peso": 4,
    "origem": "oficial"
  },
  {
    "source": "macaco",
    "target": "raiva",
    "tipo": "reservatorio",
    "peso": 3,
    "origem": "oficial"
  },
  {
    "source": "raiva",
    "target": "humano",
    "tipo": "hospedeiro_final",
    "peso": 5,
    "origem": "oficial"
  },
  {
    "source": "carrapato",
    "target": "maculosa",
    "tipo": "vetor",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "roedor",
    "target": "carrapato",
    "tipo": "reservatorio",
    "peso": 3,
    "origem": "literatura"
  },
  {
    "source": "maculosa",
    "target": "humano",
    "tipo": "hospedeiro_final",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "roedor",
    "target": "hanta",
    "tipo": "reservatorio",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "hanta",
    "target": "humano",
    "tipo": "hospedeiro_final",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "cao",
    "target": "leishv",
    "tipo": "reservatorio",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "flebotomineo",
    "target": "leishv",
    "tipo": "vetor",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "leishv",
    "target": "humano",
    "tipo": "hospedeiro_final",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "roedor",
    "target": "leisht",
    "tipo": "reservatorio",
    "peso": 4,
    "origem": "literatura"
  },
  {
    "source": "gamba",
    "target": "leisht",
    "tipo": "reservatorio",
    "peso": 3,
    "origem": "literatura"
  },
  {
    "source": "flebotomineo",
    "target": "leisht",
    "tipo": "vetor",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "leisht",
    "target": "humano",
    "tipo": "hospedeiro_final",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "barbeiro",
    "target": "chagas",
    "tipo": "vetor",
    "peso": 5,
    "origem": "literatura"
  },
  {
    "source": "gamba",
    "target": "chagas",
    "tipo": "reservatorio",
    "peso": 4,
    "origem": "literatura"
  },
  {
    "source": "chagas",
    "target": "humano",
    "tipo": "hospedeiro_final",
    "peso": 5,
    "origem": "literatura"
  }
],

  coocorrencia: {
  "roedor": {
    "titulo": "Roedor silvestre — reservatório múltiplo",
    "doencas": [
      "lepto",
      "hanta",
      "leisht",
      "maculosa"
    ],
    "nota": "O roedor silvestre atua como reservatório de quatro zoonoses simultaneamente (Leptospirose, Hantavirose e Leishmaniose Tegumentar diretamente; Febre Maculosa via carrapato). Essa convergência evidencia uma comunidade de transmissão ligada a um único tipo de hospedeiro — padrão central na análise de redes zoonóticas."
  }
},

  cores: {"humano": "#2563eb", "domestico": "#16a34a", "silvestre": "#d97706", "vetor": "#e11d48", "Bactéria": "#7c3aed", "Vírus": "#0891b2", "Protozoário": "#65a30d"},

  viaLabel: {
  "contato_direto": "Contato direto",
  "agua_contaminada": "Água/solo contaminado",
  "mordida": "Mordida",
  "vetor": "Vetor artrópode",
  "alimento": "Alimento contaminado",
  "aerossol": "Aerossol (excretas)"
},
};