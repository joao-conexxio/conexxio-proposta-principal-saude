/**
 * Fonte única de conteúdo da página.
 *
 * Todo dado aqui foi extraído do site atual da Principal Saúde e está anotado
 * em content/brief.md com a origem. Nada é estimado: preço que o site não
 * publica não aparece aqui, e nenhum depoimento foi criado.
 *
 * Convenções de copy:
 * - `**trecho**` vira <strong>.
 * - Sem travessões. Pontuação é vírgula, ponto e dois-pontos.
 */

const REPO = '/conexxio-proposta-principal-saude'

export const site = {
  url: `https://joao-conexxio.github.io${REPO}/`,
  origin: `https://joao-conexxio.github.io${REPO}`,
  title: 'Principal Saúde, clínica popular em Campinas',
  description:
    'Clínica popular no Centro de Campinas. Consultas particulares de R$ 140 a R$ 200 em 21 especialidades, exames no mesmo lugar e agendamento pelo WhatsApp.',
  ogDescription:
    'Consulta particular a partir de R$ 140, em 21 especialidades, no Centro de Campinas. Preço na tela, agendamento pelo WhatsApp.',
  logo: `${REPO}/brand/logo.png`,
  phone: '(19) 3045-9140',
  phoneHref: 'tel:+551930459140',
  phoneSchema: '+55-19-3045-9140',
  endereco: {
    rua: 'Av. Anchieta, 948',
    bairro: 'Centro',
    cidade: 'Campinas',
    uf: 'SP',
    cep: '13015-101',
  },
  mapa: 'https://www.google.com/maps/search/?api=1&query=Av.+Anchieta,+948,+Centro,+Campinas-SP,+13015-101',
  instagram: 'https://www.instagram.com/principalsaudecampinas',
  facebook: 'https://www.facebook.com/principalsaudecampinas',
  crm: 'Responsável técnica: Dra. Claudia Assis Lima, CRM/SP 57597',
} as const

const WA_BASE = 'https://wa.me/551930459140'

/** Monta o link do WhatsApp com a mensagem já escrita. */
export function waLink(texto: string) {
  return `${WA_BASE}?text=${encodeURIComponent(texto)}`
}

export const wa = {
  geral: waLink('Olá! Vim pelo site e gostaria de agendar uma consulta.'),
  exames: waLink('Olá! Vim pelo site e gostaria de saber sobre um exame.'),
  consulta: (especialidade: string) =>
    waLink(`Olá! Vim pelo site e gostaria de agendar consulta com ${especialidade}.`),
} as const

export const nav = [
  { href: '#precos', label: 'Preços' },
  { href: '#exames', label: 'Exames' },
  { href: '#clinica', label: 'A clínica' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const

/* ── HERO ─────────────────────────────────────────────────────────────── */

export const hero = {
  eyebrow: 'Centro de Campinas',
  /** O <em> vira o destaque. Partido para o H1 não depender de innerHTML. */
  h1: ['Consulta com especialista ', 'sem convênio', ' e sem surpresa no valor.'],
  lead:
    'A Principal Saúde é uma clínica particular popular na Av. Anchieta, no Centro. **O preço de cada especialidade está nesta página**, do lado do nome. Você escolhe, manda mensagem e agenda.',
  ctaPrimary: 'Agendar pelo WhatsApp',
  ctaSecondary: 'Ver a tabela completa',
  /** Reforço abaixo dos botões. Só fatos do site. */
  reforco: 'Atendimento particular · 21 especialidades · exames no mesmo endereço',
} as const

/* ── ESPECIALIDADES E PREÇOS ──────────────────────────────────────────── */

/**
 * Os 21 preços, literais do site atual, todos "à vista".
 *
 * `grupo` não existe no site do prospect. Serve só para o filtro por área da
 * página nova, e agrupa pelo que o paciente procura, não por nomenclatura
 * médica. Nenhuma especialidade foi adicionada nem removida.
 */
export type Especialidade = {
  nome: string
  preco: number
  grupo: 'Clínica' | 'Coração e vasos' | 'Mulher' | 'Criança' | 'Mente' | 'Sentidos'
  /** Termos extras para o campo de busca encontrar pelo sintoma. */
  busca?: string
}

export const especialidades: readonly Especialidade[] = [
  { nome: 'Clínico Geral', preco: 140, grupo: 'Clínica', busca: 'consulta geral check-up atestado' },
  { nome: 'Nutricionista', preco: 140, grupo: 'Clínica', busca: 'dieta peso alimentação' },
  { nome: 'Psicóloga', preco: 140, grupo: 'Mente', busca: 'terapia ansiedade' },
  { nome: 'Neuropsicóloga', preco: 140, grupo: 'Mente', busca: 'avaliação memória atenção' },
  { nome: 'Dermatologista', preco: 150, grupo: 'Sentidos', busca: 'pele acne mancha pinta cabelo' },
  { nome: 'Ginecologista', preco: 150, grupo: 'Mulher', busca: 'mulher preventivo diu papanicolau' },
  { nome: 'Oftalmologista', preco: 150, grupo: 'Sentidos', busca: 'olho vista grau óculos' },
  { nome: 'Otorrino', preco: 150, grupo: 'Sentidos', busca: 'ouvido nariz garganta sinusite' },
  { nome: 'Pediatra', preco: 150, grupo: 'Criança', busca: 'criança bebê filho' },
  { nome: 'Urologista', preco: 150, grupo: 'Clínica', busca: 'próstata rim urina homem' },
  { nome: 'Vascular', preco: 150, grupo: 'Coração e vasos', busca: 'varizes veia perna circulação' },
  { nome: 'Gastro', preco: 180, grupo: 'Clínica', busca: 'estômago refluxo intestino gastrite' },
  { nome: 'Geriatra', preco: 180, grupo: 'Clínica', busca: 'idoso terceira idade' },
  { nome: 'Pneumologista', preco: 180, grupo: 'Clínica', busca: 'pulmão respiração asma tosse' },
  { nome: 'Proctologista', preco: 180, grupo: 'Clínica', busca: 'intestino hemorroida' },
  { nome: 'Psiquiatra', preco: 180, grupo: 'Mente', busca: 'depressão ansiedade remédio' },
  { nome: 'Reumatologista', preco: 180, grupo: 'Clínica', busca: 'articulação dor coluna artrite' },
  { nome: 'Cardiologista', preco: 200, grupo: 'Coração e vasos', busca: 'coração pressão infarto' },
  { nome: 'Endocrinologista', preco: 200, grupo: 'Clínica', busca: 'tireoide diabetes hormônio' },
  { nome: 'Neurologista', preco: 200, grupo: 'Clínica', busca: 'cabeça enxaqueca tontura avc' },
  { nome: 'Neuropediatra', preco: 200, grupo: 'Criança', busca: 'criança neurologia tdah' },
] as const

export const precos = {
  eyebrow: 'Tabela de consultas',
  h2: 'Todos os 21 valores, na mesma tela.',
  lead:
    'Preço à vista da consulta, por especialidade. **Toque na linha** para abrir o WhatsApp com a especialidade já escrita na mensagem.',
  filtroLabel: 'Buscar especialidade ou sintoma',
  filtroPlaceholder: 'ex.: coração, pele, criança…',
  grupos: ['Todas', 'Clínica', 'Coração e vasos', 'Mulher', 'Criança', 'Mente', 'Sentidos'] as const,
  vazio: 'Nenhuma especialidade com esse nome. Mande mensagem que a gente confere para você.',
  nota:
    'Valores de consulta informados pela clínica, à vista. **Exames são orçados à parte**, pelo WhatsApp ou pelo telefone.',
} as const

/* ── EXAMES ───────────────────────────────────────────────────────────── */

/**
 * Literais do site atual. A clínica não publica preço de exame em lugar
 * nenhum, então a página não mostra nenhum: o CTA pede orçamento.
 */
export const exames = {
  eyebrow: 'Exames e procedimentos',
  h2: 'Consulta e exame no mesmo endereço.',
  lead:
    'A maior parte do que o médico pede aqui dentro você já faz aqui dentro. **Sem preço fixo publicado:** o valor depende do exame, e a gente passa na hora pelo WhatsApp.',
  cta: 'Pedir orçamento de exame',
  grupos: [
    {
      titulo: 'Imagem',
      itens: [
        'Ultrassom',
        'Ressonância magnética',
        'Tomografia computadorizada',
        'Raio-X',
        'Mamografia',
        'Densitometria óssea',
      ],
    },
    {
      titulo: 'Coração',
      itens: [
        'Eletrocardiograma',
        'Ecocardiograma',
        'Teste ergométrico',
        'Holter 24 horas',
        'MAPA',
      ],
    },
    {
      titulo: 'Ginecológicos',
      itens: [
        'Papanicolau',
        'Colposcopia',
        'Vulvoscopia',
        'Cauterização',
        'Colocação de DIU',
        'Retirada de DIU',
      ],
    },
    {
      titulo: 'Ouvido, nariz e garganta',
      itens: [
        'Audiometria completa',
        'Nasofibrolaringoscopia',
        'Laringoscopia',
        'Retirada de cerume',
      ],
    },
    {
      titulo: 'Visão',
      itens: ['Fundo de olho', 'Pressão intra-ocular', 'Exame de refração'],
    },
    {
      titulo: 'Pele',
      itens: [
        'Retirada de pinta',
        'Anatomo patológico (biópsia)',
        'Procedimentos dermatológicos em geral',
      ],
    },
    {
      titulo: 'Endoscopia e outros',
      itens: [
        'Endoscopia digestiva alta',
        'Colonoscopia',
        'Espirometria',
        'Polissonografia',
        'Doppler de membros inferiores',
        'Secagem de vasinhos',
        'Punção',
      ],
    },
    {
      titulo: 'Laboratoriais',
      itens: [
        'Hemograma',
        'Glicose',
        'Colesterol total e frações',
        'Triglicérides',
        'Urina 1',
        'Urocultura',
      ],
      nota: 'e muitos outros',
    },
  ],
} as const

/* ── A CLÍNICA ────────────────────────────────────────────────────────── */

export const clinica = {
  eyebrow: 'A clínica',
  h2: 'No Centro, com estacionamento e horário que cabe antes do trabalho.',
  lead:
    'A estrutura foi montada para conforto e privacidade. O endereço é de fácil acesso de ônibus ou de carro, e **a clínica abre às 7h30**, de segunda a sábado.',
  horarios: [
    { dias: 'Segunda a sexta', horas: '07h30 às 17h00' },
    { dias: 'Sábado', horas: '07h30 às 12h00' },
    { dias: 'Domingo', horas: 'Fechado', fechado: true },
  ],
  fatos: [
    {
      icone: 'pin' as const,
      titulo: 'Av. Anchieta, 948',
      texto: 'Centro de Campinas, CEP 13015-101. A duas quadras do Terminal Central.',
    },
    {
      icone: 'car' as const,
      titulo: 'Estacionamento',
      texto:
        'Vagas na frente da clínica e convênio com o estacionamento da Rua Major Solon, 262, no Cambuí.',
    },
    {
      icone: 'wallet' as const,
      titulo: 'Particular, sem convênio',
      texto:
        'A clínica não atende plano de saúde. O valor da consulta é o que está na tabela acima, à vista.',
    },
  ],
  ctaMapa: 'Abrir no Google Maps',
} as const

/* ── DÚVIDAS ──────────────────────────────────────────────────────────── */

/**
 * As três perguntas são as mesmas do FAQ do site atual, reescritas. `resposta`
 * são os parágrafos visíveis; `schemaAnswer` é a versão condensada do JSON-LD.
 */
export const faq = {
  eyebrow: 'Dúvidas',
  h2: 'O que perguntam antes de agendar.',
  items: [
    {
      q: 'A Principal Saúde atende convênio?',
      resposta: [
        '**Não.** O atendimento é particular. A proposta da clínica é justamente essa: preço acessível e transparente, sem depender de plano de saúde.',
        'O valor da consulta está na tabela desta página, à vista, por especialidade.',
      ],
      schemaAnswer:
        'Não. O atendimento da Principal Saúde é particular, com valores acessíveis publicados por especialidade. A clínica não atende planos de saúde.',
    },
    {
      q: 'O atendimento abrange todas as idades?',
      resposta: [
        'Depende da especialidade. **Algumas atendem só a partir dos 14 anos.**',
        'Para crianças, a clínica tem Pediatra e Neuropediatra. Se a dúvida for sobre uma especialidade específica, mande mensagem antes de agendar que a recepção confirma a idade atendida.',
      ],
      schemaAnswer:
        'Depende da especialidade: algumas atendem apenas a partir dos 14 anos. Para crianças há Pediatra e Neuropediatra. A recepção confirma a idade atendida por especialidade pelo WhatsApp.',
    },
    {
      q: 'A clínica tem estacionamento?',
      resposta: [
        '**Sim.** Há vagas na frente da clínica, na Av. Anchieta.',
        'Quando elas estão ocupadas, a clínica tem convênio com o estacionamento da Rua Major Solon, 262, no Cambuí.',
      ],
      schemaAnswer:
        'Sim. Há vagas na frente da clínica, na Av. Anchieta, 948, e convênio com o estacionamento da Rua Major Solon, 262, no Cambuí.',
    },
    {
      q: 'Preciso marcar antes ou posso chegar direto?',
      resposta: [
        'O agendamento é feito **pelo WhatsApp ou pelo telefone (19) 3045-9140**, nos dois casos com a mesma equipe.',
        'Marcar antes garante o horário com o especialista que você precisa, porque a agenda de cada área tem dias próprios.',
      ],
      schemaAnswer:
        'O agendamento é feito pelo WhatsApp ou pelo telefone (19) 3045-9140. Marcar antes garante o horário, porque a agenda de cada especialidade tem dias próprios.',
    },
  ],
} as const

/* ── CTA FINAL ────────────────────────────────────────────────────────── */

export const ctaFinal = {
  h2: 'Escolheu a especialidade? É só mandar mensagem.',
  lead:
    'A recepção responde no WhatsApp de segunda a sexta, das 07h30 às 17h00, e no sábado até o meio-dia. **Sem formulário e sem cadastro.**',
  primary: 'Agendar pelo WhatsApp',
  secondary: 'Ligar (19) 3045-9140',
} as const

/* ── RODAPÉ ───────────────────────────────────────────────────────────── */

export const footer = {
  nome: 'Principal Saúde',
  tagline: 'Clínica médica popular em Campinas',
  direitos: 'Todos os direitos reservados.',
  /** Única menção permitida à autoria da proposta. */
  proposta: 'Proposta · Conexxio',
} as const
