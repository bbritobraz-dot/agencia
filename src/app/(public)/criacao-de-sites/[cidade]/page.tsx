import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, MapPin } from 'lucide-react';
import { CIDADES_SITES, getCidadeSites } from '@/config/cidades-sites';
import { IBGE_ANO_CEMPRE, IBGE_ANO_PIB } from '@/config/cidades-ibge';
import { getSegmentBySlug } from '@/config/segments';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import { descricaoSeo, faqsCidade, fmt, fmtPib, nomeCidade, prioridadesSite, projetosDaCidade } from '@/lib/cidades';
import { CidadeProjetos, CidadeWhatsApp } from '@/components/public/CidadeParts';
import { ContactForm } from '@/components/public/ContactForm';

// Só as cidades publicadas existem; as demais devolvem 404
export const dynamicParams = false;

export async function generateStaticParams() {
  return CIDADES_SITES.map((c) => ({ cidade: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ cidade: string }> }): Promise<Metadata> {
  const { cidade } = await params;
  const c = getCidadeSites(cidade);
  if (!c) return { title: 'Cidade não encontrada' };
  return pageMetadata({
    title: `Criação de sites em ${c.nome} (PR)`,
    description: descricaoSeo(c),
    path: `/criacao-de-sites/${c.slug}`,
    image: '/og/sites-e-landing-pages.jpg',
    imageAlt: `Criação de sites em ${c.nome} com a RUNA`,
  });
}

const SECTION = 'border-b border-[#d8d7cf] py-16 lg:py-20';
const KICKER = 'text-xs font-semibold uppercase tracking-widest text-[#C97F38]';
const H2 = 'mt-2 font-display text-3xl leading-tight text-[#1c1c10] sm:text-4xl';

export default async function CidadePage({ params }: { params: Promise<{ cidade: string }> }) {
  const { cidade } = await params;
  const c = getCidadeSites(cidade);
  if (!c) notFound();

  const url = `${SITE_URL}/criacao-de-sites/${c.slug}`;
  const setores = Object.entries(c.setores).slice(0, 6);
  const maxSetor = setores[0]?.[1] ?? 1;
  const faqs = faqsCidade(c);
  const projetos = projetosDaCidade(c);
  const vizinhas = c.vizinhas.filter((v) => CIDADES_SITES.some((o) => o.slug === v.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `Criação de sites em ${c.nome}`,
        serviceType: 'Criação de sites',
        url,
        description: descricaoSeo(c),
        provider: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'RUNA', url: SITE_URL },
        areaServed: {
          '@type': 'City',
          name: c.nome,
          containedInPlace: { '@type': 'State', name: 'Paraná' },
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.pergunta,
          acceptedAnswer: { '@type': 'Answer', text: f.resposta },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Criação de sites', item: `${SITE_URL}/criacao-de-sites` },
          { '@type': 'ListItem', position: 3, name: c.nome, item: url },
        ],
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1. Topo */}
      <section className="overflow-hidden border-b border-[#27594F] bg-runa-pattern-dark py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/criacao-de-sites"
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C1C0AC] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Cidades atendidas
          </Link>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C97F38]/40 bg-[#C97F38]/15 px-4 py-1.5 text-xs font-semibold text-[#C97F38]">
                <MapPin className="h-4 w-4" />
                {c.nome} · Paraná
              </div>
              <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl">Criação de sites em {c.nome}</h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#E8E7DF]/90">{c.contexto[0]}</p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <CidadeWhatsApp cidade={c.nome} slug={c.slug} />
                <a
                  href="#projetos"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Ver sites que fizemos
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <aside className="rounded-3xl border border-white/10 bg-[#13302a]/60 p-6 shadow-2xl lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C1C0AC]">{c.nome} em números</p>
              <dl className="mt-5 grid grid-cols-2 gap-5">
                <div>
                  <dt className="text-xs text-[#C1C0AC]">Habitantes</dt>
                  <dd className="font-display text-3xl text-white">{fmt(c.populacao)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#C1C0AC]">Empresas ativas</dt>
                  <dd className="font-display text-3xl text-white">{fmt(c.empresas)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#C1C0AC]">Pessoas ocupadas</dt>
                  <dd className="font-display text-2xl text-white">{fmt(c.pessoalOcupado)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#C1C0AC]">PIB</dt>
                  <dd className="font-display text-2xl text-white">{fmtPib(c.pibMil)}</dd>
                </div>
              </dl>
              <p className="mt-5 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-[#C1C0AC]">
                Fonte: IBGE (Censo 2022, Cadastro Central de Empresas {IBGE_ANO_CEMPRE} e PIB dos Municípios {IBGE_ANO_PIB}). Microrregião de {c.microrregiao}.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Contexto + o que o site precisa ter */}
      <section className={`${SECTION} bg-[#fcfae5]`}>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className={KICKER}>— Mercado local</span>
            <h2 className={H2}>O que um site precisa ter para funcionar em {c.nome}</h2>
            <p className="mt-4 text-base leading-relaxed text-[#4c524b]">{c.contexto[1]}</p>
          </div>
          <ul className="grid gap-4 lg:col-span-7">
            {prioridadesSite(c).map((item) => (
              <li key={item.titulo} className="flex items-start gap-4 rounded-2xl border border-[#d8d7cf] bg-[#E8E7DF]/60 p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#27594F] text-white">
                  <Check className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-base font-bold text-[#1c1c10]">{item.titulo}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#4c524b]">{item.texto}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Setores da cidade (CEMPRE) */}
      <section className={`${SECTION} bg-[#E8E7DF]`}>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className={KICKER}>— Onde estão as empresas</span>
            <h2 className={H2}>Os setores que mais têm empresas em {c.nome}</h2>
            <p className="mt-4 text-base leading-relaxed text-[#4c524b]">
              {c.nome} tem {fmt(c.unidadesLocais)} estabelecimentos registrados no IBGE. {setores[0][0]} responde por{' '}
              {Math.round((setores[0][1] / c.unidadesLocais) * 100)}% deles, e{' '}
              {setores
                .slice(1, 3)
                .map(([n]) => n.toLowerCase())
                .join(' e ')}{' '}
              vêm em seguida.
            </p>
          </div>
          <div className="space-y-3 lg:col-span-7">
            {setores.map(([nome, valor]) => (
              <div key={nome}>
                <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold text-[#1c1c10]">{nome}</span>
                  <span className="tabular-nums text-[#4c524b]">{fmt(valor)}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#d8d7cf]">
                  <div className="h-full rounded-full bg-[#27594F]" style={{ width: `${Math.max(4, (valor / maxSetor) * 100)}%` }} />
                </div>
              </div>
            ))}
            <p className="pt-2 text-[11px] text-[#4c524b]">Fonte: IBGE, Cadastro Central de Empresas {IBGE_ANO_CEMPRE} (unidades locais por seção da CNAE).</p>
          </div>
        </div>
      </section>

      {/* 4. Nichos */}
      <section className={`${SECTION} bg-[#fcfae5]`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className={KICKER}>— Para quem fazemos</span>
            <h2 className={H2}>Sites para os negócios de {c.nome}</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {c.nichos.map((n) => {
              const seg = n.segmento ? getSegmentBySlug(n.segmento) : undefined;
              return (
                <article key={n.nome} className="flex flex-col rounded-2xl border border-[#d8d7cf] bg-[#E8E7DF]/60 p-6">
                  <h3 className="font-display text-xl text-[#1c1c10]">{n.nome}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4c524b]">{n.texto}</p>
                  {seg && (
                    <Link
                      href={seg.fullPath}
                      className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#27594F] hover:text-[#C97F38]"
                    >
                      Estratégia para {seg.nicho.toLowerCase()}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Portfólio */}
      <section id="projetos" className={`${SECTION} scroll-mt-20 bg-[#E8E7DF]`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className={KICKER}>— Portfólio</span>
              <h2 className={H2}>Sites feitos pela RUNA</h2>
              <p className="mt-3 text-base text-[#4c524b]">
                Projetos de clientes do Oeste do Paraná e de outras regiões, escolhidos pelos negócios mais comuns em {c.nome}.
              </p>
            </div>
            <Link href="/projetos" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#27594F] hover:text-[#C97F38]">
              Ver todos os projetos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <CidadeProjetos ids={projetos} />
        </div>
      </section>

      {/* 6. Como funciona */}
      <section className={`${SECTION} bg-[#fcfae5]`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className={KICKER}>— Como trabalhamos</span>
            <h2 className={H2}>Do primeiro contato ao site no ar</h2>
          </div>
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {[
              ['Conversa', `Sobre a empresa e os clientes de ${c.nome}.`],
              ['Proposta', 'Escopo, prazo e valores por escrito.'],
              ['Criação', 'Você acompanha e ajusta por um link.'],
              ['No ar', 'Ligado ao Google, WhatsApp e CRM.'],
            ].map(([titulo, texto], i) => (
              <li key={titulo} className="rounded-2xl border border-[#d8d7cf] bg-[#E8E7DF]/60 p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#27594F] font-display text-sm text-[#C97F38]">{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-[#1c1c10]">{titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#4c524b]">{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Perguntas frequentes */}
      <section className={`${SECTION} bg-[#E8E7DF]`}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className={KICKER}>— Dúvidas</span>
          <h2 className={`${H2} mb-8`}>Perguntas sobre criação de sites em {c.nome}</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={f.pergunta} open={i === 0} className="group rounded-2xl border border-[#d8d7cf] bg-[#fcfae5] p-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-bold text-[#1c1c10]">
                  {f.pergunta}
                  <span className="mt-0.5 text-[#C97F38] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#4c524b]">{f.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Formulário */}
      <section id="orcamento" className="bg-runa-pattern-dark py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="text-white lg:col-span-5">
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">Vamos fazer o site da sua empresa em {c.nome}?</h2>
            <p className="mt-4 text-base text-[#E8E7DF]/85">
              Conte o que você precisa. Respondemos com perguntas para entender o seu negócio e, depois, com uma proposta por escrito.
            </p>
            <div className="mt-6">
              <CidadeWhatsApp cidade={c.nome} slug={c.slug} label="Prefiro falar no WhatsApp" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm
              initialService="Sites e Landing Pages"
              origin={{ page: `/criacao-de-sites/${c.slug}`, label: `Criação de sites em ${c.nome}` }}
            />
          </div>
        </div>
      </section>

      {/* 9. Cidades vizinhas */}
      <section className="bg-[#fcfae5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl text-[#1c1c10] sm:text-3xl">Também criamos sites perto de {c.nome}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {vizinhas.map((v) => (
              <Link
                key={v.slug}
                href={`/criacao-de-sites/${v.slug}`}
                className="rounded-full border border-[#d8d7cf] bg-[#E8E7DF]/60 px-4 py-2 text-sm font-semibold text-[#27594F] transition-colors hover:border-[#27594F] hover:bg-[#27594F] hover:text-white"
              >
                {nomeCidade(v.slug)} <span className="font-normal opacity-70">· {v.km} km</span>
              </Link>
            ))}
            <Link
              href="/criacao-de-sites"
              className="rounded-full border border-[#C97F38]/40 px-4 py-2 text-sm font-semibold text-[#C97F38] hover:bg-[#C97F38] hover:text-white"
            >
              Todas as cidades
            </Link>
          </div>
          <p className="mt-8 text-sm text-[#4c524b]">
            Quer entender melhor o serviço?{' '}
            <Link href="/solucoes/sites-e-landing-pages" className="font-semibold text-[#27594F] underline-offset-4 hover:underline">
              Veja como fazemos sites e landing pages
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
