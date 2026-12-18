/* Dados públicos da empresa (Instagram @maruaividracaria, coletados em 18/12/2026). Sem endereço físico: atendimento pelo WhatsApp. */

export const BUSINESS = 'Maruai Vidraçaria'
export const PHONE_DISPLAY = '(95) 99166-0968'
export const PHONE_TEL = '+5595991660968'
export const WA_NUMBER = '5595991660968'
export const INSTAGRAM_HANDLE = '@maruaividracaria'
export const INSTAGRAM_URL = 'https://www.instagram.com/maruaividracaria/'
export const CITY = 'Boa Vista-RR'

export const WA_GREETING = 'Olá, Maruai! Vim pelo site e gostaria de um orçamento.'

export function waLink(text: string = WA_GREETING) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
}

export type QuoteValues = { nome: string; ambiente: string; vidro?: string; bairro: string; medidas?: string; mensagem?: string }

/** Monta a mensagem do formulário de orçamento enviada pelo WhatsApp. */
export function buildQuoteMessage(v: QuoteValues) {
  const t = (s?: string) => (s ?? '').trim()
  return [
    WA_GREETING,
    '',
    `*Nome:* ${t(v.nome)}`,
    `*Serviço:* ${v.ambiente}`,
    v.vidro ? `*Tipo de vidro:* ${v.vidro}` : null,
    t(v.medidas) ? `*Medidas aproximadas:* ${t(v.medidas)}` : null,
    `*Bairro:* ${t(v.bairro)}`,
    t(v.mensagem) ? `*Mensagem:* ${t(v.mensagem)}` : null,
  ]
    .filter((l): l is string => l !== null)
    .join('\n')
}

/* ---------- fotos (Instagram @maruaividracaria) ---------- */

const full = import.meta.glob<string>('./assets/fotos/*.jpg', { eager: true, import: 'default' })
const thumbs = import.meta.glob<string>('./assets/thumbs/*.jpg', { eager: true, import: 'default' })

export type CategoryId = 'box' | 'janelas' | 'portas'

export type Photo = {
  id: string
  src: string
  thumb: string
  w: number
  h: number
  title: string
  alt: string
  category: CategoryId
}

type PhotoInput = Omit<Photo, 'src' | 'thumb'>

function photo(p: PhotoInput): Photo {
  return { ...p, src: full[`./assets/fotos/${p.id}.jpg`], thumb: thumbs[`./assets/thumbs/${p.id}.jpg`] }
}

export const PHOTOS: Photo[] = [
  photo({ id: 'box-giro', w: 730, h: 1600, category: 'box', title: 'Box de giro com perfil preto', alt: 'Box de vidro de giro com perfis pretos, nicho iluminado e ducha de teto' }),
  photo({ id: 'janela-fachada', w: 1035, h: 1600, category: 'janelas', title: 'Janela de vidro na fachada', alt: 'Janela de correr de vidro em fachada de casa, vista ao entardecer' }),
  photo({ id: 'porta-entrada', w: 806, h: 1600, category: 'portas', title: 'Porta de vidro na entrada', alt: 'Porta de vidro com perfis pretos na entrada de uma casa, com vista para a cozinha' }),
  photo({ id: 'box-elegancia', w: 836, h: 1548, category: 'box', title: 'Box em banheiro de granilite', alt: 'Box de vidro com perfil preto em banheiro de granilite com janela basculante' }),
  photo({ id: 'janela-sala', w: 786, h: 1051, category: 'janelas', title: 'Janela de correr na sala', alt: 'Janela de vidro de correr instalada em parede clara' }),
  photo({ id: 'box-correr', w: 772, h: 1262, category: 'box', title: 'Box de correr', alt: 'Box de vidro de correr em banheiro bege com janela e nicho' }),
  photo({ id: 'portas-vidro', w: 892, h: 891, category: 'portas', title: 'Portas de vidro temperado', alt: 'Três portas de vidro temperado em ambiente comercial claro' }),
  photo({ id: 'box-sob-medida', w: 1253, h: 684, category: 'box', title: 'Box sob medida', alt: 'Box de vidro incolor com ferragens cromadas em banheiro com janela e nicho iluminado' }),
  photo({ id: 'janela-interna', w: 804, h: 1600, category: 'janelas', title: 'Janela ampla na sala', alt: 'Janela ampla de vidro em sala de estar com vista para o quintal' }),
  photo({ id: 'box-preto', w: 901, h: 1600, category: 'box', title: 'Box até o teto', alt: 'Box de vidro até o teto com perfil preto em banheiro cinza' }),
  photo({ id: 'porta-obra', w: 993, h: 1600, category: 'portas', title: 'Porta de vidro em obra', alt: 'Porta de vidro temperado com puxadores instalada em obra' }),
  photo({ id: 'box-transformacao', w: 633, h: 1476, category: 'box', title: 'Banheiro transformado', alt: 'Box de vidro de correr com perfil preto e nicho iluminado' }),
]

export function getPhoto(id: string): Photo {
  const p = PHOTOS.find((x) => x.id === id)
  if (!p) throw new Error(`Foto não encontrada: ${id}`)
  return p
}

/** Fotos usadas fora da galeria. */
export const EXTRA = {
  instalacao: photo({ id: 'instalacao', w: 698, h: 954, category: 'box', title: 'Instalação', alt: 'Instalador da Maruai Vidraçaria fixando a ferragem de um box de vidro' }),
  temperado: photo({ id: 'comum-temperado', w: 548, h: 540, category: 'box', title: 'Vidro temperado', alt: 'Box de vidro temperado com perfis pretos em banheiro claro' }),
}

export const CATEGORIES: { id: CategoryId | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'box', label: 'Box para banheiro' },
  { id: 'janelas', label: 'Janelas' },
  { id: 'portas', label: 'Portas de vidro' },
]

export const AMBIENTES: { title: string; text: string; photo: string; category: CategoryId }[] = [
  { title: 'Box para banheiro', text: 'Box de correr ou de giro, incolor ou com perfil preto, feito sob medida para encaixar perfeitamente no seu banheiro.', photo: 'box-giro', category: 'box' },
  { title: 'Janelas e esquadrias', text: 'Mais luz natural, ventilação e segurança, com janelas sob medida para casas e empresas.', photo: 'janela-fachada', category: 'janelas' },
  { title: 'Portas de vidro', text: 'Uma entrada mais elegante e iluminada, com vidro temperado e instalação profissional.', photo: 'porta-entrada', category: 'portas' },
]

export const EXTRA_SERVICES = ['Espelhos', 'Fachadas', 'Projetos em vidro']

export const AMBIENTE_OPTIONS = [
  'Box para banheiro',
  'Janela / esquadria',
  'Porta de vidro',
  'Espelho',
  'Fachada',
  'Outro projeto em vidro',
]

/** Tipo de vidro (pergunta opcional do formulário). */
export const GLASS_OPTIONS = ['Temperado', 'Comum', 'Não sei, quero ajuda para escolher']

export const STEPS = [
  { title: 'Orçamento no WhatsApp', text: 'Você conta o que precisa e, se puder, manda fotos e medidas aproximadas do espaço.' },
  { title: 'Medição precisa', text: 'Conferimos as medidas para o vidro encaixar perfeitamente, sem folgas nem improvisos.' },
  { title: 'Vidro sob medida', text: 'Definimos com você o vidro, as ferragens e o acabamento ideais para o seu projeto.' },
  { title: 'Instalação profissional', text: 'Instalação rápida, com alinhamento, segurança e acabamento premium.' },
]

/* Comparativo do post "Vidro comum ou temperado?" do Instagram. */
export const GLASS = {
  comum: ['Mais frágil e inseguro', 'Maior risco de acidentes', 'Menos resistência', 'Pode gerar prejuízo'],
  temperado: ['Muito mais resistente', 'Mais segurança para você', 'Maior durabilidade', 'Acabamento premium'],
}

/* Perguntas frequentes: só repetem informações que já aparecem no site e no Instagram. */
export const FAQ = [
  {
    q: 'Como faço para pedir um orçamento?',
    a: 'Preencha o formulário desta página ou chame direto no WhatsApp (95) 99166-0968. Conte o que você precisa e, se tiver, mande as medidas aproximadas e fotos do local.',
  },
  {
    q: 'Vocês têm loja física?',
    a: 'O atendimento é todo pelo WhatsApp: você pede o orçamento por lá e a equipe vai até o local para a medição e a instalação, em Boa Vista-RR.',
  },
  {
    q: 'Qual a diferença entre vidro comum e temperado?',
    a: 'O vidro temperado é muito mais resistente e seguro, por isso é o indicado para box, portas e janelas. Na dúvida, chame no WhatsApp que ajudamos a escolher o vidro certo.',
  },
  {
    q: 'Atendem empresas também?',
    a: 'Sim. Fazemos projetos sob medida para residências e empresas, de box e espelhos a janelas, portas e fachadas.',
  },
  {
    q: 'Quais serviços vocês fazem?',
    a: 'Box para banheiro, espelhos, janelas e esquadrias, portas de vidro, fachadas e outros projetos em vidro, sempre sob medida.',
  },
]
