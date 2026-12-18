// Links internos (#secao) rolam até a seção sem deixar o "#" no endereço.
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function scrollToId(id: string) {
  const behavior: ScrollBehavior = reduceMotion() ? 'auto' : 'smooth'
  if (!id) {
    window.scrollTo({ top: 0, behavior })
    return true
  }
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior, block: 'start' })
  return true
}

export function setupCleanAnchors() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]')
    if (!a) return
    const id = decodeURIComponent(a.getAttribute('href')!.slice(1))
    if (id && !document.getElementById(id)) return
    e.preventDefault()
    // Espera o menu do celular fechar e liberar a rolagem antes de rolar.
    setTimeout(() => scrollToId(id), 0)
    if (location.hash) history.replaceState(null, '', location.pathname + location.search)
  })

  // Quem chega por um link antigo com #secao: rola até ela e limpa o endereço.
  if (location.hash) {
    const id = decodeURIComponent(location.hash.slice(1))
    const go = () => {
      history.replaceState(null, '', location.pathname + location.search)
      // Espera o React montar as seções antes de rolar.
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)))
    }
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
  }
}
