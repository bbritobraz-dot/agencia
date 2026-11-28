#!/usr/bin/env node
/**
 * Gera src/config/cidades-ibge.ts com dados oficiais das 40 maiores cidades do Oeste do Paraná.
 *
 * Fontes:
 *  - Municípios da mesorregião Oeste Paranaense (4106): API de Localidades do IBGE
 *  - População: Censo 2022 (SIDRA, tabela 4709)
 *  - Empresas, unidades locais e pessoal ocupado: CEMPRE (SIDRA, tabelas 9509 e 9528, último ano)
 *  - PIB municipal: SIDRA, tabela 5938 (último ano)
 *  - Coordenadas: github.com/kelvins/municipios-brasileiros (só para calcular cidades vizinhas e distâncias)
 *
 * Uso: node scripts/cidades-ibge.mjs  (refaça quando o IBGE publicar um ano novo do CEMPRE)
 */
import { writeFileSync } from 'node:fs';

const LIMITE = 40;
const SIDRA = 'https://apisidra.ibge.gov.br/values';

// Seções da CNAE 2.0 que interessam para falar de site (id da categoria no SIDRA → rótulo curto)
const SECOES = {
  116830: 'Agro, pecuária e pesca',
  116910: 'Indústria',
  117329: 'Construção',
  117363: 'Comércio e oficinas',
  117484: 'Transporte e logística',
  117543: 'Hotéis, bares e restaurantes',
  117666: 'Imobiliárias',
  117673: 'Serviços profissionais e técnicos',
  117788: 'Educação',
  117810: 'Saúde',
  117838: 'Cultura, esporte e lazer',
  117861: 'Serviços pessoais e associações',
};

// Municípios que margeiam o reservatório de Itaipu (lindeiros)
const LINDEIROS = new Set([
  'Foz do Iguaçu', 'Santa Terezinha de Itaipu', 'São Miguel do Iguaçu', 'Itaipulândia', 'Medianeira', 'Missal',
  'Santa Helena', "Diamante D'Oeste", 'São José das Palmeiras', 'Entre Rios do Oeste', 'Marechal Cândido Rondon',
  'Pato Bragado', 'Mercedes', 'Guaíra', 'Terra Roxa',
]);

const get = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
};
const num = (v) => (/^\d+$/.test(v) ? Number(v) : null);
const slugify = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/'/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const municipios = await get('https://servicodados.ibge.gov.br/api/v1/localidades/mesorregioes/4106/municipios');
const ids = municipios.map((m) => m.id).join(',');

const [pop, cempre, setores, pib, coordsCsv] = await Promise.all([
  get(`${SIDRA}/t/4709/n6/${ids}/v/93/p/2022`),
  get(`${SIDRA}/t/9509/n6/${ids}/v/706,367,707/p/last`),
  get(`${SIDRA}/t/9528/n6/${ids}/v/706/p/last/c12762/${Object.keys(SECOES).join(',')}`),
  get(`${SIDRA}/t/5938/n6/${ids}/v/37/p/last`),
  fetch('https://raw.githubusercontent.com/kelvins/municipios-brasileiros/main/csv/municipios.csv').then((r) => r.text()),
]);

const anoCempre = Number(cempre[1].D3N);
const anoPib = Number(pib[1].D3N);
const coords = new Map(
  coordsCsv.split('\n').slice(1).filter(Boolean).map((l) => {
    const [id, , lat, lon] = l.split(',');
    return [id, [Number(lat), Number(lon)]];
  }),
);

const porId = new Map(municipios.map((m) => [String(m.id), { m, setores: {} }]));
for (const r of pop.slice(1)) porId.get(r.D1C).populacao = num(r.V);
for (const r of pib.slice(1)) porId.get(r.D1C).pibMil = num(r.V);
for (const r of cempre.slice(1)) {
  const k = { 706: 'unidadesLocais', 367: 'empresas', 707: 'pessoalOcupado' }[r.D2C];
  porId.get(r.D1C)[k] = num(r.V);
}
for (const r of setores.slice(1)) porId.get(r.D1C).setores[SECOES[r.D4C]] = num(r.V) ?? 0;

const km = (a, b) => {
  const rad = (x) => (x * Math.PI) / 180;
  const h = Math.sin(rad(b[0] - a[0]) / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(rad(b[1] - a[1]) / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)));
};

const lista = [...porId.values()].sort((a, b) => b.populacao - a.populacao).slice(0, LIMITE);
const foz = coords.get(String(lista.find((c) => c.m.nome === 'Foz do Iguaçu').m.id));

const cidades = lista.map((c) => {
  const pos = coords.get(String(c.m.id));
  const vizinhas = lista
    .filter((o) => o !== c)
    .map((o) => ({ slug: `${slugify(o.m.nome)}-pr`, km: km(pos, coords.get(String(o.m.id))) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, 5);
  const setoresOrdenados = Object.entries(c.setores).sort((a, b) => b[1] - a[1]);
  return {
    slug: `${slugify(c.m.nome)}-pr`,
    nome: c.m.nome,
    uf: 'PR',
    ibge: c.m.id,
    microrregiao: c.m.microrregiao.nome,
    populacao: c.populacao,
    empresas: c.empresas,
    unidadesLocais: c.unidadesLocais,
    pessoalOcupado: c.pessoalOcupado,
    pibMil: c.pibMil,
    setores: Object.fromEntries(setoresOrdenados),
    lindeiroItaipu: LINDEIROS.has(c.m.nome),
    kmFoz: km(pos, foz),
    vizinhas,
  };
});

const out = `/**
 * DADOS OFICIAIS DAS CIDADES (gerado por scripts/cidades-ibge.mjs — não editar à mão)
 * População: Censo 2022 · Empresas e unidades locais: CEMPRE ${anoCempre} · PIB: ${anoPib} (IBGE)
 * Gerado em ${new Date().toISOString().slice(0, 10)}.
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

export const IBGE_ANO_CEMPRE = ${anoCempre};
export const IBGE_ANO_PIB = ${anoPib};

export const CIDADES_IBGE: CidadeIbge[] = ${JSON.stringify(cidades, null, 2)};
`;

writeFileSync(new URL('../src/config/cidades-ibge.ts', import.meta.url), out);
console.log(`${cidades.length} cidades gravadas (CEMPRE ${anoCempre}, PIB ${anoPib}).`);
