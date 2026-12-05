import { useEffect, useState } from 'react'
import { profile } from '../data/content'
import { Arrow } from './Primitives'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [pdfReady, setPdfReady] = useState({})

  // PDF 放进 public/ 后自动点亮；未上传时按钮保持禁用态
  useEffect(() => {
    let alive = true
    profile.pdfs.forEach(({ key, href }) => {
      fetch(href, { method: 'HEAD' })
        .then((r) => {
          const type = r.headers.get('content-type') || ''
          if (!alive || !r.ok || !type.includes('pdf')) return
          setPdfReady((v) => ({ ...v, [key]: true }))
        })
        .catch(() => {})
    })
    return () => {
      alive = false
    }
  }, [])

  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      /* 忽略剪贴板不可用 */
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="contact" id="contact">
      <div className="contact__inner container">
        <div className="contact__top">
          <span className="eyebrow">{profile.available}</span>
          <span className="mono">
            {profile.city} · GMT+8 · {profile.status}
          </span>
        </div>

        <div className="contact__main">
          <h2 className="contact__title display" data-reveal>
            一起把下一个
            <br />
            项目落地。
          </h2>

          <div className="contact__aside" data-reveal style={{ '--reveal-delay': '0.1s' }}>
            <p>{profile.contactIntro}</p>
            <span className="mono">/// Let&apos;s talk</span>
          </div>

          <div className="contact__stamp" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs>
                <path
                  id="stampCircle"
                  d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"
                />
              </defs>
              <text className="contact__stamp-text">
                <textPath href="#stampCircle" startOffset="0">
                  梁琼方 · PROJECT MANAGEMENT · 2026 · PORTFOLIO ·
                </textPath>
              </text>
              <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
              <path
                d="M88 112L112 88M112 88H96M112 88V104"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="none"
              />
            </svg>
          </div>
        </div>

        <div className="contact__rows">
          <div className="contact__row">
            <span className="mono">Phone / 电话</span>
            <a className="contact__value" href={`tel:${profile.phone}`}>
              {profile.phone}
            </a>
          </div>
          <div className="contact__row">
            <span className="mono">Email / 邮箱</span>
            <button type="button" className="contact__value contact__value--btn" onClick={copyMail}>
              {profile.email}
              <i className="mono">{copied ? '已复制' : '点击复制'}</i>
            </button>
          </div>
          <div className="contact__row">
            <span className="mono">Base / 城市</span>
            <span className="contact__value">{profile.city} · 现居</span>
          </div>
        </div>

        <div className="contact__actions">
          <button type="button" className="btn btn--red" onClick={copyMail}>
            复制邮箱
            <Arrow />
          </button>
          {profile.pdfs.map(({ key, label, href, file }) => {
            const ready = !!pdfReady[key]
            return (
              <a
                key={key}
                className={`btn btn--onDark${ready ? '' : ' is-pending'}`}
                href={href}
                download={file || true}
                aria-disabled={ready ? undefined : 'true'}
                onClick={(e) => {
                  if (!ready) e.preventDefault()
                }}
                title={ready ? `下载${label} PDF` : `${label}文件待上传`}
              >
                {`下载${label} PDF`}
              </a>
            )
          })}
        </div>

        <div className="contact__bottom">
          <div className="marquee" aria-hidden="true">
            <div className="marquee__track">
              {[0, 1].map((k) => (
                <span className="marquee__group" key={k}>
                  {profile.marquee}
                </span>
              ))}
            </div>
          </div>
          <div className="contact__legal">
            <span className="mono">© 2026 {profile.name} · Portfolio</span>
            <span className="mono">一切图片仅供作品集展示使用</span>
          </div>
        </div>
      </div>

      <div className={`toast ${copied ? 'is-on' : ''}`} role="status">
        邮箱已复制 · {profile.email}
      </div>
    </section>
  )
}
