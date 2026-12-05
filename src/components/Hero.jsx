import { useEffect, useRef } from 'react'
import { profile } from '../data/content'
import { Arrow, StageBackdrop } from './Primitives'

const chars = Array.from(profile.headline)

export default function Hero() {
  const ref = useRef(null)

  /* 分层视差：滚动时标题与舞台反向位移，鼠标再叠一层很轻的偏移 */
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    const fine = window.matchMedia('(pointer: fine)')

    const paint = () => {
      el.style.setProperty('--mx', cx.toFixed(3))
      el.style.setProperty('--my', cy.toFixed(3))
    }
    const ease = () => {
      cx += (tx - cx) * 0.08
      cy += (ty - cy) * 0.08
      paint()
      if (Math.abs(tx - cx) > 0.0015 || Math.abs(ty - cy) > 0.0015) {
        raf = requestAnimationFrame(ease)
      } else {
        cx = tx
        cy = ty
        paint()
        raf = 0
      }
    }
    const onMove = (e) => {
      if (!fine.matches) return
      tx = (e.clientX / window.innerWidth - 0.5) * 2
      ty = (e.clientY / window.innerHeight - 0.5) * 2
      if (!raf) raf = requestAnimationFrame(ease)
    }
    const onLeave = () => {
      tx = 0
      ty = 0
      if (!raf) raf = requestAnimationFrame(ease)
    }

    let sraf = 0
    const onScroll = () => {
      if (sraf) return
      sraf = requestAnimationFrame(() => {
        sraf = 0
        const h = el.offsetHeight || 1
        const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.85)))
        el.style.setProperty('--hp', p.toFixed(4))
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
      if (sraf) cancelAnimationFrame(sraf)
    }
  }, [])

  return (
    <section className="hero" id="top" ref={ref}>
      <StageBackdrop />

      <div className="hero__inner container">
        <div className="hero__top">
          <span className="eyebrow hero__eyebrow">Portfolio 2026 · Guangzhou</span>
          <span className="hero__top-right">
            <span className="hero__status-dot" />
            {profile.available}
          </span>
        </div>

        <div className="hero__main">
          <h1 className="hero__title display" aria-label={profile.headline}>
            {chars.map((c, i) => (
              <span className="hero__char" key={`${c}-${i}`} style={{ '--i': i }} aria-hidden="true">
                <span>{c === ' ' ? '\u00a0' : c}</span>
              </span>
            ))}
          </h1>

          <div className="hero__sub">
            <span className="hero__name">
              {profile.name}
              <em>{profile.nameEn}</em>
            </span>
            <span className="hero__role">{profile.role}</span>
          </div>
        </div>

        <div className="hero__bottom">
          <p className="hero__intro">{profile.intro}</p>

          <div className="hero__actions">
            <a className="btn btn--red" href="#contact">
              联系我
              <Arrow />
            </a>
            <a className="btn btn--onDark" href="#work">
              看项目
            </a>
            <a className="hero__scroll" href="#about">
              <span className="hero__scroll-line" aria-hidden="true" />
              向下浏览
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
