import { AUTHORIZED_PORTFOLIO } from '@/config/projects';
import { CIDADES_IBGE } from '@/config/cidades-ibge';
import { getCidadeIbge, type CidadeCompleta } from '@/config/cidades-sites';

export const fmt = (n: number) => n.toLocaleString('pt-BR');

/** "R$ 19,2 bilhões" / "R$ 412 milhões" a partir do PIB em R$ mil */
export function fmtPib(pibMil: number) {
  const reais = pibMil * 1000;
  if (reais >= 1e9) return `R$ ${(reais / 1e9).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} bilhões`;
  return `R$ ${Math.round(reais / 1e6).toLocaleString('pt-BR')} milhões`;
}

export const empresasPorMil = (c: { empresas: number; populacao: number }) => Math.round((c.empresas / c.populacao) * 1000);

/** Média das 40 cidades, para comparar cada uma com a região */
export const MEDIA_EMPRESAS_POR_MIL = Math.round(
  CIDADES_IBGE.reduce((acc, c) => acc + empresasPorMil(c), 0) / CIDADES_IBGE.length,
);

export function nomeCidade(slug: string) {
  return getCidadeIbge(slug)?.nome ?? slug;
}

/** Até 6 projetos: primeiro os dos nichos da cidade, depois sites e landing pages no ar */
export function projetosDaCidade(c: CidadeCompleta): string[] {
  const visiveis = new Set(AUTHORIZED_PORTFOLIO.filter((p) => p.type !== 'sistema').map((p) => p.id));
  const preferidos = c.nichos.flatMap((n) => n.projetos ?? []);
  const reserva = AUTHORIZED_PORTFOLIO.filter((p) => (p.type === 'site' || p.type === 'landing') && p.liveUrl).map((p) => p.id);
  return [...new Set([...preferidos, ...reserva])].filter((id) => visiveis.has(id)).slice(0, 6);
}

export function descricaoSeo(c: CidadeCompleta) {
  const nichos = c.nichos.slice(0, 2).map((n) => n.nome.split(',')[0].toLowerCase());
  const base = `Criação de sites em ${c.nome} (PR) para ${nichos.join(' e ')}. Site rápido, pronto para o Google e com WhatsApp. Veja projetos da RUNA.`;
  return base.length <= 158 ? base : `Criação de sites em ${c.nome} (PR): site rápido, pronto para o Google e com WhatsApp. Veja projetos e peça orçamento.`;
}

/** O que o site precisa ter, conforme o papel da cidade na região */
export function prioridadesSite(c: CidadeCompleta): { titulo: string; texto: string }[] {
  const polo = c.polo ? nomeCidade(c.polo) : null;
  const densidade = empresasPorMil(c);
  const [primeiro, segundo] = Object.entries(c.setores);
  const comum = [
    {
      titulo: `Feito para quem disputa ${segundo ? segundo[0].toLowerCase() : 'clientes'} em ${c.nome}`,
      texto: segundo
        ? `Depois de ${primeiro[0].toLowerCase()} (${fmt(primeiro[1])}), o setor com mais estabelecimentos na cidade é ${segundo[0].toLowerCase()}, com ${fmt(segundo[1])}. Nesses mercados, o cliente compara antes de chamar, e o site é o que decide a escolha.`
        : `O site precisa mostrar rápido o que você faz, onde fica e como falar com você.`,
    },
    {
      titulo: 'Rápido, no Google e ligado ao WhatsApp',
      texto: `Site leve no celular, configurado para buscas como "seu serviço em ${c.nome}" e com cada contato registrado no CRM com a página de origem.`,
    },
  ];
  const especifico =
    c.perfil === 'polo'
      ? {
          titulo: 'Páginas por serviço e região atendida',
          texto: `${c.nome} atrai clientes de cidades vizinhas. Páginas separadas por serviço, com as cidades que você atende, fazem a empresa aparecer também para quem pesquisa de fora.`,
        }
      : {
          titulo: `Aparecer antes das empresas de ${polo ?? 'fora'}`,
          texto: `Sem um site local, a busca de quem mora em ${c.nome} costuma terminar em empresas de ${polo ?? 'cidades maiores'}. Endereço, serviços e o nome da cidade bem informados mudam isso.`,
        };
  const concorrencia =
    densidade >= MEDIA_EMPRESAS_POR_MIL
      ? {
          titulo: 'Diferencial claro frente à concorrência',
          texto: `${c.nome} tem cerca de ${densidade} empresas para cada mil habitantes, acima da média de ${MEDIA_EMPRESAS_POR_MIL} das 40 maiores cidades do Oeste. Com mais concorrentes, o site precisa mostrar rápido por que escolher você.`,
        }
      : {
          titulo: 'Espaço livre para quem chegar primeiro',
          texto: `${c.nome} tem cerca de ${densidade} empresas para cada mil habitantes, abaixo da média de ${MEDIA_EMPRESAS_POR_MIL} das 40 maiores cidades do Oeste. Com menos concorrência online, um site bem feito aparece rápido.`,
        };
  return [especifico, concorrencia, ...comum];
}

export function faqsCidade(c: CidadeCompleta): { pergunta: string; resposta: string }[] {
  const distancia =
    c.kmFoz === 0
      ? 'A RUNA fica em Foz do Iguaçu, então o atendimento pode ser presencial ou online, como você preferir.'
      : `A RUNA fica em Foz do Iguaçu, a cerca de ${c.kmFoz} km em linha reta. Todo o projeto é feito por videochamada e WhatsApp, e você acompanha o site sendo construído por um link.`;
  const perguntas = [
    c.perguntaLocal,
    {
      pergunta: `Quanto custa criar um site em ${c.nome}?`,
      resposta:
        'Depende do tamanho e das funções do site. A proposta traz o valor do projeto e o custo mensal separados.',
    },
    {
      pergunta: 'Quanto tempo leva para o site ficar pronto?',
      resposta:
        'O prazo vai na proposta. Ter textos, fotos e logo em mãos no início é o que mais acelera.',
    },
    { pergunta: `A RUNA atende empresas de ${c.nome}?`, resposta: distancia },
  ];
  // Cidades cuja pergunta local já trata da distância até a RUNA não repetem o assunto
  return c.perguntaLocal.pergunta.includes('RUNA') ? perguntas.slice(0, 3) : perguntas;
}
