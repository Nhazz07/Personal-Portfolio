import { useEffect, useRef } from 'react'

function FluidSmoke() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let dispose
    let generation = 0

    async function configure() {
      const current = ++generation
      dispose?.()
      dispose = undefined
      if (!pointer.matches || reducedMotion.matches) return

      try {
        const { createSmokeScene } = await import('./animation/createSmokeScene')
        if (current !== generation) return
        dispose = createSmokeScene(canvasRef.current)
      } catch (error) {
        // A decorative effect must never prevent the portfolio from loading.
        if (import.meta.env.DEV) console.warn('Cursor animation unavailable:', error)
      }
    }

    configure()
    pointer.addEventListener('change', configure)
    reducedMotion.addEventListener('change', configure)
    return () => {
      generation += 1
      dispose?.()
      pointer.removeEventListener('change', configure)
      reducedMotion.removeEventListener('change', configure)
    }
  }, [])

  return <canvas ref={canvasRef} className="cursor-atmosphere" aria-hidden="true" />
}

export default FluidSmoke
