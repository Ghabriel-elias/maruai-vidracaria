import type { ReactNode } from 'react'
import {
  AppWindow, Building2, Check, DoorOpen, Ellipsis, Lock, MapPin, Phone, RectangleVertical, Ruler, ShieldCheck,
  ShowerHead, User, Wrench,
} from 'lucide-react'
import { Button, ConfigProvider, Form, Input, Radio } from 'antd'
import { AMBIENTE_OPTIONS, GLASS_OPTIONS, PHONE_DISPLAY, PHONE_TEL, buildQuoteMessage, waLink, type QuoteValues } from './data'
import { Reveal, WhatsIcon } from './ui'

const AMBIENTE_ICONS = [ShowerHead, AppWindow, DoorOpen, RectangleVertical, Building2, Ellipsis]
/** Rótulos curtos para os cartões; o valor completo continua indo na mensagem. */
const AMBIENTE_LABELS = ['Box', 'Janela', 'Porta', 'Espelho', 'Fachada', 'Outro']
const GLASS_LABELS = ['Temperado', 'Comum', 'Não sei']

const PERKS = [
  { icon: Ruler, text: 'Medição precisa antes de fabricar' },
  { icon: ShieldCheck, text: 'Vidros de alta qualidade' },
  { icon: Wrench, text: 'Instalação profissional' },
]

function AmbientePicker({ value, onChange }: { value?: string; onChange?: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label="Serviço" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {AMBIENTE_OPTIONS.map((o, i) => {
        const Icon = AMBIENTE_ICONS[i] ?? Ellipsis
        const active = value === o
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={active}
            title={o}
            onClick={() => onChange?.(o)}
            className={`group relative flex min-h-[50px] items-center gap-2 rounded-xl border py-2 pr-4 pl-2 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass sm:gap-2.5 sm:pr-6 ${
              active
                ? 'border-brass bg-brass/10 shadow-[0_0_0_3px_rgba(30,143,56,.16)]'
                : 'border-sand bg-white hover:-translate-y-0.5 hover:border-brass hover:bg-brass/[.05] hover:shadow-[0_10px_24px_-12px_rgba(20,107,42,.45)]'
            }`}
          >
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-lg transition sm:size-8 ${
                active ? 'bg-ink text-brass-light' : 'bg-cream-2 text-walnut group-hover:bg-ink group-hover:text-brass-light'
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span className={`text-[13.5px] leading-tight font-semibold sm:text-[15px] ${active ? 'text-ink' : 'text-ink/75 group-hover:text-ink'}`}>
              {AMBIENTE_LABELS[i] ?? o}
            </span>
            {active && (
              <span className="absolute top-1.5 right-1.5 grid size-4 place-items-center rounded-full bg-brass text-white">
                <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

function FieldLabel({ n, children, optional }: { n: number; children: ReactNode; optional?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 text-[15px] whitespace-nowrap">
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-[12px] font-bold text-cream">{n}</span>
      <span className="font-semibold text-ink">{children}</span>
      {optional && <span className="text-[13px] font-normal text-ink/45">opcional</span>}
    </span>
  )
}

export default function Orcamento() {
  const [form] = Form.useForm<QuoteValues>()

  const submit = (values: QuoteValues) => {
    const url = waLink(buildQuoteMessage(values))
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url
  }

  return (
    <section id="orcamento" className="relative py-16 sm:py-20 lg:scroll-mt-[-84px]">
      <div className="container-x relative">
        <Reveal>
          <div className="grid overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_80px_-30px_rgba(7,18,58,.35)] ring-1 ring-sand lg:grid-cols-[.72fr_1.28fr]">
            {/* Painel escuro */}
            <div className="glass-lines relative overflow-hidden bg-[radial-gradient(130%_160%_at_0%_0%,#173a8c_0%,#0e2466_55%,#07123a_100%)] px-6 py-6 text-cream sm:px-9 lg:py-7">
              <span aria-hidden="true" className="pointer-events-none absolute -top-16 -right-10 size-56 rounded-full bg-brass/25 blur-3xl" />
              <div className="relative flex h-full flex-col">
                <h2 className="font-serif text-[2.3rem] leading-[1.02] font-medium sm:text-[2.8rem]">
                  Pedir <em className="text-brass-light">Orçamento</em>
                </h2>
                <ul className="mt-6 space-y-3 max-lg:hidden">
                  {PERKS.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-3 text-[15px] font-medium text-cream/85">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brass/15 text-brass-light ring-1 ring-brass-light/30">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7 max-lg:hidden">
                  <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 text-[15px] font-semibold text-brass-light hover:text-cream">
                    <Phone className="size-4" aria-hidden="true" /> Prefere ligar? {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>

            {/* Formulário */}
            <ConfigProvider theme={{ components: { Form: { itemMarginBottom: 18, verticalLabelPadding: '0 0 10px' }, Input: { paddingBlockLG: 9, inputFontSizeLG: 15 } } }}>
              <Form<QuoteValues>
                form={form}
                layout="vertical"
                size="large"
                requiredMark={false}
                onFinish={submit}
                scrollToFirstError={{ behavior: 'smooth', block: 'center' }}
                aria-label="Formulário de orçamento pelo WhatsApp"
                className="px-4 pt-6 pb-5 sm:px-8 [&_.ant-form-item-label>label]:h-auto!"
              >
                <Form.Item name="ambiente" label={<FieldLabel n={1}>O que você precisa?</FieldLabel>} rules={[{ required: true, message: 'Escolha um serviço.' }]}>
                  <AmbientePicker />
                </Form.Item>
                <Form.Item name="vidro" label={<FieldLabel n={2} optional>Tipo de vidro</FieldLabel>}>
                  <Radio.Group options={GLASS_OPTIONS.map((v, i) => ({ value: v, label: GLASS_LABELS[i] }))} className="flex flex-wrap items-center gap-x-6 gap-y-2.5 [&_.ant-radio-wrapper]:me-0 [&_.ant-radio-wrapper]:text-[15px] [&_.ant-radio-wrapper]:font-medium [&_.ant-radio-wrapper]:text-ink/80" />
                </Form.Item>
                <div className="grid gap-x-4 sm:grid-cols-2 lg:grid-cols-3">
                  <Form.Item name="nome" label={<FieldLabel n={3}>Seu nome</FieldLabel>} rules={[{ required: true, whitespace: true, message: 'Conte como podemos te chamar.' }]}>
                    <Input autoComplete="name" prefix={<User className="mr-1 size-[18px] text-brass-dark" aria-hidden="true" />} placeholder="Ex.: Maria Silva" />
                  </Form.Item>
                  <Form.Item name="bairro" label={<FieldLabel n={4}>Bairro</FieldLabel>} rules={[{ required: true, whitespace: true, message: 'Informe o bairro.' }]}>
                    <Input autoComplete="address-level3" prefix={<MapPin className="mr-1 size-[18px] text-brass-dark" aria-hidden="true" />} placeholder="Ex.: Caçari" />
                  </Form.Item>
                  <Form.Item name="medidas" label={<FieldLabel n={5} optional>Medidas</FieldLabel>} className="sm:col-span-2 lg:col-span-1">
                    <Input prefix={<Ruler className="mr-1 size-[18px] text-brass-dark" aria-hidden="true" />} placeholder="Ex.: 1,20 × 1,90 m" />
                  </Form.Item>
                </div>
                <Form.Item name="mensagem" label={<FieldLabel n={6} optional>Conte sobre o projeto</FieldLabel>}>
                  <Input.TextArea autoSize={{ minRows: 1, maxRows: 6 }} placeholder="Ex.: box de correr com perfil preto, vidro incolor, banheiro de 1,20 m de largura." />
                </Form.Item>
                <div className="mt-1 flex flex-col-reverse items-center gap-3 sm:flex-row sm:justify-between">
                  <p className="text-center text-[13px] leading-relaxed text-ink/50 sm:text-left">
                    <Lock className="mr-1 -mt-0.5 inline size-3.5" aria-hidden="true" />O WhatsApp abre com a mensagem pronta. Nada fica salvo neste site.
                  </p>
                  <Button
                    htmlType="submit"
                    type="primary"
                    shape="round"
                    icon={<WhatsIcon className="size-[18px]" />}
                    className="h-11 shrink-0 border-0 bg-[#25D366] px-6 text-[15px] font-bold text-white shadow-md shadow-[#25D366]/30 hover:bg-[#1fbd59]! hover:text-white! max-sm:w-full"
                  >
                    Enviar pelo WhatsApp
                  </Button>
                </div>
              </Form>
            </ConfigProvider>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
