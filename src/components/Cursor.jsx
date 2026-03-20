import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot   = useRef(null)
  const ring  = useRef(null)

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0
    const move = (e) => { mx = e.clientX; my = e.clientY }

    const animate = () => {
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12
      if (dot.current)  { dot.current.style.transform  = `translate(${mx}px,${my}px)` }
      if (ring.current) { ring.current.style.transform = `translate(${rx}px,${ry}px)` }
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', move)
    animate()

    const links = document.querySelectorAll('a,button,[data-cursor]')
    links.forEach(el => {
      el.addEventListener('mouseenter', () => ring.current?.classList.add('expand'))
      el.addEventListener('mouseleave', () => ring.current?.classList.remove('expand'))
    })

    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <style>{`
        @media (pointer: coarse) { .cur-dot, .cur-ring { display: none; } }
        .cur-dot {
          position: fixed; top: -4px; left: -4px;
          width: 8px; height: 8px; border-radius: 50%;
          background: #7effd4; pointer-events: none; z-index: 9999;
          transition: opacity 0.2s;
        }
        .cur-ring {
          position: fixed; top: -20px; left: -20px;
          width: 40px; height: 40px; border-radius: 50%;
          border: 1.5px solid rgba(126,255,212,0.5);
          pointer-events: none; z-index: 9998;
          transition: width 0.2s, height 0.2s, top 0.2s, left 0.2s, border-color 0.2s;
        }
        .cur-ring.expand {
          width: 60px; height: 60px; top: -30px; left: -30px;
          border-color: rgba(126,255,212,0.8);
        }
      `}</style>
      <div className="cur-dot" ref={dot} />
      <div className="cur-ring" ref={ring} />
    </>
  )
}
