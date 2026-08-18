import { useEffect, useRef } from 'react'

/*
  Signature element: a living neural network field.
  Nodes drift and connect like a small neural net, and the
  connections brighten near the mouse — a nod to Angha's
  AI & ML specialization rendered as ambient hero atmosphere.
*/
export default function NeuralField({ density = 60 }) {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width, height, nodes, raf
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      width = canvas.width = canvas.offsetWidth * devicePixelRatio
      height = canvas.height = canvas.offsetHeight * devicePixelRatio
    }

    const init = () => {
      resize()
      const count = Math.min(density, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 18000))
      nodes = Array.from({ length: count }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
        vy: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
        r: Math.random() * 1.6 + 0.6,
      }))
    }

    const colors = ['96,165,250', '167,139,250', '94,234,212']

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const mx = mouse.current.x * devicePixelRatio
      const my = mouse.current.y * devicePixelRatio

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        if (!reduceMotion) {
          a.x += a.vx
          a.y += a.vy
          if (a.x < 0 || a.x > width) a.vx *= -1
          if (a.y < 0 || a.y > height) a.vy *= -1
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxDist = 140 * devicePixelRatio
          if (dist < maxDist) {
            const distToMouse = Math.hypot((a.x + b.x) / 2 - mx, (a.y + b.y) / 2 - my)
            const proximity = Math.max(0, 1 - distToMouse / (260 * devicePixelRatio))
            const alpha = (1 - dist / maxDist) * (0.08 + proximity * 0.4)
            ctx.strokeStyle = `rgba(${colors[(i + j) % colors.length]},${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      for (const n of nodes) {
        const distToMouse = Math.hypot(n.x - mx, n.y - my)
        const proximity = Math.max(0, 1 - distToMouse / (220 * devicePixelRatio))
        ctx.fillStyle = `rgba(148,197,255,${0.35 + proximity * 0.5})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + proximity * 1.5, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }

    const onMouse = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.current.x = e.clientX - rect.left
      mouse.current.y = e.clientY - rect.top
    }
    const onLeave = () => { mouse.current.x = -9999; mouse.current.y = -9999 }

    init()
    draw()
    window.addEventListener('resize', init)
    canvas.addEventListener('mousemove', onMouse)
    canvas.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', init)
      canvas.removeEventListener('mousemove', onMouse)
      canvas.removeEventListener('mouseleave', onLeave)
    }
  }, [density])

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
}
