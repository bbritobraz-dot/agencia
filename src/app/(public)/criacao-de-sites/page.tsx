import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { CIDADES_SITES } from '@/config/cidades-sites';
import { IBGE_ANO_CEMPRE } from '@/config/cidades-ibge';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import { fmt } from '@/lib/cidades';
import { CidadeProjetos } from '@/components/public/CidadeParts';

export const metadata: Metadata = pageMetadata({
  title: 'Criação de sites no Oeste do Paraná',
  description:
    'Criação de sites para empresas de Cascavel, Foz do Iguaçu, Toledo e mais 37 cidades do Oeste do Paraná. Veja projetos da RUNA e escolha a sua cidade.',
  path: '/criacao-de-sites',
  image: '/og/sites-e-landing-pages.jpg',
});

// Ordem das microrregiões na página
const MICRORREGIOES = ['Foz do Iguaçu', 'Cascavel', 'Toledo'];

export default function CriacaoDeSitesPage() {
  const totalEmpresas = CIDADES_SITES.reduce((acc, c) => acc + c.empresas, 0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/criacao-de-sites#collection`,
        url: `${SITE_URL}/criacao-de-sites`,
        name: 'Criação de sites no Oeste do Paraná',
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: CIDADES_SITES.length,
          itemListElement: CIDADES_SITES.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: `Criação de sites em ${c.nome}`,
            url: `${SITE_URL}/criacao-de-sites/${c.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Criação de sites', item: `${SITE_URL}/criacao-de-sites` },
        ],
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b border-[#27594F] bg-runa-pattern-dark py-14 text-white lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C97F38]/40 bg-[#C97F38]/15 px-4 py-1.5 text-xs font-semibold text-[#C97F38]">
            <MapPin className="h-4 w-4" />
            {CIDADES_SITES.length} cidades do Oeste do Paraná
          </div>
          <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">Criação de sites no Oeste do Paraná</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E8E7DF]/90">
            A RUNA é de Foz do Iguaçu e faz sites para empresas de toda a região. Cada cidade tem um mercado diferente: Foz vive de
            turismo, Cascavel é polo de saúde e serviços, Toledo e Palotina giram em torno da agroindústria, e as cidades menores
            disputam clientes com os polos vizinhos. Escolha a sua cidade para ver o que funciona aí e os projetos que já fizemos.
          </p>
          <p className="mt-4 text-sm text-[#C1C0AC]">
            Juntas, estas {CIDADES_SITES.length} cidades somam {fmt(totalEmpresas)} empresas ativas (IBGE, CEMPRE {IBGE_ANO_CEMPRE}).
          </p>
        </div>
      </section>

      <section className="border-b border-[#d8d7cf] bg-[#fcfae5] py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {MICRORREGIOES.map((micro) => {
            const lista = CIDADES_SITES.filter((c) => c.microrregiao === micro);
            if (lista.length === 0) return null;
            return (
              <div key={micro}>
                <h2 className="font-display text-2xl text-[#1c1c10] sm:text-3xl">Região de {micro}</h2>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {lista.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/criacao-de-sites/${c.slug}`}
                        className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-[#d8d7cf] bg-[#E8E7DF]/60 p-4 transition-all hover:border-[#27594F] hover:bg-[#E8E7DF]"
                      >
                        <span>
                          <span className="block text-sm font-bold text-[#1c1c10] group-hover:text-[#27594F]">Sites em {c.nome}</span>
                          <span className="mt-0.5 block text-xs text-[#4c524b]">
                            {fmt(c.populacao)} hab. · {fmt(c.empresas)} empresas
                          </span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#27594F] transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#E8E7DF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-3xl text-[#1c1c10] sm:text-4xl">Alguns sites que fizemos</h2>
            <Link href="/solucoes/sites-e-landing-pages" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#27594F] hover:text-[#C97F38]">
              Como fazemos sites
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <CidadeProjetos ids={['tankent', 'porto-seguro-destinos', 'bellatrix', 'olivertur', 'samara-academy', 'tamara-rahall']} />
        </div>
      </section>
    </div>
  );
}
