import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, Gem, MapPin, Menu, MessageCircle, Phone, Ruler,
  ShieldCheck, Sparkles, Wrench, X,
} from 'lucide-react'
import { Button, Collapse, ConfigProvider, Drawer, FloatButton, Image, Segmented } from 'antd'
import {
  AMBIENTES, BUSINESS, CATEGORIES, CITY, EXTRA, EXTRA_SERVICES, FAQ, GLASS, INSTAGRAM_HANDLE, INSTAGRAM_URL,
  PHONE_DISPLAY, PHONE_TEL, PHOTOS, STEPS, getPhoto, waLink, type CategoryId,
} from './data'
import { InstaIcon, previewImage, Reveal, SectionHeading, usePreviewSwipe, WhatsIcon, Wordmark } from './ui'
import { useInView } from './useInView'
import Orcamento from './QuoteForm'
import { darkTheme } from './theme'

type Filter = CategoryId | 'todos'

const YEAR = new Date().getFullYear()
const GALLERY_INITIAL = 12
const EXT = { target: '_blank', rel: 'noopener noreferrer' } as const

const NAV = [
  { label: 'Serviços', href: '#ambientes' },
  { label: 'Trabalhos', href: '#portfolio' },
  { label: 'Como funciona', href: '#processo' },
  { label: 'Qual vidro?', href: '#vidros' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

function useScrolledPast(offset: () => number) {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > offset())
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return past
}

const headerOffset = () => 40

/* ---------------- Header ---------------- */

function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolledPast(headerOffset)

  useEffect(() => {
    if (!open) return
    const onResize = () => window.innerWidth >= 1280 && setOpen(false)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled ? 'bg-ink/92 shadow-lg shadow-black/15 backdrop-blur-md' : 'bg-gradient-to-b from-ink/60 to-transparent'
      }`}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#inicio" className="shrink-0 rounded-sm" aria-label={`${BUSINESS} – início`}>
          <Wordmark light />
        </a>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="relative py-2 text-sm font-medium text-cream/80 transition hover:text-cream after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform hover:after:scale-x-100">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            type="primary"
            shape="round"
            size="large"
            href="#orcamento"
            icon={<ArrowRight className="size-[18px]" />}
            iconPlacement="end"
            className="hidden px-6 text-sm font-semibold shadow-lg shadow-brass/30 sm:inline-flex"
          >
            Pedir Orçamento
          </Button>
          <Button
            type="text"
            shape="circle"
            size="large"
            className="size-11 text-cream hover:bg-white/10 hover:text-cream xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label="Abrir menu"
            icon={<Menu className="size-6" />}
            onClick={() => setOpen(true)}
          />
        </div>
      </div>

      <ConfigProvider theme={darkTheme}>
        <Drawer
          id="menu-mobile"
          open={open}
          onClose={() => setOpen(false)}
          placement="right"
          size="min(88vw, 400px)"
          title={<Wordmark light />}
          closeIcon={<X className="size-6 text-cream" aria-label="Fechar menu" />}
          classNames={{ section: 'grain', header: 'border-white/10!', body: 'flex flex-col' }}
          styles={{ section: { background: '#07123a' }, body: { padding: '8px 24px 28px' } }}
        >
          <nav aria-label="Menu móvel">
            <ul className="flex flex-col">
              {[...NAV, { label: 'Pedir Orçamento', href: '#orcamento' }].map((n, i) => (
                <li key={n.href} className="fade-up" style={{ animationDelay: `${i * 45}ms` }}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between border-b border-white/8 py-4 font-serif text-2xl text-cream transition hover:text-brass-light"
                  >
                    {n.label}
                    <ArrowRight className="size-5 text-brass transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto space-y-3 pt-8">
            <Button block shape="round" size="large" href={waLink()} {...EXT} icon={<WhatsIcon className="size-5" />} className="h-13 border-0 bg-[#25D366] font-bold text-white shadow-lg shadow-black/20 hover:bg-[#1fbd59]! hover:text-white!">
              WhatsApp
            </Button>
            <Button block shape="round" size="large" href={INSTAGRAM_URL} {...EXT} icon={<InstaIcon className="size-5" />} className="h-13">
              {INSTAGRAM_HANDLE}
            </Button>
            <p className="flex items-center justify-center gap-2 pt-2 text-sm text-cream/60">
              <MapPin className="size-4" aria-hidden="true" /> Atendimento em {CITY}
            </p>
          </div>
        </Drawer>
      </ConfigProvider>
    </header>
  )
}

/* ---------------- Hero ---------------- */

function Hero() {
  const bg = getPhoto('box-elegancia')
  const inset = getPhoto('box-giro')
  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-cream lg:items-center">
      <img
        src={bg.src}
        alt=""
        width={bg.w}
        height={bg.h}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="hero-zoom absolute inset-0 -z-20 size-full object-cover object-[50%_55%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30 lg:bg-gradient-to-r lg:from-ink/95 lg:via-ink/75 lg:to-ink/20" aria-hidden="true" />
      <div className="glass-lines absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container-x grid items-center gap-12 pt-28 pb-14 sm:pb-20 lg:grid-cols-[1.15fr_.85fr] lg:pt-32 lg:pb-24">
        <div>
          <p className="kicker fade-up flex items-center gap-3 text-brass-light">
            <span className="h-px w-8 bg-brass-light/60" aria-hidden="true" />
            Vidraçaria sob medida em Boa Vista-RR
          </p>
          <h1 className="fade-up mt-5 text-[3.2rem] leading-[.95] [animation-delay:.1s] sm:text-7xl lg:text-[5.6rem]">
            O luxo está <em className="text-brass-light">nos detalhes</em>
          </h1>
          <p className="fade-up mt-6 max-w-xl text-base leading-relaxed text-cream/80 [animation-delay:.2s] sm:text-lg">
            Box para banheiro, espelhos, janelas, portas e projetos em vidro feitos sob medida, com instalação rápida e
            acabamento premium.
          </p>
          <div className="fade-up mt-8 flex flex-col gap-3 [animation-delay:.3s] sm:flex-row">
            <Button
              type="primary"
              shape="round"
              size="large"
              href="#orcamento"
              className="group h-13 px-7 text-base"
              icon={<ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
              iconPlacement="end"
            >
              Pedir Orçamento
            </Button>
            <Button ghost shape="round" size="large" href="#portfolio" className="h-13 px-7 text-base font-semibold hover:bg-white/5">
              Ver trabalhos
            </Button>
          </div>
          <ul className="fade-up mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-cream/80 [animation-delay:.4s]">
            <li className="flex items-center gap-2">
              <Check className="size-4 text-brass-light" strokeWidth={3} aria-hidden="true" /> Orçamento sem compromisso
            </li>
            <li className="flex items-center gap-2">
              <Wrench className="size-4 text-brass-light" aria-hidden="true" /> Instalação profissional
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-brass-light" aria-hidden="true" /> {CITY}
            </li>
          </ul>
        </div>

        <figure className="fade-up relative mx-auto hidden w-full max-w-sm [animation-delay:.35s] lg:block">
          <div className="absolute -inset-3 translate-x-6 translate-y-6 rounded-[2rem] border border-brass-light/40" aria-hidden="true" />
          <img
            src={inset.thumb}
            alt={inset.alt}
            width={720}
            height={Math.round((720 * inset.h) / inset.w)}
            className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover object-[50%_40%] shadow-2xl shadow-black/50"
          />
          <figcaption className="absolute -bottom-5 -left-8 rounded-2xl bg-cream px-5 py-4 text-ink shadow-xl">
            <span className="kicker block text-[0.62rem] text-walnut">Sob medida</span>
            <span className="mt-1 block font-serif text-xl leading-tight font-bold">Box de giro</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---------------- Faixa de destaques ---------------- */

function Highlights() {
  const items = [
    { icon: Ruler, title: 'Medição precisa', text: 'Feito sob medida para o seu espaço' },
    { icon: ShieldCheck, title: 'Vidro de qualidade', text: 'Mais segurança e durabilidade' },
    { icon: Wrench, title: 'Instalação profissional', text: 'Rápida e com acabamento premium' },
    { icon: MessageCircle, title: 'Orçamento no WhatsApp', text: 'Rápido e sem compromisso' },
  ]
  return (
    <section aria-label="Destaques" className="border-b border-sand bg-cream-2">
      <ul className="container-x grid grid-cols-2 gap-x-4 gap-y-6 py-8 sm:py-10 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} delay={(i % 4) as 0 | 1 | 2 | 3} className="group flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-walnut-dark text-brass-light shadow-md shadow-walnut-dark/20 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]">
              <Icon className="size-[18px]" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold text-ink sm:text-base">{title}</span>
              <span className="mt-0.5 block text-[13px] leading-snug text-ink/65 sm:text-sm">{text}</span>
            </span>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

/* ---------------- Ambientes ---------------- */

function Ambientes({ onPick }: { onPick: (c: CategoryId) => void }) {
  return (
    <section id="ambientes" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          kicker="O que fazemos"
          title={<>Vidro sob medida <em className="text-walnut">para cada espaço</em></>}
          sub="Para residências e empresas: cada projeto é feito com medição precisa, materiais de qualidade e instalação profissional."
        />
        <Reveal delay={1}>
          <div className="mt-6 inline-flex max-w-full flex-col gap-3 rounded-2xl border border-brass/40 bg-brass/10 px-5 py-4 sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:py-3 sm:pl-3 sm:pr-6">
            <span className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-walnut text-cream">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-bold text-ink">Também fazemos</span>
            </span>
            <span className="flex flex-wrap gap-2">
              {EXTRA_SERVICES.map((t) => (
                <span key={t} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-walnut shadow-sm ring-1 ring-brass/30">
                  {t}
                </span>
              ))}
            </span>
          </div>
        </Reveal>

        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-12 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-6">
          {AMBIENTES.map((a, i) => {
            const p = getPhoto(a.photo)
            return (
              <Reveal as="li" key={a.title} delay={(i % 3) as 0 | 1 | 2} className="w-[82%] shrink-0 snap-start sm:w-auto">
                <a
                  href="#portfolio"
                  onClick={() => onPick(a.category)}
                  className="group relative block overflow-hidden rounded-3xl bg-ink shadow-lg shadow-walnut-dark/10 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-walnut-dark/25"
                  aria-label={`${a.title}: ver trabalhos`}
                >
                  <img
                    src={p.thumb}
                    alt=""
                    width={720}
                    height={Math.round((720 * p.h) / p.w)}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover opacity-90 transition duration-700 ease-out group-hover:scale-[1.05] group-hover:opacity-100 sm:aspect-[3/4]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/35 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-cream sm:p-7">
                    <span className="kicker text-[0.62rem] text-brass-light">0{i + 1}</span>
                    <h3 className="mt-2 text-[1.75rem] leading-tight sm:text-[2rem]">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream/75">{a.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-brass-light backdrop-blur-sm transition group-hover:bg-brass group-hover:text-white">
                      Ver trabalhos
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </ul>
        <p className="mt-4 flex items-center gap-2 text-xs font-medium text-ink/55 sm:hidden">
          Deslize para ver todos os serviços <ArrowRight className="size-3.5" aria-hidden="true" />
        </p>
      </div>
    </section>
  )
}

/* ---------------- Portfólio ---------------- */

function Portfolio({ filter, setFilter }: { filter: Filter; setFilter: (f: Filter) => void }) {
  const [preview, setPreview] = useState({ open: false, current: 0 })
  const list = useMemo(() => (filter === 'todos' ? PHOTOS : PHOTOS.filter((p) => p.category === filter)), [filter])
  usePreviewSwipe(preview.open, (dir) =>
    setPreview((s) => ({ ...s, current: Math.min(Math.max(s.current + dir, 0), list.length - 1) })),
  )
  const [expandedFor, setExpandedFor] = useState<Filter | null>(null)
  const collapsed = expandedFor !== filter && list.length > GALLERY_INITIAL
  const visible = collapsed ? list.slice(0, GALLERY_INITIAL) : list

  const options = CATEGORIES.map((c) => {
    const count = c.id === 'todos' ? PHOTOS.length : PHOTOS.filter((p) => p.category === c.id).length
    return {
      value: c.id,
      label: (
        <span className="inline-flex items-center gap-2 px-1.5 font-semibold whitespace-nowrap">
          {c.label}
          <span className="text-xs tabular-nums opacity-55">{count}</span>
        </span>
      ),
    }
  })

  return (
    <ConfigProvider theme={darkTheme}>
      <section id="portfolio" className="bg-ink py-20 text-cream sm:py-28">
        <div className="container-x">
          <SectionHeading
            light
            kicker="Portfólio"
            title={<>Trabalhos que <em className="text-brass-light">valorizam o imóvel</em></>}
            sub="Box, janelas e portas de vidro feitos sob medida. Toque em uma foto para ampliar."
          />

          <div className="no-scrollbar -mx-5 mt-10 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
            <Segmented<Filter>
              shape="round"
              size="large"
              value={filter}
              onChange={setFilter}
              options={options}
              aria-label="Filtrar trabalhos por serviço"
              className="w-max"
            />
          </div>

          <p className="sr-only" aria-live="polite">
            {visible.length} {visible.length === 1 ? 'foto exibida' : 'fotos exibidas'}
          </p>

          <ul key={filter} className="mt-8 columns-2 gap-3 sm:gap-4 lg:columns-3 lg:gap-5">
            {visible.map((p, i) => (
              <li key={p.id} className="fade-up mb-3 break-inside-avoid sm:mb-4 lg:mb-5" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
                <button
                  type="button"
                  onClick={() => setPreview({ open: true, current: i })}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-ink-2 text-left ring-1 ring-white/5 transition hover:ring-brass/50 sm:rounded-2xl"
                  aria-label={`Ampliar foto: ${p.title}`}
                >
                  <img
                    src={p.thumb}
                    alt={p.alt}
                    width={720}
                    height={Math.round((720 * p.h) / p.w)}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full transition duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent px-3 pt-10 pb-3 text-[13px] leading-snug font-semibold text-cream sm:px-4 sm:pb-4 sm:text-sm lg:translate-y-2 lg:opacity-0 lg:transition lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
                    {p.title}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <Image.PreviewGroup
            items={list.map((p) => ({ src: p.src, alt: p.alt }))}
            preview={{
              open: preview.open,
              current: preview.current,
              onOpenChange: (open) => setPreview((s) => ({ ...s, open })),
              onChange: (current) => setPreview((s) => ({ ...s, current })),
              movable: false,
              imageRender: previewImage,
              countRender: (current, total) => `${current} / ${total}`,
              actionsRender: (_node, info) => (
                <p className="px-4 text-center font-serif text-xl font-bold text-cream [text-shadow:0_2px_12px_rgba(0,0,0,.8)] sm:text-xl">{list[info.current]?.title}</p>
              ),
            }}
          />

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {collapsed && (
              <Button
                shape="round"
                size="large"
                onClick={() => setExpandedFor(filter)}
                icon={<ChevronDown className="size-4" aria-hidden="true" />}
                iconPlacement="end"
                className="h-12 w-full px-6 font-semibold sm:w-auto"
              >
                Mostrar todas as {list.length} fotos
              </Button>
            )}
            <Button
              shape="round"
              size="large"
              href={INSTAGRAM_URL}
              {...EXT}
              icon={<InstaIcon className="size-[18px]" />}
              className="h-12 w-full px-6 font-semibold sm:w-auto"
            >
              Ver mais trabalhos no Instagram
            </Button>
          </div>

          <Reveal className="relative mt-12 flex flex-col items-start gap-4 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="font-serif text-2xl leading-snug font-bold sm:text-[1.8rem]">
              Tem um projeto em vidro? <span className="text-cream/60">A gente mede e faz sob medida.</span>
            </p>
            <Button
              type="primary"
              shape="round"
              size="large"
              href="#orcamento"
              icon={<ArrowRight className="size-4" aria-hidden="true" />}
              iconPlacement="end"
              className="h-12 shrink-0 px-6"
            >
              Pedir Orçamento
            </Button>
          </Reveal>
        </div>
      </section>
    </ConfigProvider>
  )
}

/* ---------------- Processo ---------------- */

function Processo() {
  const icons = [MessageCircle, Ruler, Gem, Wrench]
  const [ref, inView] = useInView<HTMLOListElement>(0.2)
  return (
    <section id="processo" className="overflow-hidden bg-cream-2 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          kicker="Como trabalhamos"
          title={<>Do orçamento <em className="text-walnut">à instalação</em></>}
          sub="Um caminho simples e acompanhado de perto, para você saber exatamente o que vai acontecer em cada etapa."
        />
        <ol ref={ref} data-in={inView ? '' : undefined} className="steps mt-14 grid gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-0">
          {STEPS.map((s, i) => {
            const Icon = icons[i]
            return (
              <li key={s.title} className="step relative pl-20 lg:pr-10 lg:pl-0" style={{ '--i': i } as CSSProperties}>
                <span className="step-dot absolute top-0 left-0 grid size-14 place-items-center rounded-full bg-walnut-dark text-brass-light shadow-lg shadow-walnut-dark/25 ring-[6px] ring-cream-2 after:absolute after:-inset-1 after:rounded-full after:border-2 after:border-brass after:opacity-0 after:content-[''] lg:relative">
                  <Icon className="size-6" aria-hidden="true" />
                  <span className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-brass text-[11px] font-extrabold text-white tabular-nums ring-2 ring-cream-2">
                    {i + 1}
                  </span>
                </span>
                {i < STEPS.length - 1 && (
                  <span
                    className="step-line top-[4.25rem] -bottom-8 left-[26px] w-1 lg:top-[26px] lg:right-3 lg:bottom-auto lg:left-[4.25rem] lg:h-1 lg:w-auto"
                    aria-hidden="true"
                  />
                )}
                <p className="kicker pt-1 text-[0.66rem] text-walnut lg:mt-7 lg:pt-0">Etapa {i + 1}</p>
                <h3 className="mt-2 text-[1.7rem] leading-tight">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{s.text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Sobre ---------------- */

function Sobre() {
  const { instalacao } = EXTRA
  const side = getPhoto('box-transformacao')
  return (
    <section id="sobre" className="overflow-hidden py-20 sm:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative pr-16 pb-10 sm:pr-28">
          <img
            src={instalacao.thumb}
            alt={instalacao.alt}
            width={instalacao.w}
            height={instalacao.h}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full rounded-3xl object-cover object-[50%_30%] shadow-xl shadow-walnut-dark/15"
          />
          <img
            src={side.thumb}
            alt={side.alt}
            width={720}
            height={Math.round((720 * side.h) / side.w)}
            loading="lazy"
            decoding="async"
            className="absolute right-0 bottom-0 aspect-[3/5] w-[38%] rounded-2xl border-[6px] border-cream object-cover shadow-2xl shadow-walnut-dark/25"
          />
          <div className="absolute top-5 -left-2 rounded-2xl bg-walnut-dark px-4 py-3 text-cream shadow-lg sm:top-8 sm:-left-5">
            <span className="kicker block text-[0.6rem] text-brass-light">Nossa equipe</span>
            <span className="mt-1 block font-serif text-xl leading-tight font-bold">Instalação profissional</span>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            kicker="Sobre a Maruai"
            title={<>Vidro bem instalado <em className="text-walnut">faz toda a diferença</em></>}
          />
          <Reveal delay={1} className="mt-6 space-y-4 text-base leading-relaxed text-ink/75 sm:text-lg">
            <p>
              A {BUSINESS} faz box para banheiro, espelhos, janelas, portas e projetos em vidro sob medida em {CITY},
              para residências e empresas.
            </p>
            <p>
              Cada projeto começa com uma medição precisa e termina com uma instalação feita por profissionais, para um
              resultado bonito, seguro e durável.
            </p>
          </Reveal>
          <Reveal as="ul" delay={2} className="mt-8 grid gap-3 sm:grid-cols-2">
            {['Atendimento especializado', 'Materiais de qualidade', 'Instalação profissional', 'Acabamento premium'].map((t) => (
              <li key={t} className="flex items-start gap-3 rounded-2xl border border-sand/70 bg-white/60 px-4 py-3 text-[15px] font-medium transition hover:border-brass/50 hover:bg-white">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brass/15 text-brass-dark">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </Reveal>
          <Reveal delay={3} as="figure" className="mt-10 border-l-2 border-brass pl-5">
            <blockquote className="font-serif text-2xl leading-snug font-bold text-ink sm:text-[1.7rem]">
              Transparência em cada detalhe. <span className="text-walnut">Compromisso em cada entrega.</span>
            </blockquote>
            <figcaption className="mt-2 text-sm text-ink/60">{BUSINESS}</figcaption>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Vidro comum x temperado ---------------- */

function Vidros() {
  const { temperado } = EXTRA
  return (
    <ConfigProvider theme={darkTheme}>
      <section id="vidros" className="relative isolate overflow-hidden bg-walnut-dark py-20 text-cream sm:py-28">
        <div className="glass-lines absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div className="absolute -top-40 -right-40 -z-10 size-[32rem] rounded-full bg-brass/15 blur-3xl" aria-hidden="true" />
        <div className="container-x">
          <SectionHeading
            light
            kicker="Antes de escolher"
            title={<>Vidro comum <em className="text-brass-light">ou temperado?</em></>}
            sub="A escolha errada pode causar prejuízo. Entenda a diferença e faça o seu projeto do jeito certo."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-[.8fr_1.2fr] lg:gap-6">
            <Reveal className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-8">
              <span className="inline-flex w-max items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-[0.18em] text-cream/80 uppercase">
                Vidro comum
              </span>
              <ul className="mt-6 space-y-4">
                {GLASS.comum.map((t) => (
                  <li key={t} className="flex items-center gap-3 text-[15px] text-cream/75">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e5484d]/15 text-[#ff8589]">
                      <X className="size-4" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={1} className="grid overflow-hidden rounded-3xl bg-cream text-ink shadow-2xl shadow-black/30 sm:grid-cols-[1fr_.85fr]">
              <div className="p-7 sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-brass px-3 py-1 text-xs font-bold tracking-[0.18em] text-white uppercase">
                  <ShieldCheck className="size-3.5" aria-hidden="true" /> Vidro temperado
                </span>
                <ul className="mt-6 space-y-4">
                  {GLASS.temperado.map((t) => (
                    <li key={t} className="flex items-center gap-3 text-[15px] font-semibold">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brass/15 text-brass-dark">
                        <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <Button
                  shape="round"
                  size="large"
                  href={waLink('Olá, Maruai! Vim pelo site e queria ajuda para escolher o vidro certo.')}
                  {...EXT}
                  icon={<WhatsIcon className="size-[18px]" />}
                  className="mt-8 h-12 border-0 bg-[#25D366] px-6 font-bold text-white shadow-md shadow-[#25D366]/30 hover:bg-[#1fbd59]! hover:text-white! max-sm:w-full"
                >
                  Me ajude a escolher
                </Button>
              </div>
              <img
                src={temperado.thumb}
                alt={temperado.alt}
                width={temperado.w}
                height={temperado.h}
                loading="lazy"
                decoding="async"
                className="h-56 w-full object-cover sm:h-full"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </ConfigProvider>
  )
}

/* ---------------- Perguntas frequentes ---------------- */

function Faq() {
  return (
    <section id="duvidas" className="bg-cream-2 py-20 sm:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          kicker="Dúvidas frequentes"
          title={<>Antes de <em className="text-walnut">começar</em></>}
          sub="O básico sobre como funciona o atendimento. Ficou alguma dúvida? Chame no WhatsApp."
        />
        <Reveal delay={1}>
          <Collapse
            accordion
            ghost
            size="large"
            defaultActiveKey={['0']}
            expandIconPlacement="end"
            expandIcon={({ isActive }) => (
              <span className={`grid size-8 place-items-center rounded-full border transition ${isActive ? 'rotate-180 border-brass bg-brass text-white' : 'border-sand bg-white text-walnut'}`}>
                <ChevronDown className="size-4" aria-hidden="true" />
              </span>
            )}
            className="rounded-none border-t border-sand [&_.ant-collapse-item]:rounded-none [&_.ant-collapse-body]:px-1 [&_.ant-collapse-header]:items-center [&_.ant-collapse-header]:px-1"
            items={FAQ.map((f, i) => ({
              key: String(i),
              label: <span className="font-serif text-xl leading-snug font-bold text-ink sm:text-[1.4rem]">{f.q}</span>,
              children: <p className="max-w-2xl text-[15px] leading-relaxed text-ink/70 sm:text-base">{f.a}</p>,
              className: 'border-b border-sand',
            }))}
          />
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Contato ---------------- */

type ContactItem = { key: string; icon: ReactNode; label: string; lines: ReactNode[]; href?: string; action?: string; accent?: string }

const CONTACTS: ContactItem[] = [
  {
    key: 'whatsapp',
    icon: <WhatsIcon className="size-6" />,
    label: 'WhatsApp',
    lines: [PHONE_DISPLAY],
    href: waLink(),
    action: 'Chamar no WhatsApp',
    accent: 'bg-[#25D366] text-white',
  },
  {
    key: 'instagram',
    icon: <InstaIcon className="size-6" />,
    label: 'Instagram',
    lines: [INSTAGRAM_HANDLE],
    href: INSTAGRAM_URL,
    action: 'Ver perfil',
    accent: 'bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white',
  },
  {
    key: 'area',
    icon: <MapPin className="size-6" aria-hidden="true" />,
    label: 'Atendimento',
    lines: [CITY, 'Vamos até você para medir e instalar'],
  },
]

function ContactCard({ item }: { item: ContactItem }) {
  const body = (
    <div
      className={`group flex h-full items-start gap-4 rounded-3xl border border-sand bg-white/75 p-5 transition duration-300 ${
        item.href ? 'hover:-translate-y-0.5 hover:border-brass/50 hover:bg-white hover:shadow-xl hover:shadow-walnut-dark/10' : ''
      }`}
    >
      <span className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${item.accent ?? 'bg-walnut-dark text-brass-light'}`}>
        {item.icon}
      </span>
      <span className="min-w-0">
        <span className="kicker block text-[0.62rem] text-walnut">{item.label}</span>
        {item.lines.map((l, i) => (
          <span key={i} className={`block text-[15px] leading-snug [overflow-wrap:anywhere] ${i === 0 ? 'mt-1.5 font-bold text-ink' : 'mt-0.5 text-ink/65'}`}>
            {l}
          </span>
        ))}
        {item.action && (
          <span className="mt-2.5 inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap text-brass-dark">
            {item.action}
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        )}
      </span>
    </div>
  )
  return item.href ? (
    <a href={item.href} {...EXT} className="block h-full rounded-[24px]">
      {body}
    </a>
  ) : (
    body
  )
}

function Contato() {
  const bg = getPhoto('box-sob-medida')
  return (
    <section id="contato" className="border-t border-sand bg-cream-2/60 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          kicker="Contato"
          title={<>Seu orçamento começa <em className="text-walnut">no WhatsApp</em></>}
          sub="Não temos loja física: o atendimento é todo pelo WhatsApp, e a nossa equipe vai até você para medir e instalar."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-8 [&>*]:min-w-0">
          <Reveal as="ul" className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {CONTACTS.map((c) => (
              <li key={c.key} className={c.key === 'area' ? 'sm:col-span-2 lg:col-span-1' : ''}>
                <ContactCard item={c} />
              </li>
            ))}
          </Reveal>

          <Reveal delay={1} className="relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[2rem] bg-ink p-7 text-cream shadow-xl shadow-walnut-dark/15 sm:p-10">
            <img src={bg.thumb} alt="" width={720} height={Math.round((720 * bg.h) / bg.w)} loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/10" aria-hidden="true" />
            <span className="kicker text-brass-light">Orçamento rápido</span>
            <p className="mt-3 max-w-md font-serif text-[2.1rem] leading-[1.02] font-bold sm:text-[2.6rem]">
              Mande as medidas e receba o seu orçamento <span className="text-brass-light">sem compromisso</span>
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                shape="round"
                size="large"
                href={waLink()}
                {...EXT}
                icon={<WhatsIcon className="size-5" />}
                className="h-13 border-0 bg-[#25D366] px-7 text-base font-bold text-white shadow-lg shadow-black/25 hover:bg-[#1fbd59]! hover:text-white!"
              >
                Chamar no WhatsApp
              </Button>
              <Button ghost shape="round" size="large" href={`tel:${PHONE_TEL}`} icon={<Phone className="size-[18px]" aria-hidden="true" />} className="h-13 px-7 text-base font-semibold hover:bg-white/5">
                Ligar
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="bg-ink pt-16 pb-28 text-cream/75 lg:pb-12">
      <div className="container-x">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Vidraçaria sob medida em {CITY}: box, espelhos, janelas, portas e projetos em vidro.
            </p>
            <div className="mt-6 flex gap-2">
              <a href={waLink()} {...EXT} aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full border border-white/15 text-cream transition hover:border-brass hover:bg-brass hover:text-white">
                <WhatsIcon className="size-[18px]" />
              </a>
              <a href={INSTAGRAM_URL} {...EXT} aria-label={`Instagram ${INSTAGRAM_HANDLE}`} className="grid size-10 place-items-center rounded-full border border-white/15 text-cream transition hover:border-brass hover:bg-brass hover:text-white">
                <InstaIcon className="size-[18px]" />
              </a>
            </div>
          </div>
          <div>
            <h2 className="kicker font-sans text-[0.68rem] text-brass-light">Serviços</h2>
            <ul className="mt-4 space-y-1.5 text-sm">
              {['Box para banheiro', 'Janelas e esquadrias', 'Portas de vidro', ...EXTRA_SERVICES].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="kicker font-sans text-[0.68rem] text-brass-light">Contato</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={waLink()} {...EXT} className="inline-flex items-center gap-2 hover:text-cream">
                  <WhatsIcon className="size-4" /> WhatsApp {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 hover:text-cream">
                  <Phone className="size-4" aria-hidden="true" /> Ligar {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} {...EXT} className="inline-flex items-center gap-2 hover:text-cream">
                  <InstaIcon className="size-4" /> Instagram {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="size-4" aria-hidden="true" /> Atendimento em {CITY}
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-8 text-xs text-cream/50 sm:flex-row sm:justify-between">
          <p>© {YEAR} {BUSINESS} · {CITY}</p>
          <p>
            Site desenvolvido por{' '}
            <a href="https://www.linkedin.com/in/ghabriel-elias/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cream/70 underline-offset-4 hover:text-brass-light hover:underline">
              Ghabriel Elias
            </a>{' '}
            · Projeto de extensão UniSantacruz
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ---------------- Botões flutuantes ---------------- */

function FloatingActions() {
  return (
    <FloatButton.Group
      shape="circle"
      style={{ insetInlineEnd: 16, bottom: 'max(16px, env(safe-area-inset-bottom))' }}
    >
      <FloatButton
        href={INSTAGRAM_URL}
        target="_blank"
        type="primary"
        icon={<InstaIcon className="size-5 text-white" />}
        tooltip={{ title: `Instagram ${INSTAGRAM_HANDLE}`, placement: 'left' }}
        aria-label="Instagram"
        className="border-0 bg-transparent bg-origin-border bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] shadow-lg shadow-black/25 hover:brightness-110 max-sm:hidden"
      />
      <FloatButton
        href={waLink()}
        target="_blank"
        type="primary"
        icon={<WhatsIcon className="size-5 text-white" />}
        tooltip={{ title: 'Falar no WhatsApp', placement: 'left' }}
        aria-label="Falar no WhatsApp"
        className="bg-[#25D366] shadow-lg shadow-black/25 hover:bg-[#1fbd59]"
      />
    </FloatButton.Group>
  )
}

/* ---------------- App ---------------- */

export default function App() {
  const [filter, setFilter] = useState<Filter>('todos')
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-ink">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Highlights />
        <Ambientes onPick={setFilter} />
        <Portfolio filter={filter} setFilter={setFilter} />
        <Processo />
        <Vidros />
        <Sobre />
        <Faq />
        <Orcamento />
        <Contato />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
