import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { Star } from 'lucide-react'

export function WhatsIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.7C5.8.7.7 5.8.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.26 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  )
}

export function InstaIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Stars({ className = 'size-4', tone = 'text-brass' }: { className?: string; tone?: string }) {
  return (
    <span className={`flex gap-0.5 ${tone}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-current`} strokeWidth={0} />
      ))}
    </span>
  )
}

/** Monograma "M" da Maruai: perna azul e perna verde. */
export function Monogram({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden="true">
      <path d="M1 38 11 2h9l10 36h-8.5L15.5 14 9.5 38z" fill={light ? '#ffffff' : '#0c1f5c'} />
      <path d="M18 38 28 2h9l10 36h-8.5L32.5 14 26.5 38z" fill={light ? '#86d99a' : '#1a7a2c'} />
    </svg>
  )
}

/** Marca da Maruai Vidraçaria: monograma + nome. */
export function Wordmark({ light = false, size = 'md' }: { light?: boolean; size?: 'md' | 'lg' }) {
  const big = size === 'lg'
  return (
    <span className={`inline-flex items-center leading-none ${big ? 'gap-3' : 'gap-2.5'}`}>
      <Monogram light={light} className={big ? 'h-11 w-auto' : 'h-8 w-auto sm:h-9'} />
      <span className="flex flex-col">
        <span className={`font-serif font-extrabold tracking-[0.06em] ${big ? 'text-[2rem]' : 'text-[1.45rem] sm:text-[1.6rem]'} ${light ? 'text-white' : 'text-walnut-dark'}`}>MARUAI</span>
        <span className={`mt-0.5 font-sans font-bold tracking-[0.42em] ${big ? 'text-[0.7rem]' : 'text-[0.55rem]'} ${light ? 'text-brass-light' : 'text-walnut'}`}>VIDRAÇARIA</span>
      </span>
    </span>
  )
}

/** Revela o conteúdo com fade suave quando entra na tela. */
export function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  children,
}: {
  as?: ElementType
  className?: string
  delay?: 0 | 1 | 2 | 3
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute('data-in', '')
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${delay ? `reveal-delay-${delay}` : ''} ${className}`}>
      {children}
    </Tag>
  )
}

export function SectionHeading({
  kicker,
  title,
  sub,
  light = false,
  align = 'left',
}: {
  kicker: string
  title: ReactNode
  sub?: ReactNode
  light?: boolean
  align?: 'left' | 'center'
}) {
  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className={`kicker flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''} ${light ? 'text-brass-light' : 'text-walnut'}`}>
        <span className={`h-px w-8 ${light ? 'bg-brass-light/60' : 'bg-walnut/50'}`} aria-hidden="true" />
        {kicker}
      </p>
      <h2 className={`mt-4 text-[2rem] leading-[1.08] font-medium tracking-tight sm:text-5xl ${light ? 'text-cream' : 'text-ink'}`}>
        {title}
      </h2>
      {sub && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-cream/70' : 'text-ink/70'}`}>{sub}</p>}
    </Reveal>
  )
}

/* ---------- visualização de fotos: só deslizar para os lados ---------- */

/** Imagem simples no preview: sem arrastar, sem zoom e sem duplo clique. */
export function previewImage(_node: unknown, info: { image: { url: string; alt?: string } }) {
  return (
    <img
      src={info.image.url}
      alt={info.image.alt ?? ''}
      draggable={false}
      className="ant-image-preview-img cursor-default! select-none [-webkit-user-drag:none]"
    />
  )
}

/**
 * Enquanto o preview está aberto, rolar para os lados (trackpad), girar a roda do mouse
 * ou deslizar o dedo passa para a foto seguinte ou anterior.
 */
export function usePreviewSwipe(open: boolean, step: (dir: 1 | -1) => void) {
  const stepRef = useRef(step)
  stepRef.current = step
  useEffect(() => {
    if (!open) return
    let acc = 0
    let fired = false
    let lastWheel = 0
    let sx = 0
    let sy = 0
    let tracking = false
    const onWheel = (e: WheelEvent) => {
      const now = Date.now()
      if (now - lastWheel > 260) {
        acc = 0
        fired = false
      }
      lastWheel = now
      if (fired) return
      acc += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      if (Math.abs(acc) >= 40) {
        fired = true
        stepRef.current(acc > 0 ? 1 : -1)
      }
    }
    const onTouchStart = (e: TouchEvent) => {
      tracking = e.touches.length === 1
      if (tracking) {
        sx = e.touches[0].clientX
        sy = e.touches[0].clientY
      }
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking) return
      tracking = false
      const t = e.changedTouches[0]
      const dx = t.clientX - sx
      const dy = t.clientY - sy
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) stepRef.current(dx < 0 ? 1 : -1)
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [open])
}
