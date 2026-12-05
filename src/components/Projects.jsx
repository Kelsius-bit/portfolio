import { useMemo, useState } from 'react'
import { projects, categories } from '../data/projects'
import { useReveal } from '../hooks/useScroll'
import { asset } from '../lib/base'
import Carousel from './Carousel'
import { DuoWindows, Longform, SingleFrame, TileWall, VideoWall } from './Media'

const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]))

// 被切段的长图（_s1 / _s2）在页面上算一张
const countShown = (imgs) => {
  let n = 0
  let prev = null
  imgs.forEach((it) => {
    const m = /^(.*)_s\d+\./.exec(it.f)
    if (m && prev === m[1]) return
    prev = m ? m[1] : null
    n += 1
  })
  return n
}

const totalImages = projects.reduce(
  (n, p) => n + countShown(p.images.filter((x) => x.type !== 'video')),
  0
)
const totalVideos = projects.reduce((n, p) => n + (p.videos ? p.videos.length : 0), 0)

const WIDE = new Set(['tile', 'longform', 'duo', 'video', 'videos', 'single'])

/* 文案里的量级数字（60+ / 140+ / 3.5+）按作品集 PDF 的排版做斜体 */
const NUM_RE = /(\d+(?:[.,]\d+)?\s*\+)/g
const IS_NUM = /^\d+(?:[.,]\d+)?\s*\+$/
const withNum = (text) =>
  String(text)
    .split(NUM_RE)
    .map((seg, i) => (IS_NUM.test(seg) ? <em key={i} className="proj__num">{seg}</em> : seg))

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const list = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.group === filter)),
    [filter]
  )

  // 筛选后新增的卡片需要重新挂入场观察
  useReveal([filter])

  const renderMedia = (p) => {
    const base = p.dir ? asset(`img/${p.dir}/`) : ''
    const common = { base, no: p.no, title: p.title, badge: p.badge || (p.featured ? '重点案例' : null) }

    if (p.layout === 'video' || p.layout === 'videos')
      return <VideoWall videos={p.videos} layout={p.layout} {...common} />
    if (p.layout === 'tile') return <TileWall images={p.images} {...common} />
    if (p.layout === 'longform') return <Longform images={p.images} {...common} />
    if (p.layout === 'duo') return <DuoWindows images={p.images} {...common} />
    if (p.layout === 'single') return <SingleFrame images={p.images} {...common} />
    return <Carousel images={p.images} wide={p.featured} {...common} />
  }

  return (
    <section className="section section--line projects" id="work">
      <div className="container">
        <header className="sec-head sec-head--work" data-reveal>
          <div className="sec-head__meta">
            <span className="sec-head__no">02</span>
            <span className="mono">Selected Work / 精选项目</span>
          </div>
          <div className="sec-head__body">
            <div className="filters filters--lead">
              <span className="mono filters__label">Filter</span>
              {categories.map((c) => {
                const count =
                  c.id === 'all' ? projects.length : projects.filter((p) => p.group === c.id).length
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`chip ${filter === c.id ? 'is-active' : ''}`}
                    onClick={() => setFilter(c.id)}
                  >
                    <span className="chip__dot" />
                    {c.label}
                    <i>{String(count).padStart(2, '0')}</i>
                  </button>
                )
              })}
            </div>
            <p className="filters__meta mono">
              {list.length} 个作品块组 · {totalImages} 张图 / {totalVideos} 条视频
            </p>
          </div>
        </header>

        <div className="proj-grid">
          {list.map((p, i) => {
            const media = renderMedia(p)

            const bar = (
              <div className="proj__bar">
                <span className="proj__no mono">
                  Case {p.no} <em>/ {catLabel[p.group]}</em>
                </span>
                <span className="proj__cat mono">
                  {p.videos
                    ? `${p.videos.length} 条视频`
                    : `${countShown(p.images)} 张`}
                </span>
              </div>
            )

            const body = (
              <div className="proj__body">
                <div className="proj__head">
                  <h3 className="proj__title">{p.title}</h3>
                  <p className="proj__meta">
                    {Object.entries(p.meta).map(([k, v], idx) => (
                      <span key={k} className="proj__meta-item">
                        {idx > 0 && <em className="proj__sep">·</em>}
                        <i>{k}</i>
                        {v}
                      </span>
                    ))}
                  </p>
                </div>

                <p className="proj__desc">{withNum(p.desc)}</p>
              </div>
            )

            const wide = p.pair ? false : WIDE.has(p.layout)
            /* 一对半宽卡的第一张另起一行，保证两张左右相邻 */
            const pairLead = p.pair && !(list[i - 1] && list[i - 1].pair)

            return (
              <article
                className={`proj${p.featured && !p.pair ? ' is-featured' : ''}${wide ? ' is-wide' : ''}${p.pair ? ' is-pair' : ''}${pairLead ? ' is-pair-lead' : ''}${p.side ? ' is-side' : ''}${p.stack ? ' is-stack' : ''}`}
                key={p.id}
                data-reveal
                style={{ '--reveal-delay': `${Math.min(i, 3) * 0.05}s` }}
              >
                {p.side ? (
                  <div className="proj__split">
                    <div className="proj__visual">{media}</div>
                    <div className="proj__copy">
                      {bar}
                      {body}
                    </div>
                  </div>
                ) : (
                  <>
                    {media}
                    {bar}
                    {body}
                  </>
                )}
              </article>
            )
          })}
        </div>

        <p className="projects__foot mono" data-reveal>
          * 横向作品：自动轮播，悬停暂停，可用滚轮左右浏览 · 长图：点「展开长图」，在框内向下滚动看全文 · 平铺作品：点击看大图 · 视频：点击播放
        </p>
      </div>
    </section>
  )
}
