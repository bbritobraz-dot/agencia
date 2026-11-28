/**
 * CONTEÚDO EDITORIAL DAS PÁGINAS "CRIAÇÃO DE SITES EM [CIDADE]" (/criacao-de-sites/[slug])
 *
 * Regras para não virar página de entrada artificial (doorway) nem "conteúdo em escala":
 * - Cada cidade tem texto próprio (contexto + nichos + pergunta local). Nada de trocar só o nome.
 * - Só fatos verificáveis. Na dúvida sobre uma empresa, evento ou atração, não cite.
 * - A RUNA fica em Foz do Iguaçu: o atendimento das outras cidades é remoto (videochamada e WhatsApp).
 *   Não prometa visita, escritório ou endereço na cidade.
 * - Números vêm de src/config/cidades-ibge.ts (IBGE); aqui só texto.
 * - `publicada: false` tira a página do ar e do sitemap (use para publicar em lotes).
 */
import { CIDADES_IBGE, type CidadeIbge } from '@/config/cidades-ibge';

export interface NichoCidade {
  nome: string;
  texto: string;
  /** Página de nicho existente em /segmentos (opcional) */
  segmento?: string;
  /** Projetos do portfólio que fazem sentido para o nicho (ids de AUTHORIZED_PORTFOLIO) */
  projetos?: string[];
}

export interface ConteudoCidade {
  slug: string;
  publicada: boolean;
  /** 'polo' = cidade que atrai buscas da região; 'satelite' = parte das buscas vai para o polo */
  perfil: 'polo' | 'satelite';
  /** Cidade-polo de referência (slug) para cidades satélite */
  polo?: string;
  contexto: string[];
  nichos: NichoCidade[];
  perguntaLocal: { pergunta: string; resposta: string };
}

const P = {
  turismo: ['olivertur', 'porto-seguro-destinos', 'museu-foz-cars'],
  casa: ['bellatrix', 'tankent', 'dc-arquitetura'],
  saude: ['tamara-rahall', 'samara-esthetic'],
  estetica: ['samara-esthetic', 'samara-academy', 'gabriella-cury'],
  cursos: ['samara-academy', 'gabriella-cury'],
  moda: ['ozimme-loja', 'ozimme-uniformes', 'ozimme-terceirao'],
  industria: ['ozimme-uniformes', 'dc-arquitetura'],
  loja: ['ozimme-loja', 'maynds', 'slapple'],
};

export const CONTEUDO_CIDADES: ConteudoCidade[] = [
  {
    slug: 'cascavel-pr',
    publicada: true,
    perfil: 'polo',
    contexto: [
      'Cascavel é o principal polo de comércio, saúde e serviços do Oeste do Paraná. Gente de dezenas de municípios vizinhos procura médico, faculdade, concessionária e prestador de serviço na cidade, e boa parte dessa procura começa no Google. Quando alguém de Corbélia ou de Santa Tereza do Oeste pesquisa "clínica em Cascavel", quem aparece com um site claro, rápido e com endereço bem informado sai na frente.',
      'A concorrência também é maior que no resto da região. Em setores como saúde, construção e serviços profissionais, já não basta ter um perfil no Instagram: o cliente compara dois ou três sites antes de chamar no WhatsApp. O site precisa responder o que ele quer saber (o que você faz, onde fica, quanto custa ou como pedir orçamento) logo na primeira tela.',
    ],
    nichos: [
      { nome: 'Clínicas e consultórios', segmento: 'trafego-pago-para-clinicas-medicas', projetos: P.saude, texto: 'Saúde é um dos setores com mais estabelecimentos na cidade. Um site com especialidades, convênios, corpo clínico e agendamento pelo WhatsApp separa a clínica das que só têm um telefone no Google.' },
      { nome: 'Construtoras, imobiliárias e móveis planejados', segmento: 'trafego-pago-para-construtoras', projetos: P.casa, texto: 'Com milhares de empresas de construção, Cascavel tem muita gente pesquisando obra, apartamento e reforma. Galeria de projetos, depoimentos e formulário de orçamento por etapa fazem o visitante virar contato.' },
      { nome: 'Escritórios de advocacia e contabilidade', segmento: 'trafego-pago-para-advogados', texto: 'Serviços profissionais são o segundo maior grupo de empresas da cidade. Um site sóbrio, com áreas de atuação explicadas em linguagem simples, gera confiança antes da primeira reunião.' },
    ],
    perguntaLocal: {
      pergunta: 'Vale a pena ter um site em Cascavel se meus clientes vêm de outras cidades da região?',
      resposta: 'Vale, e é justamente por isso. Quem mora em cidades menores do Oeste costuma pesquisar "em Cascavel" quando procura serviço especializado. Um site com páginas por serviço, endereço e área de atendimento faz você aparecer para essas buscas, inclusive de quem ainda não conhece a sua empresa.',
    },
  },
  {
    slug: 'foz-do-iguacu-pr',
    publicada: true,
    perfil: 'polo',
    contexto: [
      'Foz do Iguaçu é a cidade da RUNA. Aqui o atendimento pode ser presencial, e boa parte do nosso portfólio é de empresas daqui. A cidade vive de turismo (Cataratas, Itaipu, fronteira com o Paraguai e a Argentina), mas também tem um comércio forte e uma rede de saúde que atende toda a região.',
      'Isso muda o tipo de site que funciona em Foz. Hotéis, receptivos e atrativos recebem visitantes que pesquisam de outros estados e países, então precisam de site em mais de um idioma, rápido no celular e com reserva ou orçamento fácil. Já o comércio e os serviços disputam o cliente local, que quer ver endereço, horário e WhatsApp sem rodeio.',
    ],
    nichos: [
      { nome: 'Turismo receptivo, passeios e atrativos', segmento: 'trafego-pago-para-agencias-de-turismo', projetos: P.turismo, texto: 'Fizemos o site da Olivertur em três idiomas e o do Museu Foz Cars. Quem chega a Foz pesquisa passeio pelo celular, muitas vezes já no hotel. O site precisa vender o roteiro e levar direto para a reserva.' },
      { nome: 'Hotéis, pousadas e restaurantes', segmento: 'trafego-pago-para-hoteis-e-pousadas', projetos: P.turismo, texto: 'São mais de mil estabelecimentos de hospedagem e alimentação na cidade. Um site próprio reduz a dependência das plataformas de reserva e dá ao turista um caminho direto para falar com você.' },
      { nome: 'Casa, decoração e reforma', segmento: 'trafego-pago-para-persianas-e-cortinas', projetos: P.casa, texto: 'O site da Bellatrix Persianas tem simulador de orçamento: o cliente informa as medidas e já recebe uma estimativa. Para quem vende sob medida, isso filtra curiosos e acelera o fechamento.' },
    ],
    perguntaLocal: {
      pergunta: 'Meu site em Foz do Iguaçu precisa estar em espanhol e inglês?',
      resposta: 'Depende de quem é o seu cliente. Para turismo, hotelaria e serviços procurados por argentinos, paraguaios e estrangeiros, sim: o site em português perde boa parte das buscas. Para comércio e serviços voltados a quem mora aqui, o português basta. A gente avalia isso no diagnóstico antes de orçar.',
    },
  },
  {
    slug: 'toledo-pr',
    publicada: true,
    perfil: 'polo',
    contexto: [
      'Toledo é a terceira maior cidade do Oeste e um dos centros da agroindústria paranaense, com destaque para a produção de suínos e aves e para a indústria de alimentos. É também cidade universitária, com campi da Unioeste e da UTFPR e o Biopark, parque tecnológico que atrai empresas e profissionais de fora.',
      'A indústria tem mais peso em Toledo que na maioria das cidades da região, e o comércio é o maior grupo de empresas. Para indústrias e fornecedores, o site funciona como cartão de visita para compradores de outras regiões. Para o comércio e os serviços, é o que faz a empresa aparecer quando alguém pesquisa "em Toledo" no celular.',
    ],
    nichos: [
      { nome: 'Indústrias e fornecedores do agro', projetos: P.industria, texto: 'Comprador de outra região que encontra um site com catálogo, certificações e capacidade de produção chega mais preparado para a conversa. Sem site, a indústria depende só de indicação e de feira.' },
      { nome: 'Saúde e bem-estar', segmento: 'trafego-pago-para-clinicas-medicas', projetos: P.saude, texto: 'Clínicas, consultórios e estúdios de Toledo disputam pacientes que comparam pelo celular. Uma página por especialidade, com fotos reais do espaço, faz diferença na hora da escolha.' },
      { nome: 'Cursos e escolas', segmento: 'trafego-pago-para-escolas-e-cursos', projetos: P.cursos, texto: 'Numa cidade universitária, cursos livres, preparatórios e escolas técnicas têm público constante. O site com grade, datas e inscrição online organiza a captação de alunos em cada turma.' },
    ],
    perguntaLocal: {
      pergunta: 'Minha indústria em Toledo vende para fora do Paraná. O site ajuda?',
      resposta: 'Ajuda bastante. Compradores e representantes de outros estados costumam pesquisar o fornecedor antes de responder um contato. Um site com produtos, capacidade, certificações e formulário de cotação passa seriedade e encurta a negociação. Também dá para criar páginas em espanhol, se você exporta para o Mercosul.',
    },
  },
  {
    slug: 'marechal-candido-rondon-pr',
    publicada: true,
    perfil: 'polo',
    contexto: [
      'Marechal Cândido Rondon tem forte herança da colonização alemã, visível na arquitetura, na culinária e em eventos como a Oktoberfest da cidade. A economia gira em torno do agro e do cooperativismo, com a Copagril sediada no município, e de um comércio que atende também cidades vizinhas como Mercedes, Pato Bragado, Quatro Pontes e Entre Rios do Oeste.',
      'Com campus da Unioeste e uma população que passa dos 55 mil habitantes, a cidade já tem concorrência real no comércio e nos serviços. Mesmo assim, muitas empresas ainda dependem só de redes sociais. Um site bem feito, que apareça para quem pesquisa "em Marechal Rondon", ainda é diferencial em vários setores.',
    ],
    nichos: [
      { nome: 'Comércio e lojas locais', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'O comércio é o maior setor da cidade. Um site com catálogo, horário, localização e pedido pelo WhatsApp atende quem pesquisa antes de sair de casa, inclusive moradores das cidades vizinhas.' },
      { nome: 'Gastronomia e eventos', segmento: 'trafego-pago-para-restaurantes', projetos: P.turismo, texto: 'Restaurantes, cafés e cervejarias ligados à cultura germânica têm uma história para contar. O site mostra cardápio, ambiente e agenda de eventos, e não some no meio do feed.' },
      { nome: 'Transportadoras e serviços ao agro', segmento: 'trafego-pago-para-transportadoras', texto: 'Transporte e logística têm peso na cidade por causa do agro. Um site com frota, rotas atendidas e pedido de cotação ajuda a fechar contratos com empresas de fora.' },
    ],
    perguntaLocal: {
      pergunta: 'Empresas de Marechal Rondon conseguem aparecer no Google para clientes de Toledo?',
      resposta: 'Conseguem, desde que o site diga com clareza que atende a região. Páginas de serviço que citam as cidades atendidas, junto com um Perfil da Empresa no Google bem preenchido, fazem você aparecer também para quem pesquisa a partir de Toledo, Mercedes ou Pato Bragado.',
    },
  },
  {
    slug: 'medianeira-pr',
    publicada: true,
    perfil: 'polo',
    contexto: [
      'Medianeira fica na BR-277, entre Foz do Iguaçu e Cascavel, e é sede de duas grandes cooperativas da região, a Frimesa e a Lar. A agroindústria movimenta empregos e serviços, e o campus da UTFPR traz estudantes de vários lugares. O transporte e a logística são o segundo maior grupo de empresas da cidade, à frente da indústria.',
      'Com cerca de 54 mil habitantes, Medianeira atrai clientes de Missal, Matelândia, Serranópolis do Iguaçu, Itaipulândia e São Miguel do Iguaçu. Uma empresa que aparece bem no Google para "em Medianeira" acaba captando também essa demanda regional, que muitas vezes não encontra o serviço na própria cidade.',
    ],
    nichos: [
      { nome: 'Transporte, logística e oficinas', segmento: 'trafego-pago-para-transportadoras', texto: 'Com a rodovia e a agroindústria, a cidade tem muitas transportadoras e oficinas. O site com serviços, frota e cotação online transforma busca no Google em pedido de orçamento.' },
      { nome: 'Clínicas e saúde', segmento: 'trafego-pago-para-dentistas', projetos: P.saude, texto: 'Saúde é o quarto maior setor de Medianeira. Dentistas, fisioterapeutas e clínicas que mostram especialidades e agendamento pelo WhatsApp ganham pacientes da região toda.' },
      { nome: 'Móveis, construção e reforma', segmento: 'trafego-pago-para-marcenarias', projetos: P.casa, texto: 'Marcenarias, serralherias e lojas de materiais vendem para obras de toda a microrregião. Portfólio de projetos e formulário com fotos da obra deixam o orçamento mais rápido.' },
    ],
    perguntaLocal: {
      pergunta: 'A RUNA atende Medianeira presencialmente?',
      resposta: 'A RUNA fica em Foz do Iguaçu, a cerca de 55 km. O projeto é tocado por videochamada e WhatsApp, que é como funciona para a maioria dos nossos clientes, e isso não muda prazo nem qualidade. Se for necessário um encontro, combinamos caso a caso.',
    },
  },
  {
    slug: 'assis-chateaubriand-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'toledo-pr',
    contexto: [
      'Assis Chateaubriand tem uma economia ligada ao agro e um comércio que é, de longe, o maior setor de empresas da cidade. Com quase 37 mil habitantes, é uma das maiores cidades da microrregião de Toledo e atende moradores de Tupãssi, Jesuítas, Nova Aurora e Formosa do Oeste.',
      'Muitas buscas de quem mora aqui acabam levando para empresas de Toledo ou Cascavel, simplesmente porque elas aparecem primeiro no Google. Um site com endereço em Assis, serviços bem descritos e WhatsApp à vista ajuda a segurar esse cliente na cidade.',
    ],
    nichos: [
      { nome: 'Salões, barbearias e estética', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Serviços pessoais formam o segundo maior grupo de empresas da cidade. Um site com serviços, fotos de trabalhos e agendamento passa mais confiança que só o Instagram.' },
      { nome: 'Lojas e comércio de bairro', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Catálogo online, preço de referência e pedido pelo WhatsApp: o básico que faz a loja aparecer para quem pesquisa antes de ir até o centro.' },
      { nome: 'Clínicas e consultórios', segmento: 'trafego-pago-para-clinicas-medicas', projetos: P.saude, texto: 'Paciente que acha a especialidade na própria cidade evita a viagem até Toledo. Uma página clara por especialidade é o que ele precisa encontrar.' },
    ],
    perguntaLocal: {
      pergunta: 'Por que meu concorrente de Toledo aparece no Google quando alguém de Assis pesquisa o meu serviço?',
      resposta: 'Porque ele tem um site que o Google entende e você talvez não. O Google mostra quem responde melhor à busca. Um site com o seu serviço, o nome da cidade, endereço e avaliações costuma ganhar das empresas de fora para buscas feitas em Assis Chateaubriand.',
    },
  },
  {
    slug: 'palotina-pr',
    publicada: true,
    perfil: 'polo',
    contexto: [
      'Palotina é sede da C.Vale, uma das maiores cooperativas agroindustriais do país, e tem um setor da UFPR com cursos ligados ao agro e à medicina veterinária. A indústria e o transporte têm peso acima da média para uma cidade de 35 mil habitantes, e a renda movimenta um comércio ativo.',
      'É uma cidade com muitas empresas por habitante e clientes acostumados a pesquisar antes de comprar. Para fornecedores do agro, clínicas veterinárias, lojas e prestadores de serviço, um site próprio é o que mostra profissionalismo para quem ainda não conhece a empresa.',
    ],
    nichos: [
      { nome: 'Clínicas veterinárias e agropecuárias', segmento: 'trafego-pago-para-clinicas-veterinarias', texto: 'Numa região de pecuária e com formação veterinária na cidade, clínicas e agropecuárias têm público fiel. Site com serviços, plantão e atendimento a campo ajuda a ser lembrado na hora da urgência.' },
      { nome: 'Indústria e prestadores para cooperativas', projetos: P.industria, texto: 'Empresas que prestam serviço para a agroindústria precisam passar seriedade para compradores e departamentos de compras. Um site com capacidade técnica e cases resolve isso.' },
      { nome: 'Energia solar', segmento: 'trafego-pago-para-energia-solar', texto: 'Propriedades rurais e aviários consomem muita energia. Um site com simulação de economia e projetos instalados na região qualifica o produtor antes da visita técnica.' },
    ],
    perguntaLocal: {
      pergunta: 'Tenho uma empresa de serviços para o agro em Palotina. Site faz diferença se trabalho com indicação?',
      resposta: 'Faz, porque quem recebe a indicação quase sempre pesquisa o seu nome antes de ligar. Se não encontra nada, ou só um perfil parado, a indicação perde força. O site confirma o que foi dito sobre você e mostra o que você já fez.',
    },
  },
  {
    slug: 'guaira-pr',
    publicada: true,
    perfil: 'polo',
    contexto: [
      'Guaíra fica no extremo oeste do Paraná, na divisa com Mato Grosso do Sul e na fronteira com o Paraguai, ligada a Mundo Novo (MS) pela ponte Ayrton Senna. A cidade é porta de entrada para o Parque Nacional de Ilha Grande e para o turismo de pesca no rio Paraná, e o comércio atende gente dos dois estados.',
      'Essa posição de fronteira faz com que o cliente de Guaíra nem sempre more em Guaíra. Quem vem de Mato Grosso do Sul ou do Paraguai pesquisa pousada, restaurante, oficina e loja antes de cruzar a ponte. Um site com mapa, horário, formas de pagamento e, quando faz sentido, versão em espanhol, aproveita esse movimento.',
    ],
    nichos: [
      { nome: 'Pousadas, pesca e turismo', segmento: 'trafego-pago-para-hoteis-e-pousadas', projetos: P.turismo, texto: 'Turista de pesca e de natureza planeja a viagem pela internet. Site com fotos reais, estrutura, épocas do ano e reserva direta tira a dependência das plataformas.' },
      { nome: 'Comércio de fronteira', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Lojas que atendem clientes do MS e do Paraguai ganham com catálogo online e informação clara sobre pagamento e entrega. É o que faz a pessoa escolher você antes de sair de casa.' },
      { nome: 'Salões, estética e serviços pessoais', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Os serviços pessoais formam o segundo maior grupo de empresas da cidade. Um site com serviços, preços de referência e agendamento organiza a agenda e passa mais confiança.' },
    ],
    perguntaLocal: {
      pergunta: 'Vale fazer o site da minha empresa de Guaíra em espanhol?',
      resposta: 'Vale se uma parte relevante dos clientes vem do Paraguai ou de turistas de língua espanhola. Em vez de traduzir tudo, muitas vezes basta uma versão enxuta em espanhol com serviços, localização e contato. A gente define isso olhando quem já procura você hoje.',
    },
  },
  {
    slug: 'sao-miguel-do-iguacu-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'foz-do-iguacu-pr',
    contexto: [
      'São Miguel do Iguaçu fica a cerca de 40 km de Foz do Iguaçu, às margens do lago de Itaipu, entre a BR-277 e o Parque Nacional do Iguaçu. A economia combina agro, um comércio que atende o interior do município e o movimento dos balneários no verão.',
      'Com quase 30 mil habitantes, a cidade tem muitas empresas pequenas que ainda dependem só de indicação e de redes sociais. Quem pesquisa um serviço "em São Miguel" acaba vendo empresas de Foz e Medianeira se elas forem as únicas com site. Ter uma página própria, bem feita, é a forma mais direta de inverter isso.',
    ],
    nichos: [
      { nome: 'Lazer, balneários e gastronomia', segmento: 'trafego-pago-para-restaurantes', projetos: P.turismo, texto: 'Na temporada, gente de toda a região procura onde comer, se hospedar e passar o dia perto do lago. Um site com fotos, cardápio e localização aparece nessa busca.' },
      { nome: 'Salões, barbearias e estética', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Os serviços pessoais vêm logo depois do comércio em número de empresas. Site com serviços, preços e link de agendamento atende o cliente a qualquer hora.' },
      { nome: 'Indústria e agro', projetos: P.industria, texto: 'Indústrias e fornecedores do agro de São Miguel vendem para a região toda. Um site institucional com produtos e contato comercial abre portas que a indicação sozinha não abre.' },
    ],
    perguntaLocal: {
      pergunta: 'Minha empresa de São Miguel do Iguaçu pode atender clientes de Foz pelo site?',
      resposta: 'Pode. Se você atende Foz, Santa Terezinha ou Medianeira, o site deve dizer isso claramente nas páginas de serviço. Assim o Google mostra a sua empresa também para quem pesquisa a partir dessas cidades, e não só para quem está em São Miguel.',
    },
  },
  {
    slug: 'santa-helena-pr',
    publicada: true,
    perfil: 'polo',
    contexto: [
      'Santa Helena é uma das cidades com mais área às margens do lago de Itaipu e é conhecida pelo balneário, que recebe visitantes de toda a região no verão. Além do turismo de lazer, a cidade tem agro forte, campus da UTFPR e um comércio que atende também Missal, Itaipulândia, Diamante D\'Oeste e São José das Palmeiras.',
      'O turismo dá a Santa Helena um público que pesquisa de fora: gente de Cascavel, Toledo e até de outros estados que procura onde ficar, comer e o que fazer. Para o comércio e os serviços locais, o desafio é outro: aparecer para o morador que hoje resolve tudo pelo WhatsApp e pelo Google.',
    ],
    nichos: [
      { nome: 'Pousadas, campings e lazer', segmento: 'trafego-pago-para-hoteis-e-pousadas', projetos: P.turismo, texto: 'Na temporada, a procura por hospedagem perto do lago cresce muito. Site com fotos, estrutura, regras e reserva pelo WhatsApp converte melhor que só um perfil em rede social.' },
      { nome: 'Restaurantes e delivery', segmento: 'trafego-pago-para-delivery', texto: 'Cardápio online com preço, horário e pedido direto atende tanto o turista quanto o morador. É uma página simples que paga o próprio custo rápido.' },
      { nome: 'Serviços pessoais e estética', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Salões, estúdios e barbearias formam o segundo maior grupo de empresas da cidade. Um site com serviços e agendamento online passa a imagem de negócio estabelecido.' },
    ],
    perguntaLocal: {
      pergunta: 'Meu negócio em Santa Helena depende da temporada. O site ajuda fora do verão?',
      resposta: 'Ajuda, porque o site trabalha o ano todo. Fora da temporada ele capta reservas antecipadas, eventos, grupos e o cliente local. Dá para manter uma página de pacotes ou datas especiais e atualizar conforme a época.',
    },
  },
  {
    slug: 'santa-terezinha-de-itaipu-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'foz-do-iguacu-pr',
    contexto: [
      'Santa Terezinha de Itaipu fica a pouco mais de 20 km de Foz do Iguaçu, pela BR-277, e muita gente mora aqui e trabalha ou estuda em Foz. Isso cria uma situação curiosa: o morador está perto de muitas opções e escolhe pelo celular, e a empresa local disputa clientes com negócios de Foz que já investem em internet.',
      'A indústria tem peso maior que a média da região, e o comércio é o maior setor. Para quem tem empresa em Santa Terezinha, o site serve a dois públicos: o morador, que precisa saber que o serviço existe na cidade, e o cliente de Foz, que pode preferir um fornecedor da vizinha se encontrar boas informações.',
    ],
    nichos: [
      { nome: 'Indústrias e fábricas', projetos: P.industria, texto: 'Fábricas e indústrias da cidade vendem para Foz e para a região. Um site com linha de produtos, capacidade e contato comercial dá credibilidade em negociações com empresas maiores.' },
      { nome: 'Construção, móveis e reformas', segmento: 'trafego-pago-para-marcenarias', projetos: P.casa, texto: 'Marcenarias, serralherias e prestadores de obra atendem os dois lados da BR-277. Uma galeria de trabalhos com fotos reais vende mais do que qualquer anúncio.' },
      { nome: 'Salões, barbearias e estética', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Com tanta gente indo e voltando de Foz, quem agenda pelo celular escolhe quem mostra serviços, preços e horários. O site faz esse trabalho sozinho.' },
    ],
    perguntaLocal: {
      pergunta: 'A RUNA fica perto de Santa Terezinha de Itaipu?',
      resposta: 'Fica: a RUNA é de Foz do Iguaçu, a cerca de 20 km. Fazemos o projeto por videochamada e WhatsApp, e uma reunião presencial é fácil de combinar se você preferir.',
    },
  },
  {
    slug: 'cafelandia-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Cafelândia é sede da Copacol, uma das grandes cooperativas agroindustriais do Paraná, e boa parte da economia gira em torno da avicultura e da indústria de alimentos. Isso explica por que o transporte e a logística aparecem como o segundo maior grupo de empresas da cidade, à frente da indústria e dos serviços.',
      'Para uma cidade de 19 mil habitantes, Cafelândia tem um número considerável de empresas. Muitas atendem a cadeia da cooperativa ou cidades vizinhas como Nova Aurora, Tupãssi e Corbélia. Um site profissional ajuda essas empresas a serem encontradas por quem não as conhece por indicação.',
    ],
    nichos: [
      { nome: 'Transportadoras e frotistas', segmento: 'trafego-pago-para-transportadoras', texto: 'Site com tipos de carga, rotas, frota e pedido de cotação mostra estrutura para embarcadores de fora da cidade e ajuda a disputar contratos maiores.' },
      { nome: 'Serviços para avicultura e agro', projetos: P.industria, texto: 'Manutenção de aviários, equipamentos, energia e assistência técnica: quem atende produtor rural precisa de um site que explique o serviço e mostre trabalhos já feitos na região.' },
      { nome: 'Comércio local', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'O comércio é o maior setor de Cafelândia. Uma página com produtos, horário e WhatsApp evita que o cliente vá direto para Cascavel sem saber o que tem na cidade.' },
    ],
    perguntaLocal: {
      pergunta: 'Minha empresa em Cafelândia presta serviço para cooperados. Preciso de site?',
      resposta: 'Precisa, se você quer crescer além da indicação. Produtores comparam prestadores pelo celular, e departamentos de compras costumam conferir o site antes de cadastrar um fornecedor. Um site simples, com serviços, região atendida e fotos de trabalhos, já resolve.',
    },
  },
  {
    slug: 'matelandia-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'medianeira-pr',
    contexto: [
      'Matelândia fica na BR-277, entre Medianeira e Céu Azul, a cerca de 70 km de Foz do Iguaçu e 60 km de Cascavel. Com pouco mais de 18 mil habitantes, a economia mistura agro, indústria e um comércio que atende o município e o interior rural.',
      'Os serviços pessoais formam um grupo grande de empresas para o tamanho da cidade, logo depois do comércio. Muitos desses negócios funcionam só com Instagram e indicação. Quando alguém pesquisa um serviço "em Matelândia" no Google, quem tem site e Perfil da Empresa bem preenchido aparece quase sozinho, porque a concorrência online ainda é pequena.',
    ],
    nichos: [
      { nome: 'Salões, barbearias e estética', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Com pouca concorrência online na cidade, um site com serviços, fotos e agendamento coloca o seu negócio no topo das buscas locais com investimento baixo.' },
      { nome: 'Oficinas, transporte e estética automotiva', segmento: 'trafego-pago-para-estetica-automotiva', texto: 'Quem passa pela BR-277 e precisa de oficina, borracharia ou lavação pesquisa pelo celular na hora. Site com localização, horário e WhatsApp é o que aparece.' },
      { nome: 'Indústria e agro', projetos: P.industria, texto: 'Empresas industriais e fornecedores do agro de Matelândia vendem para a região toda. Um site institucional mostra a estrutura da empresa para quem ainda não a conhece.' },
    ],
    perguntaLocal: {
      pergunta: 'Matelândia é uma cidade pequena. Site faz sentido mesmo assim?',
      resposta: 'Faz, e às vezes faz mais sentido que numa cidade grande: com poucas empresas locais com site, quem tem um aparece primeiro. Além disso, o site atrai clientes de Medianeira, Céu Azul e Ramilândia, e quem passa pela BR-277.',
    },
  },
  {
    slug: 'terra-roxa-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'toledo-pr',
    contexto: [
      'Terra Roxa é conhecida como polo de confecção de moda bebê e infantil, com dezenas de fábricas e lojas que vendem para o Brasil todo. Isso aparece nos números: a indústria é o segundo maior grupo de empresas da cidade, uma proporção alta para um município de 18 mil habitantes.',
      'Para as confecções, o site é ferramenta de venda nacional: atacado, catálogo para revendedoras e loja virtual. Para o comércio e os serviços locais, o desafio é o de toda cidade menor: aparecer para quem pesquisa na própria cidade antes que a busca leve para Guaíra ou Toledo.',
    ],
    nichos: [
      { nome: 'Confecções e moda infantil', segmento: 'trafego-pago-para-ecommerce', projetos: P.moda, texto: 'Fizemos a loja virtual e o site de uniformes da Ozimme. Para confecção, o site certo combina catálogo, área de atacado, tabela de tamanhos e pedido pelo WhatsApp ou carrinho.' },
      { nome: 'Lojas e revenda', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Lojas que vendem moda e enxoval para clientes de fora ganham com catálogo online e envio para todo o Brasil. O site trabalha enquanto a loja está fechada.' },
      { nome: 'Saúde e serviços', segmento: 'trafego-pago-para-dentistas', projetos: P.saude, texto: 'Clínicas e consultórios da cidade atendem também moradores do interior e de cidades vizinhas. Uma página clara por especialidade evita a viagem do paciente até Toledo.' },
    ],
    perguntaLocal: {
      pergunta: 'Tenho uma confecção em Terra Roxa. É melhor site ou loja virtual?',
      resposta: 'Depende de como você vende. Quem vende atacado para lojistas e revendedoras costuma precisar de um catálogo com pedido mínimo e área para cadastro. Quem vende direto para o consumidor final precisa de loja com carrinho e frete. Muitas confecções começam pelo catálogo e depois abrem a loja.',
    },
  },
  {
    slug: 'corbelia-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Corbélia fica a cerca de 25 km de Cascavel, e boa parte dos moradores circula entre as duas cidades para trabalhar, estudar e comprar. A economia tem base no agro, com indústria e comércio que atendem o município e o entorno rural.',
      'A proximidade com Cascavel é vantagem e risco ao mesmo tempo. Quem tem empresa em Corbélia pode atender clientes da cidade grande, mas também vê o morador pesquisar e acabar comprando lá. A saúde tem peso grande entre os setores da cidade. Um site bem posicionado ajuda a segurar o cliente local e a ganhar o de fora.',
    ],
    nichos: [
      { nome: 'Clínicas e consultórios', segmento: 'trafego-pago-para-dentistas', projetos: P.saude, texto: 'A saúde é o terceiro maior setor de Corbélia. Paciente que encontra a especialidade com agendamento fácil na própria cidade não precisa ir até Cascavel.' },
      { nome: 'Indústria e prestadores do agro', projetos: P.industria, texto: 'Fornecedores de máquinas, peças, insumos e serviços rurais precisam de um site que mostre o que fazem e para quem. É o que dá segurança a quem compra de longe.' },
      { nome: 'Transportes e mudanças', segmento: 'trafego-pago-para-empresas-de-mudancas', texto: 'Fretes, mudanças e transporte de carga são procurados no Google na hora da necessidade. Um site com cotação rápida faz você aparecer também para quem está em Cascavel.' },
    ],
    perguntaLocal: {
      pergunta: 'Minha empresa em Corbélia pode aparecer no Google para clientes de Cascavel?',
      resposta: 'Pode, se o site deixar claro que você atende Cascavel e explicar bem o serviço. Para muitas buscas, o Google valoriza mais quem responde melhor do que quem está mais perto, e estar a 25 km não é obstáculo para a maioria dos serviços.',
    },
  },
  {
    slug: 'capitao-leonidas-marques-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Capitão Leônidas Marques fica às margens do rio Iguaçu, no limite entre o Oeste e o Sudoeste do Paraná, e serve de ligação entre Cascavel e cidades como Realeza e Santa Lúcia. Tem cerca de 15 mil habitantes e uma economia com indústria acima da média para o porte, além de agro e comércio.',
      'É uma cidade com bastante empresa por habitante, sinal de um comércio ativo. Para quem empreende aqui, o site ajuda a ser encontrado tanto pelo morador quanto por clientes das cidades do Sudoeste que passam pela região.',
    ],
    nichos: [
      { nome: 'Indústria e fábricas', projetos: P.industria, texto: 'A indústria é o segundo maior setor da cidade. Um site institucional com produtos e contato comercial ajuda a vender para fora da região, inclusive para outros estados.' },
      { nome: 'Comércio e lojas', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Catálogo online e WhatsApp à vista: o básico que faz a loja aparecer para quem pesquisa na cidade e no entorno antes de sair para comprar.' },
      { nome: 'Serviços pessoais e beleza', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Salões e barbearias que mostram trabalhos, preços e horários disponíveis ganham o cliente que pesquisa à noite e agenda para o dia seguinte.' },
    ],
    perguntaLocal: {
      pergunta: 'Como uma empresa de Capitão Leônidas Marques pode atrair clientes do Sudoeste?',
      resposta: 'Com páginas de serviço que citem as cidades atendidas e um Perfil da Empresa no Google bem configurado. O site é o que dá ao Google informação suficiente para mostrar você em buscas feitas em cidades próximas.',
    },
  },
  {
    slug: 'nova-aurora-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Nova Aurora tem cerca de 14 mil habitantes e economia ligada à agricultura e à avicultura, como boa parte das cidades entre Cascavel e Assis Chateaubriand. O comércio é o maior setor, seguido dos serviços pessoais e do transporte.',
      'Em cidades desse porte, poucas empresas têm site, e quem pesquisa um serviço no Google muitas vezes encontra só negócios de Cascavel ou Cafelândia. Isso abre espaço para quem chegar primeiro com um site simples, rápido e bem informado.',
    ],
    nichos: [
      { nome: 'Comércio local', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Mostre o que vende, onde fica e como pedir. Um site enxuto, com catálogo e WhatsApp, já coloca a loja à frente das que só existem no boca a boca.' },
      { nome: 'Salões, barbearias e estética', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Os serviços pessoais são o segundo maior grupo de empresas da cidade. Agendamento pelo site organiza a agenda e evita a troca infinita de mensagens.' },
      { nome: 'Transporte e serviços rurais', segmento: 'trafego-pago-para-transportadoras', texto: 'Fretes, transporte de grãos e serviços para propriedades rurais: um site com serviços e área de atendimento abre portas além da indicação.' },
    ],
    perguntaLocal: {
      pergunta: 'Quanto tempo leva para uma empresa de Nova Aurora aparecer no Google?',
      resposta: 'Em cidades com pouca concorrência online, um site bem estruturado e um Perfil da Empresa no Google configurado costumam começar a aparecer em poucas semanas para buscas com o nome da cidade. Buscas mais disputadas, que incluem cidades maiores, levam mais tempo.',
    },
  },
  {
    slug: 'guaraniacu-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Guaraniaçu fica na BR-277, a leste de Cascavel, no caminho para o centro do estado. Com cerca de 14 mil habitantes e um território grande, tem uma economia baseada no agro, com o comércio atendendo também comunidades rurais e distritos.',
      'Chama atenção o número de empresas de serviços pessoais e de transporte para o tamanho da cidade. Muitos desses negócios atendem quem passa pela rodovia ou mora no interior do município, e quase sempre essa pessoa pesquisa pelo celular antes de decidir.',
    ],
    nichos: [
      { nome: 'Transporte, oficinas e serviços na rodovia', segmento: 'trafego-pago-para-estetica-automotiva', texto: 'Quem trafega pela BR-277 pesquisa mecânico, borracharia e restaurante na hora. Um site com localização exata, horário e WhatsApp é o que aparece para essa pessoa.' },
      { nome: 'Salões, barbearias e estética', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Os serviços pessoais são o segundo maior setor da cidade. Um site com serviços e agendamento online passa imagem de negócio organizado.' },
      { nome: 'Comércio e agropecuárias', segmento: 'trafego-pago-para-pet-shops', texto: 'Agropecuárias, pet shops e lojas que atendem o interior do município ganham com catálogo e pedido pelo WhatsApp, evitando a viagem até a cidade só para perguntar preço.' },
    ],
    perguntaLocal: {
      pergunta: 'Meu negócio em Guaraniaçu fica na BR-277. Como apareço para quem está passando?',
      resposta: 'O mais importante é o Perfil da Empresa no Google com a localização correta, ligado a um site que confirme endereço, horário e serviços. Quem pesquisa "perto de mim" na estrada vê primeiro os negócios com informação completa e boas avaliações.',
    },
  },
  {
    slug: 'santa-tereza-do-oeste-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Santa Tereza do Oeste fica a cerca de 20 km de Cascavel, na BR-277, e muita gente vive aqui com a rotina ligada à cidade vizinha. A indústria tem peso alto para um município de 13 mil habitantes: é o segundo maior grupo de empresas, logo depois do comércio.',
      'A proximidade com Cascavel faz de Santa Tereza um lugar estratégico para indústrias, depósitos e prestadores de serviço que atendem a região toda. Para esses negócios, um site que mostre estrutura e capacidade vale mais que muito anúncio.',
    ],
    nichos: [
      { nome: 'Indústrias e depósitos', projetos: P.industria, texto: 'Empresas que escolheram a cidade pela rodovia e pela proximidade com Cascavel vendem para a região. Um site com produtos, estrutura e contato comercial dá credibilidade nas negociações.' },
      { nome: 'Construção e serralherias', segmento: 'trafego-pago-para-serralherias', projetos: P.casa, texto: 'Construção é um setor relevante na cidade. Serralherias, construtoras e prestadores de obra que mostram trabalhos com fotos reais fecham mais orçamentos, inclusive em Cascavel.' },
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Salões e barbearias com site e agendamento aparecem para o morador que hoje acaba procurando serviço em Cascavel por falta de informação.' },
    ],
    perguntaLocal: {
      pergunta: 'Tenho uma indústria em Santa Tereza do Oeste. O site precisa citar Cascavel?',
      resposta: 'É bom citar. Muitos compradores pesquisam fornecedores "em Cascavel" ou "na região de Cascavel". O site pode dizer onde a fábrica fica e quais cidades você atende, sem esconder o endereço real. Isso ajuda o Google a mostrar a sua empresa nas duas buscas.',
    },
  },
  {
    slug: 'itaipulandia-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'medianeira-pr',
    contexto: [
      'Itaipulândia é uma das cidades lindeiras ao lago de Itaipu e conta com um balneário que atrai visitantes da região no verão. A cidade tem cerca de 11 mil habitantes, economia ligada ao agro e um comércio que atende também moradores das áreas rurais.',
      'O turismo de lazer traz gente de fora que pesquisa onde comer, se hospedar e o que fazer. Para o comércio e os serviços do dia a dia, a concorrência online ainda é pequena, e um site simples já coloca a empresa à frente.',
    ],
    nichos: [
      { nome: 'Lazer, hospedagem e gastronomia', segmento: 'trafego-pago-para-hoteis-e-pousadas', projetos: P.turismo, texto: 'Quem planeja um fim de semana no lago pesquisa antes de sair de casa. Site com fotos, valores e reserva pelo WhatsApp transforma essa busca em visita.' },
      { nome: 'Serviços pessoais e beleza', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Os serviços pessoais são o segundo maior setor da cidade. Um site com agendamento online diferencia o negócio num lugar onde quase ninguém tem.' },
      { nome: 'Construção e reformas', segmento: 'trafego-pago-para-construtoras', projetos: P.casa, texto: 'Casas de lazer perto do lago e obras no município movimentam construtores e prestadores. Portfólio de obras com fotos reais é o melhor argumento de venda.' },
    ],
    perguntaLocal: {
      pergunta: 'Meu negócio em Itaipulândia atende turistas. O que o site precisa ter?',
      resposta: 'Fotos reais, localização no mapa, horários da temporada e uma forma rápida de reservar ou pedir, normalmente pelo WhatsApp. Turista decide rápido e pelo celular, então o site precisa carregar rápido mesmo com sinal fraco.',
    },
  },
  {
    slug: 'tres-barras-do-parana-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Três Barras do Paraná fica na microrregião de Cascavel, perto do rio Iguaçu, com cerca de 11 mil habitantes e uma economia de base agrícola. O comércio é o maior setor, seguido de perto pelos serviços pessoais.',
      'É o tipo de cidade em que quase todo negócio é conhecido por indicação. Só que até quem recebe a indicação pesquisa no Google antes de ligar. Ter um site com o que você faz, onde fica e como falar com você confirma a recomendação e evita perder o cliente para alguém de Cascavel.',
    ],
    nichos: [
      { nome: 'Serviços pessoais e beleza', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Salões, barbearias e estúdios são muitos para o tamanho da cidade. Um site com serviços e horários é diferencial imediato.' },
      { nome: 'Saúde', segmento: 'trafego-pago-para-dentistas', projetos: P.saude, texto: 'Consultórios e clínicas locais evitam que o paciente vá até Cascavel quando mostram especialidades e agendamento de forma clara.' },
      { nome: 'Comércio e agropecuárias', segmento: 'trafego-pago-para-pet-shops', texto: 'Uma página com produtos, marcas e pedido pelo WhatsApp atende o produtor rural que não quer ir até a cidade só para perguntar.' },
    ],
    perguntaLocal: {
      pergunta: 'Um site para uma empresa de Três Barras do Paraná precisa ser grande?',
      resposta: 'Não. Para a maioria dos negócios locais, uma página bem feita, com serviços, fotos, localização e WhatsApp, resolve. O importante é ser rápida, aparecer no Google e passar confiança. Dá para crescer depois, se fizer sentido.',
    },
  },
  {
    slug: 'ceu-azul-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Céu Azul fica na BR-277, entre Matelândia e Santa Tereza do Oeste, e faz divisa com o Parque Nacional do Iguaçu. Tem cerca de 11 mil habitantes, agro forte e uma indústria que é o segundo maior setor de empresas da cidade.',
      'O transporte também tem peso grande, por causa da rodovia e do escoamento da produção. Para indústrias, transportadoras e serviços na beira da estrada, o site é o que faz a empresa ser encontrada por quem não é da cidade.',
    ],
    nichos: [
      { nome: 'Indústria', projetos: P.industria, texto: 'Indústrias de Céu Azul vendem para fora do município. Um site institucional com produtos, estrutura e formulário de cotação passa seriedade para compradores de longe.' },
      { nome: 'Transporte e logística', segmento: 'trafego-pago-para-transportadoras', texto: 'Site com frota, rotas e cotação online ajuda transportadoras a disputar contratos com embarcadores da região toda.' },
      { nome: 'Serviços na rodovia', segmento: 'trafego-pago-para-estetica-automotiva', texto: 'Quem passa pela BR-277 pesquisa oficina, restaurante e posto pelo celular. Localização certa, horário e WhatsApp no site fazem você aparecer.' },
    ],
    perguntaLocal: {
      pergunta: 'Empresas de Céu Azul precisam de site ou o Google Meu Negócio basta?',
      resposta: 'O Perfil da Empresa no Google ajuda muito, mas funciona melhor quando aponta para um site. O site dá ao Google mais informação sobre o que você faz e passa mais confiança a quem clica, principalmente para indústrias e serviços com orçamento.',
    },
  },
  {
    slug: 'missal-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'medianeira-pr',
    contexto: [
      'Missal é uma das cidades lindeiras ao lago de Itaipu, com cerca de 11 mil habitantes e uma economia de base agrícola. Fica perto de Medianeira e Santa Helena e tem um número alto de empresas por habitante para o porte, sinal de um comércio ativo.',
      'O comércio é, de longe, o maior setor, seguido dos serviços pessoais e do transporte. Para esses negócios, aparecer bem no Google é a forma de não perder o cliente para Medianeira quando ele pesquisa o serviço pelo celular.',
    ],
    nichos: [
      { nome: 'Comércio local', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Com muitas lojas para o tamanho da cidade, quem mostra produtos, preço de referência e WhatsApp num site sai na frente das que só têm perfil em rede social.' },
      { nome: 'Serviços pessoais e beleza', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Salões e barbearias com agendamento online atendem o cliente a qualquer hora e organizam a agenda sem depender de mensagem.' },
      { nome: 'Transporte e fretes', segmento: 'trafego-pago-para-transportadoras', texto: 'Transportadoras e fretistas ganham com um site que mostre rotas, tipos de carga e cotação rápida, ainda mais para clientes de fora da cidade.' },
    ],
    perguntaLocal: {
      pergunta: 'Clientes de Medianeira encontram empresas de Missal no Google?',
      resposta: 'Encontram, se o site disser claramente que atende Medianeira e região. Para muitos serviços, 20 ou 30 km não pesam, e o Google mostra quem explica melhor o que faz e onde atende.',
    },
  },
  {
    slug: 'jesuitas-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'toledo-pr',
    contexto: [
      'Jesuítas fica na microrregião de Toledo, perto de Assis Chateaubriand, com cerca de 10 mil habitantes e economia agrícola. O comércio é o maior setor, seguido dos serviços pessoais, da indústria e da construção.',
      'Como em outras cidades desse porte, poucas empresas têm site. Quem pesquisa um serviço muitas vezes só encontra opções de Assis ou Toledo. Um site com informações claras faz a empresa local aparecer primeiro para quem está na cidade.',
    ],
    nichos: [
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Mostre produtos, horário e WhatsApp numa página rápida. É o suficiente para aparecer nas buscas locais e evitar que o cliente vá comprar fora.' },
      { nome: 'Salões e barbearias', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Serviços pessoais são o segundo maior setor. Site com agendamento e fotos de trabalhos passa confiança e lota a agenda.' },
      { nome: 'Construção e reformas', segmento: 'trafego-pago-para-construtoras', projetos: P.casa, texto: 'Pedreiros, construtoras e prestadores de obra com galeria de trabalhos e orçamento online ganham clientes também em Assis e Formosa do Oeste.' },
    ],
    perguntaLocal: {
      pergunta: 'Quanto custa manter o site de uma empresa de Jesuítas?',
      resposta: 'Depende do tipo de site. Uma página institucional simples tem custo mensal baixo de hospedagem e domínio. Na proposta, mostramos o valor do projeto e o de manutenção separados, para você decidir sem surpresa.',
    },
  },
  {
    slug: 'catanduvas-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Catanduvas fica na BR-277, entre Cascavel e Guaraniaçu, com cerca de 10 mil habitantes e economia agrícola. O agro aparece entre os principais setores de empresas, o que é raro nas cidades da região, onde ele costuma vir mais abaixo na lista.',
      'Com poucas empresas para o tamanho da população, muito do que o morador procura acaba sendo comprado em Cascavel. Um site é a forma mais simples de mostrar que o serviço existe na cidade.',
    ],
    nichos: [
      { nome: 'Produtores e serviços rurais', texto: 'Produtores que vendem direto, prestadores de serviço rural e agropecuárias podem usar um site simples para mostrar produtos, safra e contato. É vitrine para compradores de fora.' },
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Salões e barbearias com página própria aparecem para o morador que hoje vai até Cascavel por não saber o que tem na cidade.' },
      { nome: 'Comércio na rodovia', segmento: 'trafego-pago-para-restaurantes', texto: 'Restaurantes, lanchonetes e oficinas perto da BR-277 aparecem para quem pesquisa "perto de mim" na estrada quando o site e o Perfil da Empresa estão bem configurados.' },
    ],
    perguntaLocal: {
      pergunta: 'Tenho uma pequena empresa em Catanduvas. Preciso mesmo de site?',
      resposta: 'Se os seus clientes pesquisam no Google antes de comprar, precisa. Numa cidade com pouca concorrência online, um site simples já coloca você em primeiro para buscas locais, e serve de vitrine para quem é de fora.',
    },
  },
  {
    slug: 'nova-santa-rosa-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'toledo-pr',
    contexto: [
      'Nova Santa Rosa fica entre Toledo e Marechal Cândido Rondon, com cerca de 8 mil habitantes e um número de empresas por habitante alto para o porte. A indústria é o segundo maior setor, à frente dos serviços pessoais e do transporte.',
      'Para uma cidade pequena com tanta atividade industrial, o site tem papel de vitrine: mostra a empresa para compradores e parceiros de Toledo, Marechal e de fora do Paraná, que nunca vão passar pela cidade antes de fazer negócio.',
    ],
    nichos: [
      { nome: 'Indústria', projetos: P.industria, texto: 'Um site institucional com produtos, fotos da fábrica e cotação online dá peso à empresa em negociações com clientes de fora, que pesquisam antes de comprar.' },
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Lojas com catálogo e WhatsApp aparecem para o morador que hoje pesquisa e acaba comprando em Toledo ou Marechal.' },
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Salões e barbearias com agendamento online e fotos de trabalhos passam imagem de negócio organizado, coisa rara em cidade pequena.' },
    ],
    perguntaLocal: {
      pergunta: 'Minha indústria em Nova Santa Rosa precisa de loja virtual ou de site institucional?',
      resposta: 'Para quem vende para outras empresas, o site institucional com catálogo e pedido de cotação costuma ser o certo. Loja virtual com carrinho faz sentido quando você vende direto para o consumidor final com preço fixo.',
    },
  },
  {
    slug: 'vera-cruz-do-oeste-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Vera Cruz do Oeste fica entre Cascavel e Medianeira, com cerca de 8 mil habitantes e economia agrícola. O comércio lidera em número de empresas, seguido dos serviços pessoais e do transporte.',
      'Com poucas empresas locais na internet, a busca de quem mora em Vera Cruz costuma terminar em negócios de Cascavel, Céu Azul ou Medianeira. Um site próprio, mesmo simples, inverte essa lógica para buscas com o nome da cidade.',
    ],
    nichos: [
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Uma página rápida com produtos, horário e WhatsApp: é o que falta para o morador saber o que encontra na cidade sem ligar.' },
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Salões e barbearias com site e agendamento aparecem antes dos concorrentes das cidades vizinhas para quem pesquisa em Vera Cruz.' },
      { nome: 'Transporte e serviços rurais', segmento: 'trafego-pago-para-transportadoras', texto: 'Fretes e serviços para propriedades rurais ganham com um site que mostre o que é feito, a região atendida e um jeito rápido de pedir orçamento.' },
    ],
    perguntaLocal: {
      pergunta: 'Dá para fazer o site de uma empresa de Vera Cruz do Oeste sem reunião presencial?',
      resposta: 'Dá, e é assim que fazemos com a maioria dos clientes. Conversamos por videochamada, você manda fotos e informações pelo WhatsApp, e acompanha o site sendo feito por um link. Nada precisa ser presencial.',
    },
  },
  {
    slug: 'tupassi-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'toledo-pr',
    contexto: [
      'Tupãssi fica entre Toledo e Assis Chateaubriand, com cerca de 8 mil habitantes e economia agrícola. O comércio é o maior setor, seguido dos serviços pessoais e do transporte, ligado ao escoamento da produção.',
      'A cidade é pequena e próxima de dois polos, o que faz o morador pesquisar e muitas vezes comprar fora. Um site com informação clara é a forma mais direta de mostrar que o serviço existe em Tupãssi.',
    ],
    nichos: [
      { nome: 'Comércio e agropecuárias', segmento: 'trafego-pago-para-pet-shops', texto: 'Agropecuárias e lojas que atendem o produtor ganham com catálogo e pedido pelo WhatsApp, sem que o cliente precise vir até a loja só para perguntar.' },
      { nome: 'Salões e barbearias', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Site com serviços, fotos e agendamento coloca o seu negócio à frente quando alguém pesquisa na cidade.' },
      { nome: 'Transporte de cargas', segmento: 'trafego-pago-para-transportadoras', texto: 'Quem transporta grãos e cargas pode usar o site para mostrar frota e rotas e captar contratos com empresas da região.' },
    ],
    perguntaLocal: {
      pergunta: 'Minha empresa de Tupãssi atende Toledo e Assis. Isso pode estar no site?',
      resposta: 'Deve estar. Uma seção com as cidades atendidas, sem fingir endereço onde você não tem, ajuda o Google a mostrar a sua empresa para buscas feitas a partir de Toledo e Assis Chateaubriand.',
    },
  },
  {
    slug: 'boa-vista-da-aparecida-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Boa Vista da Aparecida fica na microrregião de Cascavel, perto do rio Iguaçu e de Capitão Leônidas Marques, com cerca de 8 mil habitantes e economia agrícola. O comércio e os serviços pessoais são os maiores setores.',
      'Poucas empresas locais estão no Google com informação completa. Quem sai na frente com um site simples e um Perfil da Empresa bem configurado passa a ser a primeira opção para buscas feitas na cidade.',
    ],
    nichos: [
      { nome: 'Serviços pessoais e beleza', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Salões, estúdios e barbearias com página própria e agendamento online passam profissionalismo num mercado em que quase ninguém tem site.' },
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Mostrar produtos e horário com um botão de WhatsApp já faz a loja aparecer para quem pesquisa antes de sair de casa.' },
      { nome: 'Construção', segmento: 'trafego-pago-para-construtoras', projetos: P.casa, texto: 'Prestadores de obra com fotos de trabalhos feitos e orçamento online ganham clientes na cidade e no entorno.' },
    ],
    perguntaLocal: {
      pergunta: 'O que uma empresa de Boa Vista da Aparecida precisa para aparecer no Google?',
      resposta: 'Três coisas: um site que diga o que você faz e onde, um Perfil da Empresa no Google com endereço e horário corretos, e avaliações de clientes. Com isso, a empresa costuma aparecer primeiro nas buscas com o nome da cidade.',
    },
  },
  {
    slug: 'formosa-do-oeste-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'toledo-pr',
    contexto: [
      'Formosa do Oeste fica no norte da microrregião de Toledo, perto de Assis Chateaubriand e Jesuítas, com cerca de 7.600 habitantes. Chama atenção o tamanho do comércio: quase metade dos estabelecimentos da cidade é de comércio, uma proporção alta mesmo para a região.',
      'Com tanto comércio para uma população pequena, as lojas também vendem para o entorno. Um site com catálogo e WhatsApp amplia esse alcance para quem pesquisa nas cidades vizinhas.',
    ],
    nichos: [
      { nome: 'Lojas e comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Catálogo online, preços de referência e pedido pelo WhatsApp: o site leva a loja até o cliente de Jesuítas, Iracema do Oeste e Assis.' },
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Salões e barbearias com página própria se destacam numa cidade onde quase todo mundo depende de indicação.' },
      { nome: 'Indústria local', projetos: P.industria, texto: 'Pequenas indústrias e fábricas ganham credibilidade com um site que mostre produtos e estrutura para compradores de fora.' },
    ],
    perguntaLocal: {
      pergunta: 'Uma loja de Formosa do Oeste consegue vender pela internet?',
      resposta: 'Consegue, começando pelo simples: um catálogo com fotos e pedido pelo WhatsApp, com entrega ou retirada. Se as vendas crescerem, dá para evoluir para uma loja virtual com carrinho e frete.',
    },
  },
  {
    slug: 'ouro-verde-do-oeste-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'toledo-pr',
    contexto: [
      'Ouro Verde do Oeste fica entre Toledo e Cascavel, com cerca de 6.800 habitantes e economia agrícola. O comércio e os serviços pessoais são os maiores setores, e o agro aparece entre os principais grupos de empresas.',
      'A cidade está perto de dois polos grandes, e o morador tem o costume de resolver muita coisa fora. Para a empresa local, aparecer no Google com informação completa é o que faz a diferença na hora da escolha.',
    ],
    nichos: [
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Uma página com produtos, horário e WhatsApp mostra ao morador o que ele encontra sem precisar ir a Toledo.' },
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Site com agendamento e fotos de trabalhos é um diferencial claro numa cidade em que quase nenhum salão tem.' },
      { nome: 'Produtores rurais', texto: 'Produtores que vendem direto ao consumidor ou a outras empresas podem usar um site simples para mostrar produtos, procedência e contato.' },
    ],
    perguntaLocal: {
      pergunta: 'É caro fazer um site para uma empresa pequena de Ouro Verde do Oeste?',
      resposta: 'Não precisa ser. Para negócios locais, uma página única bem feita costuma bastar. Na proposta separamos o valor do projeto e o custo mensal, e você escolhe o formato que cabe no momento da empresa.',
    },
  },
  {
    slug: 'maripa-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'toledo-pr',
    contexto: [
      'Maripá fica entre Palotina e Toledo, com cerca de 6.500 habitantes e economia agrícola. Os serviços pessoais têm um peso alto entre as empresas da cidade, logo atrás do comércio.',
      'Numa cidade pequena e próxima de Palotina e Toledo, o site ajuda o negócio local a ser lembrado e encontrado, principalmente por quem chegou há pouco ou está pesquisando pelo celular.',
    ],
    nichos: [
      { nome: 'Salões, barbearias e estética', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Com tantos serviços pessoais na cidade, quem tem site com serviços, preços e agendamento se destaca de imediato.' },
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Catálogo e WhatsApp num site rápido mostram o que a loja tem e evitam que o cliente vá comprar em Palotina.' },
      { nome: 'Indústria e agro', projetos: P.industria, texto: 'Pequenas indústrias e fornecedores do agro usam o site como vitrine para compradores da região e de fora.' },
    ],
    perguntaLocal: {
      pergunta: 'O site de uma empresa de Maripá pode citar Palotina e Toledo?',
      resposta: 'Pode e deve, se você atende essas cidades. O site informa o endereço real em Maripá e lista as cidades atendidas, o que ajuda o Google a mostrar você em buscas da região.',
    },
  },
  {
    slug: 'ibema-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Ibema fica na BR-277, entre Guaraniaçu e Catanduvas, com cerca de 6.200 habitantes e economia agrícola. O comércio é o maior setor, seguido dos serviços pessoais e do transporte.',
      'Como a cidade fica na rodovia, parte dos clientes está de passagem e pesquisa pelo celular. Para o morador, a referência de compra costuma ser Cascavel. Um site bem informado ajuda nos dois casos.',
    ],
    nichos: [
      { nome: 'Transporte e serviços na rodovia', segmento: 'trafego-pago-para-estetica-automotiva', texto: 'Oficinas, borracharias e restaurantes perto da BR-277 aparecem para quem pesquisa "perto de mim" quando têm site e localização corretos.' },
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Uma página com produtos e WhatsApp mostra ao morador que dá para resolver na cidade, sem viagem até Cascavel.' },
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Salões e barbearias com agendamento online passam imagem de negócio organizado e atendem o cliente a qualquer hora.' },
    ],
    perguntaLocal: {
      pergunta: 'Meu negócio em Ibema atende quem passa na estrada. Site ajuda?',
      resposta: 'Ajuda, junto com o Perfil da Empresa no Google. O site confirma serviços, horário e localização, e o Google usa essas informações para mostrar você a quem pesquisa na estrada.',
    },
  },
  {
    slug: 'mercedes-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'marechal-candido-rondon-pr',
    contexto: [
      'Mercedes é uma das cidades lindeiras ao lago de Itaipu, ao norte de Marechal Cândido Rondon, com cerca de 6 mil habitantes e colonização de origem alemã, como boa parte da região. A economia é agrícola, e o comércio é o maior setor.',
      'Os serviços pessoais formam o segundo maior grupo de empresas, e a saúde tem presença acima da média para o porte da cidade. Para esses negócios, um site com informação clara evita que o morador vá direto para Marechal.',
    ],
    nichos: [
      { nome: 'Saúde', segmento: 'trafego-pago-para-fisioterapia', projetos: P.saude, texto: 'Consultórios, fisioterapia e clínicas locais com página própria e agendamento atendem o paciente sem que ele precise ir até Marechal.' },
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Salões e estúdios com site e fotos de trabalhos se destacam numa cidade onde quase todos dependem de indicação.' },
      { nome: 'Lazer no lago', segmento: 'trafego-pago-para-restaurantes', projetos: P.turismo, texto: 'Restaurantes, pesque-pagues e espaços de lazer perto do lago ganham visitantes da região quando aparecem com fotos e localização no Google.' },
    ],
    perguntaLocal: {
      pergunta: 'Uma empresa de Mercedes precisa de site se todo mundo se conhece?',
      resposta: 'Precisa para quem ainda não conhece: gente que chegou à cidade, visitantes e clientes de Marechal e Pato Bragado. E até quem conhece pesquisa horário, telefone e localização pelo Google.',
    },
  },
  {
    slug: 'sao-pedro-do-iguacu-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'toledo-pr',
    contexto: [
      'São Pedro do Iguaçu fica na microrregião de Toledo, ao sul de Ouro Verde do Oeste, com cerca de 5.800 habitantes e economia agrícola. O agro aparece entre os principais setores de empresas, junto com o comércio e os serviços pessoais.',
      'Em cidades desse porte, ter site ainda é exceção. Quem cria um, mesmo simples, passa a ser encontrado por quem pesquisa na cidade e por compradores de fora.',
    ],
    nichos: [
      { nome: 'Produtores e serviços rurais', texto: 'Produtores, agropecuárias e prestadores de serviço rural podem mostrar produtos, serviços e contato num site simples e ser encontrados por compradores da região.' },
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Uma página com o que a loja vende, horário e WhatsApp resolve a maioria das dúvidas antes da visita.' },
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Salões e barbearias com agendamento online ganham organização e aparecem primeiro nas buscas locais.' },
    ],
    perguntaLocal: {
      pergunta: 'Como uma empresa de São Pedro do Iguaçu começa na internet?',
      resposta: 'Pelo básico bem feito: um Perfil da Empresa no Google completo e um site de uma página com serviços, fotos, localização e WhatsApp. Depois, conforme a demanda, dá para incluir catálogo, agendamento ou anúncios.',
    },
  },
  {
    slug: 'pato-bragado-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'marechal-candido-rondon-pr',
    contexto: [
      'Pato Bragado é uma das cidades lindeiras ao lago de Itaipu, ao lado de Marechal Cândido Rondon, com cerca de 5.700 habitantes e um dos maiores números de empresas por habitante da região. A indústria é o segundo maior setor, à frente dos serviços pessoais.',
      'A cidade também recebe visitantes às margens do lago durante o verão. Para indústrias, o site é vitrine para compradores de fora; para o comércio e o lazer, é o que faz a empresa aparecer para quem pesquisa a região.',
    ],
    nichos: [
      { nome: 'Indústria', projetos: P.industria, texto: 'Com tanta indústria para o tamanho da cidade, um site institucional com produtos e cotação online é o que apresenta a empresa para quem compra de longe.' },
      { nome: 'Lazer e gastronomia', segmento: 'trafego-pago-para-restaurantes', projetos: P.turismo, texto: 'Restaurantes e espaços de lazer perto do lago aparecem para quem planeja o fim de semana quando têm fotos, cardápio e localização online.' },
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Lojas com catálogo e WhatsApp atendem também clientes de Marechal e Entre Rios do Oeste que pesquisam antes de sair.' },
    ],
    perguntaLocal: {
      pergunta: 'Minha empresa em Pato Bragado vende para outros estados. O site precisa ser diferente?',
      resposta: 'Precisa ter foco em quem compra de longe: catálogo completo, informações técnicas, prazos, logística e um formulário de cotação. O endereço e as fotos da empresa dão segurança a quem nunca visitou a cidade.',
    },
  },
  {
    slug: 'lindoeste-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Lindoeste fica a cerca de 35 km de Cascavel, na microrregião da cidade, com pouco mais de 5 mil habitantes e economia agrícola. O comércio e os serviços pessoais são os maiores setores.',
      'Com Cascavel tão perto, muito do consumo vai para lá. Um site que mostre o que existe em Lindoeste, com localização e WhatsApp, é o jeito mais barato de segurar parte desse cliente na cidade.',
    ],
    nichos: [
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'Salões e barbearias com página própria aparecem para quem pesquisa na cidade, em vez de deixar a busca terminar em Cascavel.' },
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Uma página com produtos, horário e WhatsApp mostra ao morador o que ele encontra sem sair da cidade.' },
      { nome: 'Transporte e fretes', segmento: 'trafego-pago-para-transportadoras', texto: 'Fretistas e transportadoras com site e cotação rápida são encontrados por empresas de Cascavel que precisam de transporte na região.' },
    ],
    perguntaLocal: {
      pergunta: 'Vale a pena uma empresa de Lindoeste investir em site estando tão perto de Cascavel?',
      resposta: 'Vale, por dois motivos: o site faz você aparecer para o morador que pesquisaria em Cascavel, e permite atender clientes de Cascavel que procuram o seu serviço na região. Estar perto de um polo é oportunidade, não só concorrência.',
    },
  },
  {
    slug: 'serranopolis-do-iguacu-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'medianeira-pr',
    contexto: [
      'Serranópolis do Iguaçu fica ao lado de Medianeira e faz divisa com o Parque Nacional do Iguaçu, com cerca de 5 mil habitantes e economia agrícola. É uma das poucas cidades da região em que os serviços pessoais superam o comércio em número de empresas.',
      'Com Medianeira a poucos quilômetros, o morador compara opções pelo celular o tempo todo. Um site simples, com serviços e agendamento, faz a empresa local entrar nessa comparação.',
    ],
    nichos: [
      { nome: 'Serviços pessoais e beleza', segmento: 'trafego-pago-para-saloes-de-beleza', projetos: P.estetica, texto: 'São o maior setor da cidade. Quem tiver site com serviços, preços e agendamento online sai na frente dos concorrentes locais e dos de Medianeira.' },
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Catálogo e WhatsApp num site rápido mostram que dá para comprar na cidade, sem ir até Medianeira.' },
      { nome: 'Produtores e turismo rural', segmento: 'trafego-pago-para-hoteis-e-pousadas', projetos: P.turismo, texto: 'Propriedades com produção colonial, pesque-pague ou hospedagem rural podem atrair visitantes da região com um site de fotos e localização.' },
    ],
    perguntaLocal: {
      pergunta: 'A RUNA fica longe de Serranópolis do Iguaçu?',
      resposta: 'A RUNA é de Foz do Iguaçu, a cerca de 55 km. O projeto é feito por videochamada e WhatsApp, sem precisar de deslocamento, e você acompanha cada etapa por um link.',
    },
  },
  {
    slug: 'braganey-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'cascavel-pr',
    contexto: [
      'Braganey fica na microrregião de Cascavel, perto de Corbélia e Iguatu, com cerca de 4.800 habitantes e economia agrícola. O comércio é o maior setor, e a saúde tem presença relevante para o porte da cidade.',
      'Em cidades pequenas, o morador pesquisa no Google mesmo quando conhece o negócio, para ver horário, telefone e localização. Quem não está lá com informação certa perde o cliente para Corbélia ou Cascavel.',
    ],
    nichos: [
      { nome: 'Comércio', segmento: 'trafego-pago-para-ecommerce', projetos: P.loja, texto: 'Mostre o que vende, horário e WhatsApp numa página rápida. É o necessário para ser a primeira opção nas buscas da cidade.' },
      { nome: 'Saúde', segmento: 'trafego-pago-para-dentistas', projetos: P.saude, texto: 'Consultórios locais que mostram especialidades e agendamento fácil evitam que o paciente vá até Cascavel.' },
      { nome: 'Serviços pessoais', segmento: 'trafego-pago-para-barbearias', projetos: P.estetica, texto: 'Salões e barbearias com site e agendamento ganham organização e aparecem antes da concorrência.' },
    ],
    perguntaLocal: {
      pergunta: 'Qual o primeiro passo para uma empresa de Braganey aparecer no Google?',
      resposta: 'Criar ou corrigir o Perfil da Empresa no Google e ligá-lo a um site com serviços, endereço e WhatsApp. Em cidades com pouca concorrência online, isso já costuma colocar a empresa entre os primeiros resultados.',
    },
  },
  {
    slug: 'entre-rios-do-oeste-pr',
    publicada: true,
    perfil: 'satelite',
    polo: 'marechal-candido-rondon-pr',
    contexto: [
      'Entre Rios do Oeste é uma das cidades lindeiras ao lago de Itaipu, ao sul de Marechal Cândido Rondon, com cerca de 4.600 habitantes e forte herança da colonização alemã. Tem muitas empresas por habitante, e o agro aparece entre os principais setores, algo pouco comum na região.',
      'A indústria e os serviços pessoais vêm logo depois do comércio. Para uma cidade pequena e ativa, o site ajuda a apresentar a empresa a clientes de Marechal, Santa Helena e Pato Bragado, e a quem visita a região.',
    ],
    nichos: [
      { nome: 'Agro e produção rural', texto: 'Produtores e empresas do agro podem usar o site para mostrar produção, certificações e contato comercial para compradores de fora da cidade.' },
      { nome: 'Indústria', projetos: P.industria, texto: 'Pequenas indústrias ganham credibilidade com um site institucional com produtos, fotos da estrutura e formulário de cotação.' },
      { nome: 'Lazer e gastronomia', segmento: 'trafego-pago-para-restaurantes', projetos: P.turismo, texto: 'Restaurantes e espaços de lazer perto do lago aparecem para os visitantes da região quando têm fotos, cardápio e localização no Google.' },
    ],
    perguntaLocal: {
      pergunta: 'Um site para uma empresa de Entre Rios do Oeste precisa de muitas páginas?',
      resposta: 'Normalmente não. Para a maioria dos negócios locais, uma página bem estruturada resolve. Indústrias com catálogo grande ou empresas que atendem várias cidades podem precisar de páginas por produto ou serviço, e isso a gente define na proposta.',
    },
  },
];

export type CidadeCompleta = CidadeIbge & ConteudoCidade;

const IBGE_POR_SLUG = new Map(CIDADES_IBGE.map((c) => [c.slug, c]));

/** Cidades publicadas, já com os dados do IBGE, na ordem de população */
export const CIDADES_SITES: CidadeCompleta[] = CIDADES_IBGE.flatMap((ibge) => {
  const conteudo = CONTEUDO_CIDADES.find((c) => c.slug === ibge.slug);
  return conteudo && conteudo.publicada ? [{ ...ibge, ...conteudo }] : [];
});

export function getCidadeSites(slug: string): CidadeCompleta | undefined {
  return CIDADES_SITES.find((c) => c.slug === slug);
}

export function getCidadeIbge(slug: string): CidadeIbge | undefined {
  return IBGE_POR_SLUG.get(slug);
}
