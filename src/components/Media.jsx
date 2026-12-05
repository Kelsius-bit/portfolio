import { useEffect, useMemo, useRef, useState } from 'react'
import { groupOf, Lightbox, LongPanel, ratioOfGroup, LONG, urlOf } from './Carousel'

/* 统一的图注头部/尾部 */
function Caption({ no, badge, hint, count, extra }) {
  return (
    <>
      <div className="mstrip__head">
        <span className="mstrip__no mono">FIG. {no}</span>
        {badge && (
          <span className="strip__badge">
            <i />
            {badge}
          </span>
        )}
        {extra && <span className="mstrip__extra mono">{extra}</span>}
      </div>
      <div className="mstrip__foot">
        <span className="mono mstrip__count">{count}</span>
        <span className="mstrip__rail" />
        <span className="mono mstrip__hint">{hint}</span>
      </div>
    </>
  )
}

/* ---------------- 平铺：整组素材整齐铺开 ---------------- */
export function TileWall({ images = [], base = '', no, title, badge }) {
  const [open, setOpen] = useState(null)
  const groups = useMemo(() => groupOf(images), [images])
  const hasTall = groups.some((g) => ratioOfGroup(g) < LONG)

  return (
    <figure className="mstrip mstrip--tile">
      <div className={`tiles${groups.length <= 4 ? ' tiles--few' : ''}`}>
        {groups.map((g, idx) => {
          const tall = ratioOfGroup(g) < LONG
          const first = g.parts[0]
          return (
            <button
              type="button"
              key={g.key}
              className={`tile${tall ? ' tile--tall' : ''}`}
              style={{ '--r': String(first.w / first.h) }}
              onClick={() => setOpen(idx)}
              aria-label={`查看第 ${idx + 1} 张`}
            >
              <img
                src={urlOf(g.parts[0], base)}
                alt={`${title} 作品 ${idx + 1}`}
                loading={idx < 8 ? 'eager' : 'lazy'}
                decoding="async"
                draggable="false"
              />
              {tall && <span className="tile__long mono">长图</span>}
            </button>
          )
        })}
      </div>
      <Caption
        no={no}
        badge={badge}
        count={`${String(groups.length).padStart(2, '0')} 张`}
        hint={hasTall ? '点击任意画面可看大图 · 长图可滚动全文' : '点击任意画面可看大图'}
      />
      {open !== null && (
        <Lightbox groups={groups} base={base} start={open} title={title} onClose={() => setOpen(null)} />
      )}
    </figure>
  )
}

/* ---------------- 单图：完整呈现，不做轮播 ---------------- */
export function SingleFrame({ images = [], base = '', no, title, badge }) {
  const [open, setOpen] = useState(false)
  const g = useMemo(() => groupOf(images)[0], [images])
  if (!g) return null
  const r = ratioOfGroup(g)
  const ar = Math.min(Math.max(r, 0.6), 3.4)

  return (
    <figure className="mstrip mstrip--single">
      <button
        type="button"
        className="single"
        style={{ '--ar': ar }}
        onClick={() => setOpen(true)}
        aria-label="查看大图"
      >
        <img src={urlOf(g.parts[0], base)} alt={title} loading="eager" decoding="async" draggable="false" />
      </button>
      <Caption no={no} badge={badge} count="01 张" hint="完整查看 · 点击可看大图" />
      {open && (
        <Lightbox groups={[g]} base={base} start={0} title={title} onClose={() => setOpen(false)} />
      )}
    </figure>
  )
}

/* ---------------- 长图：错落铺排 + 展开按钮 ---------------- */
export function Longform({ images = [], base = '', no, title, badge }) {
  const [open, setOpen] = useState(null)
  const [expanded, setExpanded] = useState({})
  const groups = useMemo(() => groupOf(images), [images])

  const toggle = (key) => setExpanded((v) => ({ ...v, [key]: !v[key] }))

  return (
    <figure className="mstrip mstrip--long">
      <div className="longwall">
        {groups.map((g, idx) => (
          <article className={`longitem${expanded[g.key] ? ' is-open' : ''}`} key={g.key}>
            <button
              type="button"
              className="longitem__frame"
              onClick={() => setOpen(idx)}
              aria-label={`查看第 ${idx + 1} 张长图`}
            >
              {g.parts.map((p, k) => (
                <img
                  key={p.f}
                  src={urlOf(p, base)}
                  alt={`${title} 长图 ${idx + 1}-${k + 1}`}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable="false"
                />
              ))}
            </button>
            <div className="longitem__bar">
              <span className="mono">{String(idx + 1).padStart(2, '0')}</span>
              <button type="button" className="longitem__toggle" onClick={() => toggle(g.key)}>
                {expanded[g.key] ? '收起长图' : '展开长图'}
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                  <path
                    d={expanded[g.key] ? 'M1 7l4-4 4 4' : 'M1 3l4 4 4-4'}
                    stroke="currentColor"
                    strokeWidth="1.3"
                    fill="none"
                  />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>
      <Caption
        no={no}
        badge={badge}
        count={`${String(groups.length).padStart(2, '0')} 张长图`}
        hint="长图不自动播放 · 点击「展开长图」看全文 · 也可点图看大图"
      />
      {open !== null && (
        <Lightbox groups={groups} base={base} start={open} title={title} onClose={() => setOpen(null)} />
      )}
    </figure>
  )
}

/* ---------------- 双窗口：各自循环轮播，末图接首图 ---------------- */
function MarqueeWin({ items, base, title, onPick, onExpand, longs = [], offset = 0, paused = false }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || items.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    /* 指针停在窗口上时保持暂停；effect 重建不会补发 pointerenter，直接读 :hover */
    let hold = paused || el.matches(':hover')
    let visible = false
    let last = 0

    const tick = (t) => {
      if (!last) last = t
      const dt = Math.min(48, t - last)
      last = t
      if (visible && !hold) {
        const half = el.scrollWidth / 2
        if (half > el.clientWidth) {
          el.scrollLeft += dt * 0.032
          if (el.scrollLeft >= half) el.scrollLeft -= half
        }
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { rootMargin: '120px' })
    io.observe(el)

    /* 滚轮：向上 → 画面向左；向下 → 画面向右（与作品条一致，双向循环） */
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

    const enter = () => { hold = true }
    const leave = () => { hold = paused }
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('focusin', enter)
    el.addEventListener('focusout', leave)
    el.addEventListener('wheel', onWheel, { passive: false })
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('focusin', enter)
      el.removeEventListener('focusout', leave)
      el.removeEventListener('wheel', onWheel)
    }
  }, [items.length, paused])

  return (
    <div className={`duo__win${items.length < 2 ? ' is-still' : ''}`}>
      <div className="duo__track" ref={ref}>
        {[0, 1].map((c) =>
          items.map((it, i) => {
            const isLong = Boolean(longs[i])
            return (
              <div
                className={`duo__item${isLong ? ' is-long' : ''}`}
                key={`${c}-${i}`}
                /* 第二份是循环副本：对读屏隐藏但仍可点击，否则跨接缝处按钮会失灵 */
                aria-hidden={c === 1 || undefined}
              >
                <button
                  type="button"
                  className="duo__hit"
                  onClick={() => onPick(offset + i)}
                  tabIndex={c === 1 ? -1 : 0}
                  aria-label={`查看第 ${offset + i + 1} 张`}
                >
                  <img
                    src={urlOf(it, base)}
                    alt={`${title} ${offset + i + 1}`}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    draggable="false"
                  />
                </button>
                {isLong && (
                  <button
                    type="button"
                    className="strip__more duo__more"
                    onClick={() => onExpand(offset + i)}
                    tabIndex={c === 1 ? -1 : 0}
                    aria-label={`展开第 ${offset + i + 1} 张长图`}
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
  )
}

export function DuoWindows({ images = [], base = '', no, title, badge }) {
  const [open, setOpen] = useState(null)
  const [zoom, setZoom] = useState(null)
  const panelRef = useRef(null)
  const frameRef = useRef(null)

  const groups = useMemo(() => groupOf(images), [images])
  const all = useMemo(() => groups.map((g) => g.parts[0]), [groups])
  const longFlags = useMemo(() => groups.map((g) => ratioOfGroup(g) < LONG), [groups])
  const longs = useMemo(() => longFlags.map((f, i) => (f ? i : -1)).filter((i) => i >= 0), [longFlags])
  const hasLong = longs.length > 0

  const half = Math.ceil(all.length / 2)
  const left = all.slice(0, half)
  const right = all.slice(half)
  const leftLongs = longFlags.slice(0, half)
  const rightLongs = longFlags.slice(half)

  /* 展开长图：面板出现在双窗口下方，框内可滚动看全文 */
  const expandAt = (idx) => {
    setZoom(idx)
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    })
  }

  const step = (d) => {
    const pos = longs.indexOf(zoom)
    const next = (pos + d + longs.length) % longs.length
    setZoom(longs[next])
  }

  /* 切换长图时回到面板顶部 */
  useEffect(() => {
    if (zoom !== null) frameRef.current?.scrollTo({ top: 0 })
  }, [zoom])

  return (
    <figure className="mstrip mstrip--duo">
      <div className="duo">
        <MarqueeWin
          items={left}
          base={base}
          title={title}
          onPick={setOpen}
          onExpand={expandAt}
          longs={leftLongs}
          offset={0}
          paused={zoom !== null}
        />
        <MarqueeWin
          items={right}
          base={base}
          title={title}
          onPick={setOpen}
          onExpand={expandAt}
          longs={rightLongs}
          offset={half}
          paused={zoom !== null}
        />
      </div>
      <Caption
        no={no}
        badge={badge}
        extra={hasLong ? `含长图 ${longs.length} 张` : null}
        count={`${String(all.length).padStart(2, '0')} 张`}
        hint={
          hasLong
            ? '双窗口循环轮播 · 悬停暂停 · 滚轮左右浏览 · 长图可展开全文'
            : '双窗口循环轮播 · 悬停暂停 · 滚轮左右浏览 · 点击看大图'
        }
      />
      {zoom !== null && (
        <LongPanel
          group={groups[zoom]}
          label={`长图 ${String(longs.indexOf(zoom) + 1).padStart(2, '0')} / ${String(longs.length).padStart(2, '0')}`}
          base={base}
          title={title}
          panelRef={panelRef}
          frameRef={frameRef}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
          onClose={() => setZoom(null)}
          showStep={longs.length > 1}
        />
      )}
      {open !== null && (
        <Lightbox groups={groups} base={base} start={open} title={title} onClose={() => setOpen(null)} />
      )}
    </figure>
  )
}

/* ---------------- 视频：平铺播放 ---------------- */
export function VideoWall({ videos = [], no, title, badge, layout = 'videos' }) {
  const single = layout === 'video'
  return (
    <figure className={`mstrip mstrip--video${single ? ' is-single' : ''}`}>
      <div className={`vwall${single ? ' vwall--single' : ''}`}>
        {videos.map((v, i) => (
          <article className="vwall__item" key={v.src} style={{ '--ar': v.ar || '16 / 9' }}>
            <video
              src={v.src}
              poster={v.poster}
              controls
              preload="metadata"
              playsInline
              className="vwall__video"
              aria-label={`${title} 视频 ${i + 1}${v.label ? ` · ${v.label}` : ''}`}
            />
            {v.label && <span className="vwall__label mono">{v.label}</span>}
          </article>
        ))}
      </div>
      <Caption
        no={no}
        badge={badge}
        count={`${String(videos.length).padStart(2, '0')} 条视频`}
        hint="点击播放 · 支持全屏"
      />
    </figure>
  )
}
