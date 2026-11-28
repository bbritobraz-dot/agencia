/**
 * DADOS OFICIAIS DAS CIDADES (gerado por scripts/cidades-ibge.mjs — não editar à mão)
 * População: Censo 2022 · Empresas e unidades locais: CEMPRE 2024 · PIB: 2023 (IBGE)
 * Gerado em 2026-11-28.
 */

export interface CidadeIbge {
  slug: string;
  nome: string;
  uf: 'PR';
  ibge: number;
  microrregiao: string;
  populacao: number;
  /** Empresas e outras organizações atuantes (CEMPRE) */
  empresas: number;
  unidadesLocais: number;
  pessoalOcupado: number;
  /** PIB a preços correntes, em R$ mil */
  pibMil: number;
  /** Unidades locais por seção da CNAE, da maior para a menor */
  setores: Record<string, number>;
  lindeiroItaipu: boolean;
  kmFoz: number;
  /** As 5 cidades da lista mais próximas, em linha reta */
  vizinhas: { slug: string; km: number }[];
}

export const IBGE_ANO_CEMPRE = 2024;
export const IBGE_ANO_PIB = 2023;

export const CIDADES_IBGE: CidadeIbge[] = [
  {
    "slug": "cascavel-pr",
    "nome": "Cascavel",
    "uf": "PR",
    "ibge": 4104808,
    "microrregiao": "Cascavel",
    "populacao": 348051,
    "empresas": 32118,
    "unidadesLocais": 33807,
    "pessoalOcupado": 167171,
    "pibMil": 19204178,
    "setores": {
      "Comércio e oficinas": 10446,
      "Serviços profissionais e técnicos": 3406,
      "Construção": 2853,
      "Saúde": 2568,
      "Indústria": 2267,
      "Transporte e logística": 1596,
      "Serviços pessoais e associações": 1456,
      "Hotéis, bares e restaurantes": 1294,
      "Imobiliárias": 1213,
      "Educação": 930,
      "Cultura, esporte e lazer": 446,
      "Agro, pecuária e pesca": 261
    },
    "lindeiroItaipu": false,
    "kmFoz": 130,
    "vizinhas": [
      {
        "slug": "santa-tereza-do-oeste-pr",
        "km": 20
      },
      {
        "slug": "corbelia-pr",
        "km": 24
      },
      {
        "slug": "lindoeste-pr",
        "km": 36
      },
      {
        "slug": "braganey-pr",
        "km": 37
      },
      {
        "slug": "toledo-pr",
        "km": 38
      }
    ]
  },
  {
    "slug": "foz-do-iguacu-pr",
    "nome": "Foz do Iguaçu",
    "uf": "PR",
    "ibge": 4108304,
    "microrregiao": "Foz do Iguaçu",
    "populacao": 285415,
    "empresas": 19905,
    "unidadesLocais": 20856,
    "pessoalOcupado": 97421,
    "pibMil": 16973251,
    "setores": {
      "Comércio e oficinas": 6870,
      "Serviços profissionais e técnicos": 1688,
      "Saúde": 1627,
      "Construção": 1427,
      "Hotéis, bares e restaurantes": 1390,
      "Serviços pessoais e associações": 1348,
      "Transporte e logística": 992,
      "Indústria": 697,
      "Imobiliárias": 669,
      "Educação": 617,
      "Cultura, esporte e lazer": 407,
      "Agro, pecuária e pesca": 65
    },
    "lindeiroItaipu": true,
    "kmFoz": 0,
    "vizinhas": [
      {
        "slug": "santa-terezinha-de-itaipu-pr",
        "km": 21
      },
      {
        "slug": "sao-miguel-do-iguacu-pr",
        "km": 41
      },
      {
        "slug": "itaipulandia-pr",
        "km": 53
      },
      {
        "slug": "medianeira-pr",
        "km": 56
      },
      {
        "slug": "serranopolis-do-iguacu-pr",
        "km": 56
      }
    ]
  },
  {
    "slug": "toledo-pr",
    "nome": "Toledo",
    "uf": "PR",
    "ibge": 4127700,
    "microrregiao": "Toledo",
    "populacao": 150470,
    "empresas": 12233,
    "unidadesLocais": 12747,
    "pessoalOcupado": 81274,
    "pibMil": 9508572,
    "setores": {
      "Comércio e oficinas": 3848,
      "Indústria": 1208,
      "Serviços profissionais e técnicos": 1003,
      "Construção": 968,
      "Saúde": 759,
      "Transporte e logística": 722,
      "Serviços pessoais e associações": 704,
      "Hotéis, bares e restaurantes": 625,
      "Imobiliárias": 428,
      "Educação": 389,
      "Cultura, esporte e lazer": 221,
      "Agro, pecuária e pesca": 187
    },
    "lindeiroItaipu": false,
    "kmFoz": 124,
    "vizinhas": [
      {
        "slug": "ouro-verde-do-oeste-pr",
        "km": 18
      },
      {
        "slug": "sao-pedro-do-iguacu-pr",
        "km": 26
      },
      {
        "slug": "tupassi-pr",
        "km": 28
      },
      {
        "slug": "maripa-pr",
        "km": 35
      },
      {
        "slug": "nova-santa-rosa-pr",
        "km": 36
      }
    ]
  },
  {
    "slug": "marechal-candido-rondon-pr",
    "nome": "Marechal Cândido Rondon",
    "uf": "PR",
    "ibge": 4114609,
    "microrregiao": "Toledo",
    "populacao": 55836,
    "empresas": 3983,
    "unidadesLocais": 4118,
    "pessoalOcupado": 24056,
    "pibMil": 3919007,
    "setores": {
      "Comércio e oficinas": 1387,
      "Indústria": 377,
      "Serviços pessoais e associações": 337,
      "Transporte e logística": 278,
      "Serviços profissionais e técnicos": 272,
      "Saúde": 214,
      "Construção": 186,
      "Hotéis, bares e restaurantes": 168,
      "Educação": 120,
      "Cultura, esporte e lazer": 111,
      "Imobiliárias": 109,
      "Agro, pecuária e pesca": 62
    },
    "lindeiroItaipu": true,
    "kmFoz": 122,
    "vizinhas": [
      {
        "slug": "nova-santa-rosa-pr",
        "km": 14
      },
      {
        "slug": "mercedes-pr",
        "km": 16
      },
      {
        "slug": "pato-bragado-pr",
        "km": 19
      },
      {
        "slug": "entre-rios-do-oeste-pr",
        "km": 25
      },
      {
        "slug": "maripa-pr",
        "km": 28
      }
    ]
  },
  {
    "slug": "medianeira-pr",
    "nome": "Medianeira",
    "uf": "PR",
    "ibge": 4115804,
    "microrregiao": "Foz do Iguaçu",
    "populacao": 54369,
    "empresas": 3771,
    "unidadesLocais": 3880,
    "pessoalOcupado": 26686,
    "pibMil": 3007596,
    "setores": {
      "Comércio e oficinas": 1261,
      "Transporte e logística": 329,
      "Indústria": 287,
      "Saúde": 285,
      "Serviços pessoais e associações": 274,
      "Serviços profissionais e técnicos": 272,
      "Construção": 209,
      "Imobiliárias": 176,
      "Hotéis, bares e restaurantes": 150,
      "Educação": 95,
      "Cultura, esporte e lazer": 63,
      "Agro, pecuária e pesca": 39
    },
    "lindeiroItaipu": true,
    "kmFoz": 56,
    "vizinhas": [
      {
        "slug": "serranopolis-do-iguacu-pr",
        "km": 10
      },
      {
        "slug": "matelandia-pr",
        "km": 11
      },
      {
        "slug": "sao-miguel-do-iguacu-pr",
        "km": 16
      },
      {
        "slug": "itaipulandia-pr",
        "km": 27
      },
      {
        "slug": "missal-pr",
        "km": 28
      }
    ]
  },
  {
    "slug": "assis-chateaubriand-pr",
    "nome": "Assis Chateaubriand",
    "uf": "PR",
    "ibge": 4102000,
    "microrregiao": "Toledo",
    "populacao": 36808,
    "empresas": 2120,
    "unidadesLocais": 2200,
    "pessoalOcupado": 12744,
    "pibMil": 2033731,
    "setores": {
      "Comércio e oficinas": 876,
      "Serviços pessoais e associações": 210,
      "Indústria": 181,
      "Saúde": 153,
      "Serviços profissionais e técnicos": 152,
      "Transporte e logística": 108,
      "Hotéis, bares e restaurantes": 95,
      "Construção": 71,
      "Agro, pecuária e pesca": 55,
      "Imobiliárias": 45,
      "Educação": 42,
      "Cultura, esporte e lazer": 40
    },
    "lindeiroItaipu": false,
    "kmFoz": 165,
    "vizinhas": [
      {
        "slug": "jesuitas-pr",
        "km": 14
      },
      {
        "slug": "tupassi-pr",
        "km": 19
      },
      {
        "slug": "formosa-do-oeste-pr",
        "km": 25
      },
      {
        "slug": "nova-aurora-pr",
        "km": 29
      },
      {
        "slug": "cafelandia-pr",
        "km": 30
      }
    ]
  },
  {
    "slug": "palotina-pr",
    "nome": "Palotina",
    "uf": "PR",
    "ibge": 4117909,
    "microrregiao": "Toledo",
    "populacao": 35011,
    "empresas": 2511,
    "unidadesLocais": 2612,
    "pessoalOcupado": 22823,
    "pibMil": 3698095,
    "setores": {
      "Comércio e oficinas": 827,
      "Indústria": 261,
      "Transporte e logística": 195,
      "Serviços pessoais e associações": 186,
      "Saúde": 173,
      "Serviços profissionais e técnicos": 151,
      "Hotéis, bares e restaurantes": 111,
      "Construção": 109,
      "Agro, pecuária e pesca": 92,
      "Educação": 79,
      "Imobiliárias": 60,
      "Cultura, esporte e lazer": 49
    },
    "lindeiroItaipu": false,
    "kmFoz": 158,
    "vizinhas": [
      {
        "slug": "maripa-pr",
        "km": 15
      },
      {
        "slug": "nova-santa-rosa-pr",
        "km": 23
      },
      {
        "slug": "terra-roxa-pr",
        "km": 30
      },
      {
        "slug": "assis-chateaubriand-pr",
        "km": 35
      },
      {
        "slug": "marechal-candido-rondon-pr",
        "km": 37
      }
    ]
  },
  {
    "slug": "guaira-pr",
    "nome": "Guaíra",
    "uf": "PR",
    "ibge": 4108809,
    "microrregiao": "Toledo",
    "populacao": 32097,
    "empresas": 1656,
    "unidadesLocais": 1696,
    "pessoalOcupado": 7589,
    "pibMil": 1438846,
    "setores": {
      "Comércio e oficinas": 638,
      "Serviços pessoais e associações": 180,
      "Indústria": 116,
      "Saúde": 113,
      "Transporte e logística": 104,
      "Hotéis, bares e restaurantes": 104,
      "Serviços profissionais e técnicos": 79,
      "Educação": 63,
      "Construção": 51,
      "Cultura, esporte e lazer": 40,
      "Agro, pecuária e pesca": 28,
      "Imobiliárias": 26
    },
    "lindeiroItaipu": true,
    "kmFoz": 165,
    "vizinhas": [
      {
        "slug": "terra-roxa-pr",
        "km": 18
      },
      {
        "slug": "mercedes-pr",
        "km": 42
      },
      {
        "slug": "palotina-pr",
        "km": 48
      },
      {
        "slug": "nova-santa-rosa-pr",
        "km": 53
      },
      {
        "slug": "marechal-candido-rondon-pr",
        "km": 56
      }
    ]
  },
  {
    "slug": "sao-miguel-do-iguacu-pr",
    "nome": "São Miguel do Iguaçu",
    "uf": "PR",
    "ibge": 4125704,
    "microrregiao": "Foz do Iguaçu",
    "populacao": 29122,
    "empresas": 1542,
    "unidadesLocais": 1583,
    "pessoalOcupado": 9405,
    "pibMil": 1484412,
    "setores": {
      "Comércio e oficinas": 495,
      "Serviços pessoais e associações": 168,
      "Indústria": 152,
      "Saúde": 102,
      "Serviços profissionais e técnicos": 99,
      "Transporte e logística": 90,
      "Construção": 82,
      "Agro, pecuária e pesca": 75,
      "Hotéis, bares e restaurantes": 53,
      "Educação": 49,
      "Cultura, esporte e lazer": 31,
      "Imobiliárias": 20
    },
    "lindeiroItaipu": true,
    "kmFoz": 41,
    "vizinhas": [
      {
        "slug": "medianeira-pr",
        "km": 16
      },
      {
        "slug": "santa-terezinha-de-itaipu-pr",
        "km": 19
      },
      {
        "slug": "serranopolis-do-iguacu-pr",
        "km": 19
      },
      {
        "slug": "itaipulandia-pr",
        "km": 24
      },
      {
        "slug": "matelandia-pr",
        "km": 27
      }
    ]
  },
  {
    "slug": "santa-helena-pr",
    "nome": "Santa Helena",
    "uf": "PR",
    "ibge": 4123501,
    "microrregiao": "Toledo",
    "populacao": 25492,
    "empresas": 1446,
    "unidadesLocais": 1496,
    "pessoalOcupado": 7277,
    "pibMil": 1641044,
    "setores": {
      "Comércio e oficinas": 434,
      "Serviços pessoais e associações": 170,
      "Indústria": 142,
      "Transporte e logística": 112,
      "Construção": 103,
      "Saúde": 97,
      "Serviços profissionais e técnicos": 90,
      "Hotéis, bares e restaurantes": 65,
      "Educação": 54,
      "Agro, pecuária e pesca": 52,
      "Cultura, esporte e lazer": 32,
      "Imobiliárias": 23
    },
    "lindeiroItaipu": true,
    "kmFoz": 80,
    "vizinhas": [
      {
        "slug": "entre-rios-do-oeste-pr",
        "km": 20
      },
      {
        "slug": "missal-pr",
        "km": 27
      },
      {
        "slug": "pato-bragado-pr",
        "km": 28
      },
      {
        "slug": "itaipulandia-pr",
        "km": 31
      },
      {
        "slug": "marechal-candido-rondon-pr",
        "km": 44
      }
    ]
  },
  {
    "slug": "santa-terezinha-de-itaipu-pr",
    "nome": "Santa Terezinha de Itaipu",
    "uf": "PR",
    "ibge": 4124053,
    "microrregiao": "Foz do Iguaçu",
    "populacao": 24262,
    "empresas": 1075,
    "unidadesLocais": 1091,
    "pessoalOcupado": 5205,
    "pibMil": 765144,
    "setores": {
      "Comércio e oficinas": 387,
      "Indústria": 119,
      "Serviços pessoais e associações": 106,
      "Transporte e logística": 69,
      "Saúde": 68,
      "Construção": 61,
      "Serviços profissionais e técnicos": 57,
      "Hotéis, bares e restaurantes": 35,
      "Educação": 32,
      "Cultura, esporte e lazer": 24,
      "Imobiliárias": 21,
      "Agro, pecuária e pesca": 8
    },
    "lindeiroItaipu": true,
    "kmFoz": 21,
    "vizinhas": [
      {
        "slug": "sao-miguel-do-iguacu-pr",
        "km": 19
      },
      {
        "slug": "foz-do-iguacu-pr",
        "km": 21
      },
      {
        "slug": "medianeira-pr",
        "km": 35
      },
      {
        "slug": "itaipulandia-pr",
        "km": 35
      },
      {
        "slug": "serranopolis-do-iguacu-pr",
        "km": 36
      }
    ]
  },
  {
    "slug": "cafelandia-pr",
    "nome": "Cafelândia",
    "uf": "PR",
    "ibge": 4103453,
    "microrregiao": "Cascavel",
    "populacao": 18997,
    "empresas": 1148,
    "unidadesLocais": 1174,
    "pessoalOcupado": 12782,
    "pibMil": 2697734,
    "setores": {
      "Comércio e oficinas": 401,
      "Transporte e logística": 156,
      "Indústria": 110,
      "Serviços pessoais e associações": 79,
      "Construção": 69,
      "Saúde": 53,
      "Serviços profissionais e técnicos": 46,
      "Hotéis, bares e restaurantes": 37,
      "Educação": 27,
      "Agro, pecuária e pesca": 26,
      "Imobiliárias": 21,
      "Cultura, esporte e lazer": 19
    },
    "lindeiroItaipu": false,
    "kmFoz": 163,
    "vizinhas": [
      {
        "slug": "nova-aurora-pr",
        "km": 12
      },
      {
        "slug": "tupassi-pr",
        "km": 19
      },
      {
        "slug": "corbelia-pr",
        "km": 20
      },
      {
        "slug": "jesuitas-pr",
        "km": 27
      },
      {
        "slug": "assis-chateaubriand-pr",
        "km": 30
      }
    ]
  },
  {
    "slug": "matelandia-pr",
    "nome": "Matelândia",
    "uf": "PR",
    "ibge": 4115606,
    "microrregiao": "Foz do Iguaçu",
    "populacao": 18450,
    "empresas": 928,
    "unidadesLocais": 949,
    "pessoalOcupado": 13062,
    "pibMil": 1440815,
    "setores": {
      "Comércio e oficinas": 286,
      "Serviços pessoais e associações": 124,
      "Indústria": 100,
      "Transporte e logística": 86,
      "Saúde": 56,
      "Construção": 49,
      "Serviços profissionais e técnicos": 46,
      "Educação": 30,
      "Hotéis, bares e restaurantes": 29,
      "Imobiliárias": 24,
      "Agro, pecuária e pesca": 23,
      "Cultura, esporte e lazer": 20
    },
    "lindeiroItaipu": false,
    "kmFoz": 68,
    "vizinhas": [
      {
        "slug": "medianeira-pr",
        "km": 11
      },
      {
        "slug": "serranopolis-do-iguacu-pr",
        "km": 16
      },
      {
        "slug": "ceu-azul-pr",
        "km": 19
      },
      {
        "slug": "vera-cruz-do-oeste-pr",
        "km": 24
      },
      {
        "slug": "sao-miguel-do-iguacu-pr",
        "km": 27
      }
    ]
  },
  {
    "slug": "terra-roxa-pr",
    "nome": "Terra Roxa",
    "uf": "PR",
    "ibge": 4127403,
    "microrregiao": "Toledo",
    "populacao": 18119,
    "empresas": 1105,
    "unidadesLocais": 1145,
    "pessoalOcupado": 4356,
    "pibMil": 921400,
    "setores": {
      "Comércio e oficinas": 398,
      "Indústria": 202,
      "Serviços pessoais e associações": 100,
      "Saúde": 96,
      "Serviços profissionais e técnicos": 58,
      "Transporte e logística": 46,
      "Hotéis, bares e restaurantes": 38,
      "Construção": 37,
      "Educação": 35,
      "Agro, pecuária e pesca": 26,
      "Cultura, esporte e lazer": 14,
      "Imobiliárias": 8
    },
    "lindeiroItaipu": true,
    "kmFoz": 162,
    "vizinhas": [
      {
        "slug": "guaira-pr",
        "km": 18
      },
      {
        "slug": "palotina-pr",
        "km": 30
      },
      {
        "slug": "mercedes-pr",
        "km": 34
      },
      {
        "slug": "nova-santa-rosa-pr",
        "km": 38
      },
      {
        "slug": "maripa-pr",
        "km": 40
      }
    ]
  },
  {
    "slug": "corbelia-pr",
    "nome": "Corbélia",
    "uf": "PR",
    "ibge": 4106308,
    "microrregiao": "Cascavel",
    "populacao": 17470,
    "empresas": 1120,
    "unidadesLocais": 1146,
    "pessoalOcupado": 4634,
    "pibMil": 993480,
    "setores": {
      "Comércio e oficinas": 415,
      "Indústria": 105,
      "Saúde": 100,
      "Transporte e logística": 95,
      "Serviços profissionais e técnicos": 87,
      "Serviços pessoais e associações": 68,
      "Construção": 48,
      "Hotéis, bares e restaurantes": 43,
      "Agro, pecuária e pesca": 32,
      "Educação": 31,
      "Cultura, esporte e lazer": 20,
      "Imobiliárias": 10
    },
    "lindeiroItaipu": false,
    "kmFoz": 153,
    "vizinhas": [
      {
        "slug": "braganey-pr",
        "km": 18
      },
      {
        "slug": "cafelandia-pr",
        "km": 20
      },
      {
        "slug": "cascavel-pr",
        "km": 24
      },
      {
        "slug": "nova-aurora-pr",
        "km": 30
      },
      {
        "slug": "tupassi-pr",
        "km": 31
      }
    ]
  },
  {
    "slug": "capitao-leonidas-marques-pr",
    "nome": "Capitão Leônidas Marques",
    "uf": "PR",
    "ibge": 4104600,
    "microrregiao": "Cascavel",
    "populacao": 14648,
    "empresas": 974,
    "unidadesLocais": 989,
    "pessoalOcupado": 4404,
    "pibMil": 1300220,
    "setores": {
      "Comércio e oficinas": 383,
      "Indústria": 143,
      "Serviços pessoais e associações": 81,
      "Serviços profissionais e técnicos": 60,
      "Construção": 56,
      "Transporte e logística": 56,
      "Hotéis, bares e restaurantes": 48,
      "Saúde": 43,
      "Educação": 27,
      "Cultura, esporte e lazer": 16,
      "Agro, pecuária e pesca": 6,
      "Imobiliárias": 5
    },
    "lindeiroItaipu": false,
    "kmFoz": 98,
    "vizinhas": [
      {
        "slug": "boa-vista-da-aparecida-pr",
        "km": 21
      },
      {
        "slug": "lindoeste-pr",
        "km": 25
      },
      {
        "slug": "tres-barras-do-parana-pr",
        "km": 44
      },
      {
        "slug": "ceu-azul-pr",
        "km": 44
      },
      {
        "slug": "matelandia-pr",
        "km": 46
      }
    ]
  },
  {
    "slug": "nova-aurora-pr",
    "nome": "Nova Aurora",
    "uf": "PR",
    "ibge": 4116703,
    "microrregiao": "Cascavel",
    "populacao": 13765,
    "empresas": 743,
    "unidadesLocais": 767,
    "pessoalOcupado": 4441,
    "pibMil": 1040813,
    "setores": {
      "Comércio e oficinas": 242,
      "Serviços pessoais e associações": 82,
      "Transporte e logística": 68,
      "Indústria": 54,
      "Construção": 47,
      "Saúde": 43,
      "Serviços profissionais e técnicos": 32,
      "Educação": 26,
      "Hotéis, bares e restaurantes": 21,
      "Agro, pecuária e pesca": 17,
      "Cultura, esporte e lazer": 17,
      "Imobiliárias": 10
    },
    "lindeiroItaipu": false,
    "kmFoz": 175,
    "vizinhas": [
      {
        "slug": "cafelandia-pr",
        "km": 12
      },
      {
        "slug": "jesuitas-pr",
        "km": 21
      },
      {
        "slug": "tupassi-pr",
        "km": 26
      },
      {
        "slug": "formosa-do-oeste-pr",
        "km": 27
      },
      {
        "slug": "assis-chateaubriand-pr",
        "km": 29
      }
    ]
  },
  {
    "slug": "guaraniacu-pr",
    "nome": "Guaraniaçu",
    "uf": "PR",
    "ibge": 4109302,
    "microrregiao": "Cascavel",
    "populacao": 13735,
    "empresas": 932,
    "unidadesLocais": 946,
    "pessoalOcupado": 3394,
    "pibMil": 604224,
    "setores": {
      "Comércio e oficinas": 310,
      "Serviços pessoais e associações": 142,
      "Transporte e logística": 111,
      "Serviços profissionais e técnicos": 57,
      "Saúde": 50,
      "Indústria": 48,
      "Construção": 43,
      "Agro, pecuária e pesca": 33,
      "Hotéis, bares e restaurantes": 30,
      "Educação": 27,
      "Cultura, esporte e lazer": 17,
      "Imobiliárias": 8
    },
    "lindeiroItaipu": false,
    "kmFoz": 179,
    "vizinhas": [
      {
        "slug": "ibema-pr",
        "km": 13
      },
      {
        "slug": "catanduvas-pr",
        "km": 31
      },
      {
        "slug": "braganey-pr",
        "km": 40
      },
      {
        "slug": "tres-barras-do-parana-pr",
        "km": 47
      },
      {
        "slug": "corbelia-pr",
        "km": 54
      }
    ]
  },
  {
    "slug": "santa-tereza-do-oeste-pr",
    "nome": "Santa Tereza do Oeste",
    "uf": "PR",
    "ibge": 4124020,
    "microrregiao": "Cascavel",
    "populacao": 13174,
    "empresas": 826,
    "unidadesLocais": 836,
    "pessoalOcupado": 3806,
    "pibMil": 713315,
    "setores": {
      "Comércio e oficinas": 289,
      "Indústria": 144,
      "Serviços pessoais e associações": 87,
      "Construção": 66,
      "Transporte e logística": 41,
      "Serviços profissionais e técnicos": 39,
      "Hotéis, bares e restaurantes": 22,
      "Saúde": 17,
      "Agro, pecuária e pesca": 16,
      "Educação": 13,
      "Imobiliárias": 12,
      "Cultura, esporte e lazer": 9
    },
    "lindeiroItaipu": false,
    "kmFoz": 110,
    "vizinhas": [
      {
        "slug": "cascavel-pr",
        "km": 20
      },
      {
        "slug": "lindoeste-pr",
        "km": 23
      },
      {
        "slug": "ceu-azul-pr",
        "km": 24
      },
      {
        "slug": "vera-cruz-do-oeste-pr",
        "km": 25
      },
      {
        "slug": "sao-pedro-do-iguacu-pr",
        "km": 26
      }
    ]
  },
  {
    "slug": "itaipulandia-pr",
    "nome": "Itaipulândia",
    "uf": "PR",
    "ibge": 4110953,
    "microrregiao": "Foz do Iguaçu",
    "populacao": 11485,
    "empresas": 635,
    "unidadesLocais": 650,
    "pessoalOcupado": 4460,
    "pibMil": 566776,
    "setores": {
      "Comércio e oficinas": 170,
      "Serviços pessoais e associações": 83,
      "Indústria": 70,
      "Construção": 48,
      "Transporte e logística": 40,
      "Agro, pecuária e pesca": 39,
      "Saúde": 37,
      "Serviços profissionais e técnicos": 25,
      "Educação": 22,
      "Imobiliárias": 18,
      "Hotéis, bares e restaurantes": 17,
      "Cultura, esporte e lazer": 13
    },
    "lindeiroItaipu": true,
    "kmFoz": 53,
    "vizinhas": [
      {
        "slug": "missal-pr",
        "km": 7
      },
      {
        "slug": "sao-miguel-do-iguacu-pr",
        "km": 24
      },
      {
        "slug": "medianeira-pr",
        "km": 27
      },
      {
        "slug": "santa-helena-pr",
        "km": 31
      },
      {
        "slug": "matelandia-pr",
        "km": 33
      }
    ]
  },
  {
    "slug": "tres-barras-do-parana-pr",
    "nome": "Três Barras do Paraná",
    "uf": "PR",
    "ibge": 4127858,
    "microrregiao": "Cascavel",
    "populacao": 11135,
    "empresas": 570,
    "unidadesLocais": 578,
    "pessoalOcupado": 2437,
    "pibMil": 453550,
    "setores": {
      "Comércio e oficinas": 194,
      "Serviços pessoais e associações": 93,
      "Transporte e logística": 49,
      "Saúde": 40,
      "Indústria": 35,
      "Serviços profissionais e técnicos": 27,
      "Construção": 20,
      "Educação": 20,
      "Agro, pecuária e pesca": 16,
      "Hotéis, bares e restaurantes": 13,
      "Cultura, esporte e lazer": 7,
      "Imobiliárias": 4
    },
    "lindeiroItaipu": false,
    "kmFoz": 141,
    "vizinhas": [
      {
        "slug": "boa-vista-da-aparecida-pr",
        "km": 23
      },
      {
        "slug": "catanduvas-pr",
        "km": 24
      },
      {
        "slug": "ibema-pr",
        "km": 38
      },
      {
        "slug": "lindoeste-pr",
        "km": 43
      },
      {
        "slug": "capitao-leonidas-marques-pr",
        "km": 44
      }
    ]
  },
  {
    "slug": "ceu-azul-pr",
    "nome": "Céu Azul",
    "uf": "PR",
    "ibge": 4105300,
    "microrregiao": "Foz do Iguaçu",
    "populacao": 11087,
    "empresas": 705,
    "unidadesLocais": 717,
    "pessoalOcupado": 3539,
    "pibMil": 1070583,
    "setores": {
      "Comércio e oficinas": 181,
      "Indústria": 99,
      "Transporte e logística": 91,
      "Serviços pessoais e associações": 74,
      "Construção": 46,
      "Serviços profissionais e técnicos": 35,
      "Saúde": 32,
      "Agro, pecuária e pesca": 28,
      "Educação": 24,
      "Hotéis, bares e restaurantes": 22,
      "Cultura, esporte e lazer": 15,
      "Imobiliárias": 9
    },
    "lindeiroItaipu": false,
    "kmFoz": 86,
    "vizinhas": [
      {
        "slug": "vera-cruz-do-oeste-pr",
        "km": 11
      },
      {
        "slug": "matelandia-pr",
        "km": 19
      },
      {
        "slug": "santa-tereza-do-oeste-pr",
        "km": 24
      },
      {
        "slug": "sao-pedro-do-iguacu-pr",
        "km": 24
      },
      {
        "slug": "medianeira-pr",
        "km": 30
      }
    ]
  },
  {
    "slug": "missal-pr",
    "nome": "Missal",
    "uf": "PR",
    "ibge": 4116059,
    "microrregiao": "Foz do Iguaçu",
    "populacao": 11064,
    "empresas": 760,
    "unidadesLocais": 774,
    "pessoalOcupado": 2688,
    "pibMil": 496708,
    "setores": {
      "Comércio e oficinas": 271,
      "Serviços pessoais e associações": 81,
      "Transporte e logística": 77,
      "Indústria": 72,
      "Serviços profissionais e técnicos": 45,
      "Educação": 29,
      "Saúde": 25,
      "Cultura, esporte e lazer": 25,
      "Construção": 24,
      "Hotéis, bares e restaurantes": 22,
      "Agro, pecuária e pesca": 20,
      "Imobiliárias": 17
    },
    "lindeiroItaipu": true,
    "kmFoz": 60,
    "vizinhas": [
      {
        "slug": "itaipulandia-pr",
        "km": 7
      },
      {
        "slug": "santa-helena-pr",
        "km": 27
      },
      {
        "slug": "medianeira-pr",
        "km": 28
      },
      {
        "slug": "sao-miguel-do-iguacu-pr",
        "km": 29
      },
      {
        "slug": "matelandia-pr",
        "km": 31
      }
    ]
  },
  {
    "slug": "jesuitas-pr",
    "nome": "Jesuítas",
    "uf": "PR",
    "ibge": 4112751,
    "microrregiao": "Toledo",
    "populacao": 10506,
    "empresas": 463,
    "unidadesLocais": 479,
    "pessoalOcupado": 1921,
    "pibMil": 556586,
    "setores": {
      "Comércio e oficinas": 168,
      "Serviços pessoais e associações": 65,
      "Indústria": 46,
      "Construção": 35,
      "Transporte e logística": 32,
      "Serviços profissionais e técnicos": 22,
      "Hotéis, bares e restaurantes": 18,
      "Agro, pecuária e pesca": 16,
      "Saúde": 16,
      "Educação": 8,
      "Cultura, esporte e lazer": 8,
      "Imobiliárias": 4
    },
    "lindeiroItaipu": false,
    "kmFoz": 177,
    "vizinhas": [
      {
        "slug": "formosa-do-oeste-pr",
        "km": 12
      },
      {
        "slug": "assis-chateaubriand-pr",
        "km": 14
      },
      {
        "slug": "nova-aurora-pr",
        "km": 21
      },
      {
        "slug": "tupassi-pr",
        "km": 26
      },
      {
        "slug": "cafelandia-pr",
        "km": 27
      }
    ]
  },
  {
    "slug": "catanduvas-pr",
    "nome": "Catanduvas",
    "uf": "PR",
    "ibge": 4105003,
    "microrregiao": "Cascavel",
    "populacao": 10446,
    "empresas": 402,
    "unidadesLocais": 406,
    "pessoalOcupado": 1881,
    "pibMil": 413685,
    "setores": {
      "Comércio e oficinas": 130,
      "Serviços pessoais e associações": 58,
      "Indústria": 35,
      "Agro, pecuária e pesca": 24,
      "Transporte e logística": 24,
      "Saúde": 19,
      "Educação": 17,
      "Serviços profissionais e técnicos": 14,
      "Hotéis, bares e restaurantes": 12,
      "Construção": 11,
      "Cultura, esporte e lazer": 11,
      "Imobiliárias": 1
    },
    "lindeiroItaipu": false,
    "kmFoz": 148,
    "vizinhas": [
      {
        "slug": "ibema-pr",
        "km": 18
      },
      {
        "slug": "tres-barras-do-parana-pr",
        "km": 24
      },
      {
        "slug": "guaraniacu-pr",
        "km": 31
      },
      {
        "slug": "boa-vista-da-aparecida-pr",
        "km": 36
      },
      {
        "slug": "cascavel-pr",
        "km": 41
      }
    ]
  },
  {
    "slug": "nova-santa-rosa-pr",
    "nome": "Nova Santa Rosa",
    "uf": "PR",
    "ibge": 4117222,
    "microrregiao": "Toledo",
    "populacao": 8322,
    "empresas": 535,
    "unidadesLocais": 542,
    "pessoalOcupado": 2632,
    "pibMil": 484275,
    "setores": {
      "Comércio e oficinas": 139,
      "Indústria": 84,
      "Serviços pessoais e associações": 66,
      "Transporte e logística": 43,
      "Serviços profissionais e técnicos": 30,
      "Saúde": 23,
      "Agro, pecuária e pesca": 22,
      "Construção": 18,
      "Educação": 17,
      "Hotéis, bares e restaurantes": 15,
      "Imobiliárias": 14,
      "Cultura, esporte e lazer": 11
    },
    "lindeiroItaipu": false,
    "kmFoz": 135,
    "vizinhas": [
      {
        "slug": "marechal-candido-rondon-pr",
        "km": 14
      },
      {
        "slug": "maripa-pr",
        "km": 14
      },
      {
        "slug": "mercedes-pr",
        "km": 21
      },
      {
        "slug": "palotina-pr",
        "km": 23
      },
      {
        "slug": "pato-bragado-pr",
        "km": 33
      }
    ]
  },
  {
    "slug": "vera-cruz-do-oeste-pr",
    "nome": "Vera Cruz do Oeste",
    "uf": "PR",
    "ibge": 4128559,
    "microrregiao": "Foz do Iguaçu",
    "populacao": 8215,
    "empresas": 399,
    "unidadesLocais": 408,
    "pessoalOcupado": 1574,
    "pibMil": 335607,
    "setores": {
      "Comércio e oficinas": 144,
      "Serviços pessoais e associações": 55,
      "Transporte e logística": 45,
      "Indústria": 33,
      "Serviços profissionais e técnicos": 25,
      "Saúde": 22,
      "Agro, pecuária e pesca": 14,
      "Educação": 10,
      "Construção": 7,
      "Hotéis, bares e restaurantes": 7,
      "Cultura, esporte e lazer": 7,
      "Imobiliárias": 4
    },
    "lindeiroItaipu": false,
    "kmFoz": 89,
    "vizinhas": [
      {
        "slug": "ceu-azul-pr",
        "km": 11
      },
      {
        "slug": "sao-pedro-do-iguacu-pr",
        "km": 14
      },
      {
        "slug": "matelandia-pr",
        "km": 24
      },
      {
        "slug": "santa-tereza-do-oeste-pr",
        "km": 25
      },
      {
        "slug": "ouro-verde-do-oeste-pr",
        "km": 30
      }
    ]
  },
  {
    "slug": "tupassi-pr",
    "nome": "Tupãssi",
    "uf": "PR",
    "ibge": 4127957,
    "microrregiao": "Toledo",
    "populacao": 8077,
    "empresas": 373,
    "unidadesLocais": 386,
    "pessoalOcupado": 1654,
    "pibMil": 520417,
    "setores": {
      "Comércio e oficinas": 121,
      "Serviços pessoais e associações": 46,
      "Transporte e logística": 38,
      "Indústria": 31,
      "Serviços profissionais e técnicos": 23,
      "Agro, pecuária e pesca": 20,
      "Construção": 15,
      "Saúde": 14,
      "Cultura, esporte e lazer": 11,
      "Educação": 10,
      "Hotéis, bares e restaurantes": 9,
      "Imobiliárias": 5
    },
    "lindeiroItaipu": false,
    "kmFoz": 151,
    "vizinhas": [
      {
        "slug": "assis-chateaubriand-pr",
        "km": 19
      },
      {
        "slug": "cafelandia-pr",
        "km": 19
      },
      {
        "slug": "nova-aurora-pr",
        "km": 26
      },
      {
        "slug": "jesuitas-pr",
        "km": 26
      },
      {
        "slug": "toledo-pr",
        "km": 28
      }
    ]
  },
  {
    "slug": "boa-vista-da-aparecida-pr",
    "nome": "Boa Vista da Aparecida",
    "uf": "PR",
    "ibge": 4103057,
    "microrregiao": "Cascavel",
    "populacao": 7924,
    "empresas": 414,
    "unidadesLocais": 415,
    "pessoalOcupado": 1591,
    "pibMil": 222437,
    "setores": {
      "Comércio e oficinas": 125,
      "Serviços pessoais e associações": 56,
      "Indústria": 42,
      "Construção": 24,
      "Serviços profissionais e técnicos": 24,
      "Saúde": 23,
      "Agro, pecuária e pesca": 15,
      "Educação": 15,
      "Hotéis, bares e restaurantes": 11,
      "Transporte e logística": 10,
      "Cultura, esporte e lazer": 6,
      "Imobiliárias": 5
    },
    "lindeiroItaipu": false,
    "kmFoz": 118,
    "vizinhas": [
      {
        "slug": "capitao-leonidas-marques-pr",
        "km": 21
      },
      {
        "slug": "tres-barras-do-parana-pr",
        "km": 23
      },
      {
        "slug": "lindoeste-pr",
        "km": 25
      },
      {
        "slug": "catanduvas-pr",
        "km": 36
      },
      {
        "slug": "santa-tereza-do-oeste-pr",
        "km": 47
      }
    ]
  },
  {
    "slug": "formosa-do-oeste-pr",
    "nome": "Formosa do Oeste",
    "uf": "PR",
    "ibge": 4108205,
    "microrregiao": "Toledo",
    "populacao": 7635,
    "empresas": 464,
    "unidadesLocais": 476,
    "pessoalOcupado": 1567,
    "pibMil": 405549,
    "setores": {
      "Comércio e oficinas": 222,
      "Serviços pessoais e associações": 60,
      "Indústria": 43,
      "Serviços profissionais e técnicos": 23,
      "Saúde": 20,
      "Construção": 16,
      "Transporte e logística": 14,
      "Agro, pecuária e pesca": 12,
      "Hotéis, bares e restaurantes": 12,
      "Cultura, esporte e lazer": 12,
      "Educação": 6,
      "Imobiliárias": 4
    },
    "lindeiroItaipu": false,
    "kmFoz": 189,
    "vizinhas": [
      {
        "slug": "jesuitas-pr",
        "km": 12
      },
      {
        "slug": "assis-chateaubriand-pr",
        "km": 25
      },
      {
        "slug": "nova-aurora-pr",
        "km": 27
      },
      {
        "slug": "cafelandia-pr",
        "km": 36
      },
      {
        "slug": "tupassi-pr",
        "km": 38
      }
    ]
  },
  {
    "slug": "ouro-verde-do-oeste-pr",
    "nome": "Ouro Verde do Oeste",
    "uf": "PR",
    "ibge": 4117453,
    "microrregiao": "Toledo",
    "populacao": 6785,
    "empresas": 269,
    "unidadesLocais": 276,
    "pessoalOcupado": 1353,
    "pibMil": 297137,
    "setores": {
      "Comércio e oficinas": 94,
      "Serviços pessoais e associações": 39,
      "Indústria": 18,
      "Agro, pecuária e pesca": 16,
      "Construção": 15,
      "Transporte e logística": 15,
      "Saúde": 15,
      "Serviços profissionais e técnicos": 11,
      "Cultura, esporte e lazer": 7,
      "Hotéis, bares e restaurantes": 6,
      "Educação": 5,
      "Imobiliárias": 4
    },
    "lindeiroItaipu": false,
    "kmFoz": 108,
    "vizinhas": [
      {
        "slug": "sao-pedro-do-iguacu-pr",
        "km": 17
      },
      {
        "slug": "toledo-pr",
        "km": 18
      },
      {
        "slug": "marechal-candido-rondon-pr",
        "km": 30
      },
      {
        "slug": "vera-cruz-do-oeste-pr",
        "km": 30
      },
      {
        "slug": "entre-rios-do-oeste-pr",
        "km": 35
      }
    ]
  },
  {
    "slug": "maripa-pr",
    "nome": "Maripá",
    "uf": "PR",
    "ibge": 4115358,
    "microrregiao": "Toledo",
    "populacao": 6555,
    "empresas": 323,
    "unidadesLocais": 333,
    "pessoalOcupado": 1759,
    "pibMil": 535683,
    "setores": {
      "Comércio e oficinas": 89,
      "Serviços pessoais e associações": 62,
      "Indústria": 42,
      "Transporte e logística": 31,
      "Agro, pecuária e pesca": 12,
      "Construção": 12,
      "Cultura, esporte e lazer": 11,
      "Serviços profissionais e técnicos": 9,
      "Educação": 9,
      "Saúde": 9,
      "Hotéis, bares e restaurantes": 8,
      "Imobiliárias": 8
    },
    "lindeiroItaipu": false,
    "kmFoz": 146,
    "vizinhas": [
      {
        "slug": "nova-santa-rosa-pr",
        "km": 14
      },
      {
        "slug": "palotina-pr",
        "km": 15
      },
      {
        "slug": "marechal-candido-rondon-pr",
        "km": 28
      },
      {
        "slug": "assis-chateaubriand-pr",
        "km": 31
      },
      {
        "slug": "mercedes-pr",
        "km": 34
      }
    ]
  },
  {
    "slug": "ibema-pr",
    "nome": "Ibema",
    "uf": "PR",
    "ibge": 4109757,
    "microrregiao": "Cascavel",
    "populacao": 6218,
    "empresas": 315,
    "unidadesLocais": 315,
    "pessoalOcupado": 1531,
    "pibMil": 208091,
    "setores": {
      "Comércio e oficinas": 117,
      "Serviços pessoais e associações": 44,
      "Transporte e logística": 37,
      "Indústria": 27,
      "Serviços profissionais e técnicos": 12,
      "Saúde": 12,
      "Agro, pecuária e pesca": 11,
      "Hotéis, bares e restaurantes": 10,
      "Construção": 9,
      "Educação": 7,
      "Cultura, esporte e lazer": 5,
      "Imobiliárias": 1
    },
    "lindeiroItaipu": false,
    "kmFoz": 165,
    "vizinhas": [
      {
        "slug": "guaraniacu-pr",
        "km": 13
      },
      {
        "slug": "catanduvas-pr",
        "km": 18
      },
      {
        "slug": "braganey-pr",
        "km": 36
      },
      {
        "slug": "tres-barras-do-parana-pr",
        "km": 38
      },
      {
        "slug": "corbelia-pr",
        "km": 46
      }
    ]
  },
  {
    "slug": "mercedes-pr",
    "nome": "Mercedes",
    "uf": "PR",
    "ibge": 4115853,
    "microrregiao": "Toledo",
    "populacao": 5931,
    "empresas": 319,
    "unidadesLocais": 322,
    "pessoalOcupado": 1525,
    "pibMil": 311869,
    "setores": {
      "Comércio e oficinas": 103,
      "Serviços pessoais e associações": 51,
      "Transporte e logística": 25,
      "Indústria": 24,
      "Saúde": 22,
      "Serviços profissionais e técnicos": 12,
      "Construção": 10,
      "Educação": 10,
      "Cultura, esporte e lazer": 10,
      "Hotéis, bares e restaurantes": 9,
      "Agro, pecuária e pesca": 6,
      "Imobiliárias": 5
    },
    "lindeiroItaipu": true,
    "kmFoz": 128,
    "vizinhas": [
      {
        "slug": "marechal-candido-rondon-pr",
        "km": 16
      },
      {
        "slug": "pato-bragado-pr",
        "km": 20
      },
      {
        "slug": "nova-santa-rosa-pr",
        "km": 21
      },
      {
        "slug": "entre-rios-do-oeste-pr",
        "km": 29
      },
      {
        "slug": "terra-roxa-pr",
        "km": 34
      }
    ]
  },
  {
    "slug": "sao-pedro-do-iguacu-pr",
    "nome": "São Pedro do Iguaçu",
    "uf": "PR",
    "ibge": 4125753,
    "microrregiao": "Toledo",
    "populacao": 5784,
    "empresas": 230,
    "unidadesLocais": 240,
    "pessoalOcupado": 973,
    "pibMil": 267877,
    "setores": {
      "Comércio e oficinas": 83,
      "Serviços pessoais e associações": 36,
      "Indústria": 24,
      "Agro, pecuária e pesca": 14,
      "Hotéis, bares e restaurantes": 13,
      "Saúde": 13,
      "Transporte e logística": 10,
      "Serviços profissionais e técnicos": 10,
      "Construção": 9,
      "Educação": 3,
      "Cultura, esporte e lazer": 3,
      "Imobiliárias": 2
    },
    "lindeiroItaipu": false,
    "kmFoz": 100,
    "vizinhas": [
      {
        "slug": "vera-cruz-do-oeste-pr",
        "km": 14
      },
      {
        "slug": "ouro-verde-do-oeste-pr",
        "km": 17
      },
      {
        "slug": "ceu-azul-pr",
        "km": 24
      },
      {
        "slug": "toledo-pr",
        "km": 26
      },
      {
        "slug": "santa-tereza-do-oeste-pr",
        "km": 26
      }
    ]
  },
  {
    "slug": "pato-bragado-pr",
    "nome": "Pato Bragado",
    "uf": "PR",
    "ibge": 4118451,
    "microrregiao": "Toledo",
    "populacao": 5733,
    "empresas": 423,
    "unidadesLocais": 429,
    "pessoalOcupado": 1956,
    "pibMil": 269744,
    "setores": {
      "Comércio e oficinas": 128,
      "Indústria": 67,
      "Serviços pessoais e associações": 50,
      "Transporte e logística": 30,
      "Serviços profissionais e técnicos": 19,
      "Saúde": 19,
      "Construção": 16,
      "Hotéis, bares e restaurantes": 16,
      "Agro, pecuária e pesca": 15,
      "Imobiliárias": 10,
      "Educação": 6,
      "Cultura, esporte e lazer": 5
    },
    "lindeiroItaipu": true,
    "kmFoz": 108,
    "vizinhas": [
      {
        "slug": "entre-rios-do-oeste-pr",
        "km": 9
      },
      {
        "slug": "marechal-candido-rondon-pr",
        "km": 19
      },
      {
        "slug": "mercedes-pr",
        "km": 20
      },
      {
        "slug": "santa-helena-pr",
        "km": 28
      },
      {
        "slug": "nova-santa-rosa-pr",
        "km": 33
      }
    ]
  },
  {
    "slug": "lindoeste-pr",
    "nome": "Lindoeste",
    "uf": "PR",
    "ibge": 4113452,
    "microrregiao": "Cascavel",
    "populacao": 5175,
    "empresas": 213,
    "unidadesLocais": 215,
    "pessoalOcupado": 999,
    "pibMil": 249057,
    "setores": {
      "Comércio e oficinas": 65,
      "Serviços pessoais e associações": 43,
      "Transporte e logística": 21,
      "Indústria": 14,
      "Serviços profissionais e técnicos": 11,
      "Saúde": 10,
      "Construção": 9,
      "Educação": 8,
      "Agro, pecuária e pesca": 6,
      "Hotéis, bares e restaurantes": 5,
      "Cultura, esporte e lazer": 2,
      "Imobiliárias": 1
    },
    "lindeiroItaipu": false,
    "kmFoz": 106,
    "vizinhas": [
      {
        "slug": "santa-tereza-do-oeste-pr",
        "km": 23
      },
      {
        "slug": "capitao-leonidas-marques-pr",
        "km": 25
      },
      {
        "slug": "boa-vista-da-aparecida-pr",
        "km": 25
      },
      {
        "slug": "ceu-azul-pr",
        "km": 30
      },
      {
        "slug": "cascavel-pr",
        "km": 36
      }
    ]
  },
  {
    "slug": "serranopolis-do-iguacu-pr",
    "nome": "Serranópolis do Iguaçu",
    "uf": "PR",
    "ibge": 4126355,
    "microrregiao": "Foz do Iguaçu",
    "populacao": 5007,
    "empresas": 248,
    "unidadesLocais": 252,
    "pessoalOcupado": 938,
    "pibMil": 272573,
    "setores": {
      "Serviços pessoais e associações": 72,
      "Comércio e oficinas": 55,
      "Indústria": 28,
      "Transporte e logística": 19,
      "Agro, pecuária e pesca": 16,
      "Serviços profissionais e técnicos": 8,
      "Construção": 7,
      "Cultura, esporte e lazer": 7,
      "Hotéis, bares e restaurantes": 5,
      "Saúde": 5,
      "Imobiliárias": 1,
      "Educação": 1
    },
    "lindeiroItaipu": false,
    "kmFoz": 56,
    "vizinhas": [
      {
        "slug": "medianeira-pr",
        "km": 10
      },
      {
        "slug": "matelandia-pr",
        "km": 16
      },
      {
        "slug": "sao-miguel-do-iguacu-pr",
        "km": 19
      },
      {
        "slug": "ceu-azul-pr",
        "km": 33
      },
      {
        "slug": "santa-terezinha-de-itaipu-pr",
        "km": 36
      }
    ]
  },
  {
    "slug": "braganey-pr",
    "nome": "Braganey",
    "uf": "PR",
    "ibge": 4103354,
    "microrregiao": "Cascavel",
    "populacao": 4854,
    "empresas": 280,
    "unidadesLocais": 283,
    "pessoalOcupado": 905,
    "pibMil": 261007,
    "setores": {
      "Comércio e oficinas": 105,
      "Serviços pessoais e associações": 36,
      "Indústria": 17,
      "Saúde": 17,
      "Transporte e logística": 16,
      "Serviços profissionais e técnicos": 15,
      "Construção": 13,
      "Educação": 11,
      "Agro, pecuária e pesca": 10,
      "Hotéis, bares e restaurantes": 8,
      "Cultura, esporte e lazer": 4,
      "Imobiliárias": 0
    },
    "lindeiroItaipu": false,
    "kmFoz": 168,
    "vizinhas": [
      {
        "slug": "corbelia-pr",
        "km": 18
      },
      {
        "slug": "cafelandia-pr",
        "km": 30
      },
      {
        "slug": "nova-aurora-pr",
        "km": 35
      },
      {
        "slug": "ibema-pr",
        "km": 36
      },
      {
        "slug": "cascavel-pr",
        "km": 37
      }
    ]
  },
  {
    "slug": "entre-rios-do-oeste-pr",
    "nome": "Entre Rios do Oeste",
    "uf": "PR",
    "ibge": 4107538,
    "microrregiao": "Toledo",
    "populacao": 4575,
    "empresas": 325,
    "unidadesLocais": 335,
    "pessoalOcupado": 1799,
    "pibMil": 420778,
    "setores": {
      "Comércio e oficinas": 90,
      "Indústria": 43,
      "Serviços pessoais e associações": 42,
      "Agro, pecuária e pesca": 27,
      "Transporte e logística": 22,
      "Construção": 15,
      "Saúde": 15,
      "Cultura, esporte e lazer": 12,
      "Serviços profissionais e técnicos": 11,
      "Educação": 10,
      "Hotéis, bares e restaurantes": 8,
      "Imobiliárias": 3
    },
    "lindeiroItaipu": true,
    "kmFoz": 99,
    "vizinhas": [
      {
        "slug": "pato-bragado-pr",
        "km": 9
      },
      {
        "slug": "santa-helena-pr",
        "km": 20
      },
      {
        "slug": "marechal-candido-rondon-pr",
        "km": 25
      },
      {
        "slug": "mercedes-pr",
        "km": 29
      },
      {
        "slug": "ouro-verde-do-oeste-pr",
        "km": 35
      }
    ]
  }
];
