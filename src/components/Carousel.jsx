import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

/* 图片比例归一化：极窄长图单独走「长图」逻辑 */
const R_MIN = 0.62
const R_MAX = 3.2
export const LONG = 0.42
/* 比这个更宽的图按「横幅」处理：相邻横幅叠成一屏，上下排，不用底色填空 */
const BANNER = 2.2

const ratioOf = (it) => (it.w && it.h ? it.w / it.h : 1.5)

/* 多段拼接后按「宽度不变、高度相加」重新算比例 */
export const ratioOfGroup = (g) => {
  if (g.parts.length === 1) return ratioOf(g.parts[0])
  if (!g.parts[0].w) return 1.5
  const w = g.parts[0].w
  const h = g.parts.reduce((a, p) => a + (p.h || 0), 0)
  return h > 0 ? w / h : 1.5
}
const clamp = (v, a, b) => Math.min(Math.max(v, a), b)

export const urlOf = (it, base = '') => it.src || `${base}${it.f}`

/* 同一张长图被切开的 _s1 / _s2 段合并成一列，视觉上仍是完整一张 */
export function groupOf(items) {
  const out = []
  items.forEach((it) => {
    const m = /^(.*)_s\d+\.\w+$/.exec(it.f)
    if (m) {
      const prev = out[out.length - 1]
      if (prev && prev.key === m[1]) {
        prev.parts.push(it)
        return
      }
      out.push({ key: m[1], parts: [it], type: it.type })
    } else {
      out.push({ key: it.f, parts: [it], type: it.type, f: it.f, poster: it.poster, src: it.src })
    }
  })
  return out
}

/* ---------------- 大图查看 ---------------- */
export function Lightbox({ groups, base, start, onClose, title }) {
  const [i, setI] = useState(start)
  const total = groups.length
  const go = useCallback((d) => setI((v) => (v + d + total) % total), [total])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [go, onClose])

  const g = groups[i]
  const parts = g?.parts || []
  const isVideo = g?.type === 'video'
  const tall = ratioOfGroup({ parts }) < LONG

  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label={`${title} · 作品大图`}>
      <div className="lb__bar">
        <span className="mono lb__title">{title}</span>
        <span className="mono lb__count">
          {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        {tall && <span className="mono lb__note">长图 · 向下滚动看全文</span>}
        <button type="button" className="lb__close" onClick={onClose} aria-label="关闭">
          <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </button>
      </div>

      <div className={`lb__stage${tall ? ' lb__stage--tall' : ''}`}>
        {isVideo ? (
          <video
            key={g.f}
            src={g.src || `${base}${g.f}`}
            poster={g.poster || `${base}视频封面.jpg`}
            controls
            autoPlay
            playsInline
            className="lb__video"
          />
        ) : (
          <div className={`lb__stack${tall ? ' lb__stack--tall' : ''}`}>
            {parts.map((p) => (
              <img key={p.f} src={urlOf(p, base)} alt={`${title} ${i + 1}`} className="lb__img" />
            ))}
          </div>
        )}
      </div>

      {total > 1 && (
        <>
          <button type="button" className="lb__arrow lb__arrow--prev" onClick={() => go(-1)} aria-label="上一张">
            <svg width="17" height="17" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M10 2L4 8l6 6" stroke="currentColor" strokeWidth="1.3" fill="none" />
            </svg>
          </button>
          <button type="button" className="lb__arrow lb__arrow--next" onClick={() => go(1)} aria-label="下一张">
            <svg width="17" height="17" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 2l6 6-6 6" stroke="currentColor" strokeWidth="1.3" fill="none" />
            </svg>
          </button>
        </>
      )}
    </div>,
    document.body
  )
}

/* ---------------- 长图展开面板（作品条 / 双窗口共用） ---------------- */
export function LongPanel({ group, label, base, title, onPrev, onNext, onClose, panelRef, frameRef, showStep = true }) {
  if (!group) return null
  return (
    <div className="strip__zoom" ref={panelRef}>
      <div className="strip__zoombar">
        <span className="mono strip__zoomno">{label}</span>
        {showStep && (
          <div className="strip__zoomstep">
            <button type="button" onClick={onPrev} aria-label="上一张长图">
              <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 2L4 8l6 6" stroke="currentColor" strokeWidth="1.4" fill="none" />
              </svg>
            </button>
            <button type="button" onClick={onNext} aria-label="下一张长图">
              <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 2l6 6-6 6" stroke="currentColor" strokeWidth="1.4" fill="none" />
              </svg>
            </button>
          </div>
        )}
        <span className="mono strip__zoomhint">在框内向下滚动查看全文</span>
        <button type="button" className="strip__zoomclose" onClick={onClose}>
          收起长图
          <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M1 7l4-4 4 4" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg>
        </button>
      </div>
      <div className="strip__zoomframe" ref={frameRef}>
        {group.parts.map((p, k) => (
          <img
            key={p.f}
            src={urlOf(p, base)}
            alt={`${title} 长图 ${k + 1}`}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </div>
  )
}

/* ---------------- 作品条：横向自动轮播 + 滚轮拖动 ---------------- */
export default function Carousel({ images = [], base = '', no, title, badge, wide = false }) {  const [open, setOpen] = useState(null)
  const [zoom, setZoom] = useState(null)
  const trackRef = useRef(null)
  const zoomRef = useRef(null)
  const zoomFrameRef = useRef(null)

  const groups = useMemo(() => groupOf(images), [images])
  const n = groups.length
  const ratios = useMemo(() => groups.map(ratioOfGroup), [groups])
  const longFlags = useMemo(() => ratios.map((r) => r < LONG), [ratios])
  const hasLong = longFlags.some(Boolean)

  const ar =
    n === 1
      ? clamp(ratios[0], 0.8, 3.2)
      : clamp(
          ratios.reduce((a, r) => a + clamp(r, R_MIN, R_MAX), 0),
          1.3,
          wide ? 2.35 : 2.0
        )

  /* ---------------- 幻灯片：横幅两两上下堆叠 ---------------- */
  /*
   * 普通图一图一张；连续的超宽横幅合成一屏，同屏上下排 2～N 张。
   * 堆叠后的整屏比例取 1/Σ(h/w)，正好等于窗口高度被填满，既不留底色也不裁图。
   */
  const slides = useMemo(() => {
    const out = []
    let i = 0
    while (i < n) {
      if (ratios[i] < BANNER) {
        out.push({
          key: groups[i].key,
          parts: groups[i].parts,
          ratio: ratios[i],
          first: i,
          long: longFlags[i],
        })
        i += 1
        continue
      }
      /* 一屏大约能叠多少：窗口宽高比的倒数 */
      const budget = (1 / ar) * 1.7
      const run = []
      let sum = 0
      while (i < n && ratios[i] >= BANNER) {
        const s = 1 / ratios[i]
        if (run.length && sum + s > budget) break
        run.push(i)
        sum += s
        i += 1
      }
      out.push({
        key: run.map((k) => groups[k].key).join('+'),
        parts: run.flatMap((k) => groups[k].parts),
        sum,
        stack: run.length > 1,
        ratio: 1 / sum,
        first: run[0],
        long: false,
      })
    }
    return out
  }, [groups, ratios, longFlags, ar, n])

  const m = slides.length

  /* 单张宽度不超过窗口本身，避免一屏只看到半张横幅 */
  const rOf = (r) => Math.min(clamp(r, R_MIN, R_MAX), ar)

  /* 展开长图：面板出现在轮播条下方，收起前可框内滚动看全文 */
  const expandAt = (idx) => {
    setZoom(idx)
    requestAnimationFrame(() => {
      zoomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    })
  }

  /* 切换长图时回到面板顶部 */
  useEffect(() => {
    if (zoom !== null) zoomFrameRef.current?.scrollTo({ top: 0 })
  }, [zoom])

  /* 连续横移：内容不足一屏时保持静止；悬停暂停后可用滚轮左右拖动 */
  useEffect(() => {
    const el = trackRef.current
    if (!el || m < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let visible = false
    /* 展开长图时暂停自动滚动；指针仍停在作品条上时也暂停
       （effect 重建后不会补发 pointerenter，必须直接读 :hover，否则按钮会在指针下继续滑动） */
    let hold = zoom !== null || el.matches(':hover')
    let last = 0

    const tick = (t) => {
      if (!last) last = t
      const dt = Math.min(48, t - last)
      last = t
      if (visible && !hold) {
        const half = el.scrollWidth / 2
        if (half > el.clientWidth) {
          el.scrollLeft += dt * 0.038 // ≈38px/s
          if (el.scrollLeft >= half) el.scrollLeft -= half
        }
      }
      raf = requestAnimationFrame(tick)
    }

    /* 滚轮：向上 → 画面向左；向下 → 画面向右（内容双向循环） */
    const onWheel = (e) => {
      const half = el.scrollWidth / 2
      if (half <= el.clientWidth) return
      const dy = e.deltaY || 0
      if (!dy) return
      e.preventDefault()
      let next = el.scrollLeft + dy * 1.15
      while (next < 0) next += half
      while (next >= half) next -= half
      el.scrollLeft = next
    }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { rootMargin: '120px' })
    io.observe(el)

    const onEnter = () => { hold = true }
    const onLeave = () => { hold = zoom !== null }
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('focusin', onEnter)
    el.addEventListener('focusout', onLeave)
    el.addEventListener('wheel', onWheel, { passive: false })

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('focusin', onEnter)
      el.removeEventListener('focusout', onLeave)
      el.removeEventListener('wheel', onWheel)
    }
  }, [m, zoom])

  if (!n) return null

  const hint =
    m === 1
      ? '点击看大图'
      : hasLong
        ? '自动轮播 · 悬停暂停 · 滚轮左右浏览 · 长图可展开全文'
        : '自动轮播 · 悬停暂停 · 滚轮左右浏览 · 点击看大图'

  const head = (
    <div className="mstrip__head">
      <span className="mstrip__no mono">FIG. {no}</span>
      {badge && (
        <span className="mstrip__badge">
          <i />
          {badge}
        </span>
      )}
      {hasLong && <span className="mstrip__extra mono">含长图</span>}
    </div>
  )

  const foot = (
    <div className="mstrip__foot">
      <span className="mono mstrip__count">
        01 / {String(n).padStart(2, '0')}
      </span>
      <span className="mstrip__rail" />
      <span className="mono mstrip__hint">{hint}</span>
    </div>
  )

  const copies = m > 1 ? 2 : 1

  return (
    <figure className={`mstrip mstrip--strip strip${m === 1 ? ' is-single' : ''}`}>
      {head}
      <div className="strip__window" style={{ '--ar': ar }}>
        <div className="strip__track" ref={trackRef}>
          {Array.from({ length: copies }).map((_, c) =>
            slides.map((s, idx) => {
              const isVideo = s.parts[0].type === 'video'
              const isLong = s.long
              const dup = c === 1
              /* 横幅堆叠：整屏比例由 Σ(h/w) 决定，正好填满窗口高度，不用底色补空 */
              const r = s.stack ? s.ratio : rOf(s.ratio)
              /* 比窗口更宽的横幅：按完整画面展示，不裁切 */
              const isWide = !s.stack && s.ratio > r + 0.01
              /* 第二份是循环副本：只对读屏隐藏，不能设 inert——
                 窗口跨接缝时露出的正是副本，禁用会让「展开长图」时灵时不灵 */
              return (
                <div
                  key={`${c}-${s.key}`}
                  className={`strip__item${isLong ? ' is-long' : ''}${isWide ? ' is-wide' : ''}${isVideo ? ' is-video' : ''}${zoom === idx ? ' is-zoom' : ''}${s.stack ? ' is-banner' : ''}`}
                  style={{ '--r': r.toFixed(3) }}
                  aria-hidden={dup || undefined}
                >
                  <button
                    type="button"
                    className="strip__hit"
                    onClick={() => setOpen(s.first)}
                    tabIndex={dup ? -1 : 0}
                    aria-label={s.stack ? `查看第 ${s.first + 1}–${s.first + s.parts.length} 张` : `查看第 ${s.first + 1} 张`}
                  >
                    {isVideo ? (
                      <>
                        <img
                          src={s.parts[0].poster || `${base}视频封面.jpg`}
                          alt={`${title} 视频封面`}
                          loading="lazy"
                          decoding="async"
                          draggable="false"
                        />
                        <span className="strip__play">
                          <svg width="9" height="10" viewBox="0 0 10 11" aria-hidden="true">
                            <path d="M0 0l10 5.5L0 11z" fill="currentColor" />
                          </svg>
                        </span>
                        <span className="strip__tag mono">Video</span>
                      </>
                    ) : s.stack ? (
                      <span className="strip__stack">
                        {s.parts.map((p, k) => (
                          <img
                            key={p.f}
                            src={urlOf(p, base)}
                            alt={`${title} 作品 ${k + 1}`}
                            loading={n > 6 && idx > 2 ? 'lazy' : 'eager'}
                            decoding="async"
                            draggable="false"
                            style={{ flexGrow: (100 * (p.h || 1)) / (p.w || 1) * r }}
                          />
                        ))}
                      </span>
                    ) : (
                      <img
                        src={urlOf(s.parts[0], base)}
                        alt={`${title} 作品 ${s.first + 1}`}
                        loading={n > 6 && idx > 2 ? 'lazy' : 'eager'}
                        decoding="async"
                        draggable="false"
                      />
                    )}
                  </button>

                  {isLong && (
                    <button
                      type="button"
                      className="strip__more"
                      onClick={() => expandAt(idx)}
                      tabIndex={dup ? -1 : 0}
                      aria-label={`展开第 ${s.first + 1} 张长图`}
                    >
                      展开长图
                      <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
                        <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.4" fill="none" />
                      </svg>
                    </button>
                  )}
                </div>
              )
            })
          )}
        </div>
      </div>
      {foot}

      {zoom !== null && (
        <LongPanel
          group={slides[zoom]}
          label={`长图 ${String(zoom + 1).padStart(2, '0')} / ${String(m).padStart(2, '0')}`}
          base={base}
          title={title}
          panelRef={zoomRef}
          frameRef={zoomFrameRef}
          onPrev={() => setZoom((v) => (v - 1 + m) % m)}
          onNext={() => setZoom((v) => (v + 1) % m)}
          onClose={() => setZoom(null)}
        />
      )}

      {open !== null && (
        <Lightbox groups={groups} base={base} start={open} title={title} onClose={() => setOpen(null)} />
      )}
    </figure>
  )
}
