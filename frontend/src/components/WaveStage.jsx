import { useEffect, useRef } from 'react'

/* Onda de fios finos, no espírito da logo WaveSync: três véus de seda
 * translúcidos formados por dezenas de fios finos que se torcem no espaço,
 * afinando onde se cruzam e se abrindo em leques suaves. Desenhada em
 * <canvas> 2D com escala de devicePixelRatio, sobre o próprio fundo da página. */

const COLORS = ['#16376a', '#2a5590', '#4579ae', '#6696c4', '#86aed6']
const VEILS = 3
const STRANDS = 28

function WaveStage({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches

    let W = 0
    let H = 0
    let raf = 0
    let running = false
    let visible = true
    let start = performance.now()
    let elapsed = 0
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      W = Math.max(1, rect.width)
      H = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(elapsed)
    }

    const center = (u, t, k) =>
      Math.sin(u * 1.05 + t * 0.22 + k * 1.9) * 0.62 +
      Math.sin(u * 2.15 - t * 0.15 + k * 2.7 + 0.8) * 0.26 +
      Math.sin(u * 0.5 + t * 0.1 + k) * 0.18

    function draw(t) {
      ctx.clearRect(0, 0, W, H)
      const mobile = W < 720
      const cy = H * (mobile ? 0.24 : 0.46) + mouse.y * 10
      const amp = H * 0.2 * (mobile ? 0.7 : 1)
      const spread = H * 0.085 * (mobile ? 1.0 : 1)
      const N = Math.round(W / 6) + 2
      const x0 = -40
      const x1 = W + 40

      for (let k = 0; k < VEILS; k += 1) {
        for (let j = 0; j < STRANDS; j += 1) {
          const s = (j / (STRANDS - 1)) * 2 - 1
          const veilShift = (k - 1) * spread * 0.55
          let depthSum = 0
          ctx.beginPath()
          for (let i = 0; i < N; i += 1) {
            const x = x0 + ((x1 - x0) * i) / (N - 1)
            const u = (x / W) * 6.2831 * 1.05
            const twist = u * 0.62 + t * 0.06 + k * 2.05 + Math.sin(u * 0.45 + k) * 0.5
            const c = Math.cos(twist)
            const d = Math.sin(twist)
            const wLocal = spread * (0.85 + 0.25 * Math.sin(u * 0.8 + k * 1.3 + t * 0.05))
            const y =
              cy +
              veilShift +
              center(u, t, k) * amp +
              s * wLocal * c * (1 + 0.18 * d * s) +
              mouse.x * 4 * (k - 1)
            depthSum += d * s
            if (i === 0) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          const depth = (depthSum / N + 1) / 2
          const ci = Math.min(COLORS.length - 1, Math.floor((1 - depth) * COLORS.length))
          ctx.strokeStyle = COLORS[ci]
          ctx.globalAlpha = 0.12 + 0.2 * depth + (k === 1 ? 0.03 : 0)
          ctx.lineWidth = 0.75 * (0.85 + 0.3 * depth)
          ctx.lineJoin = 'round'
          ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
    }

    const frame = (now) => {
      if (!running) return
      elapsed = (now - start) / 1000
      mouse.x += (mouse.tx - mouse.x) * 0.035
      mouse.y += (mouse.ty - mouse.y) * 0.035
      draw(elapsed)
      raf = requestAnimationFrame(frame)
    }

    const play = () => {
      if (running || reduced || !visible || document.hidden) return
      running = true
      start = performance.now() - elapsed * 1000
      raf = requestAnimationFrame(frame)
    }

    const pause = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const onPointerMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const onVisibility = () => (document.hidden ? pause() : play())

    let observer
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        if (visible) play()
        else pause()
      })
      observer.observe(canvas)
    }

    const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null
    if (ro) ro.observe(canvas)
    else window.addEventListener('resize', resize)

    if (!coarse && !reduced) window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    resize()
    play()

    return () => {
      pause()
      observer?.disconnect()
      ro?.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className={`wave-stage${className ? ` ${className}` : ''}`} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}

export default WaveStage
