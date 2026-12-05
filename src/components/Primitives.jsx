export function Arrow({ size = 12 }) {
  return (
    <svg
      className="btn__arrow"
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path d="M1 11L11 1M11 1H3.4M11 1V8.6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function Brush({ children }) {
  return (
    <span className="brush">
      <svg
        className="brush__stroke"
        viewBox="0 0 200 44"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M4 12C28 3 74 1 120 4c24 1.5 52 4 74 6 4 .4 4 3 1 4-18 4-48 6-76 8-30 2-62 3-88 2-16-.6-24-2-27-5-2-2-3-4 0-7Z"
          fill="currentColor"
        />
        <path
          d="M10 26c30-4 62-5 96-4 26 .8 50 2 70 5 3 .5 3 2.6-.4 3.2-24 3.6-56 5-88 5-28 0-54-1-74-3-6-.6-8-2-3.6-6.2Z"
          fill="currentColor"
          opacity=".55"
        />
      </svg>
      <span className="brush__text">{children}</span>
    </span>
  )
}

export function Media({
  ratio = '4 / 3',
  fig = '',
  label = '图片占位',
  dark = false,
  note,
  src,
  alt = '',
}) {
  if (src) {
    return (
      <div className={`media media--img ${dark ? 'media--dark' : ''}`} style={{ aspectRatio: ratio }}>
        <img src={src} alt={alt} loading="lazy" decoding="async" />
        {fig && (
          <div className="media__foot">
            <span>{fig}</span>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={`media ${dark ? 'media--dark' : ''}`} style={{ aspectRatio: ratio }}>
      <span className="media__mark media__mark--tl" />
      <span className="media__mark media__mark--tr" />
      <span className="media__mark media__mark--bl" />
      <span className="media__mark media__mark--br" />
      <div className="media__center">
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M9 0v18M0 9h18" stroke="currentColor" strokeWidth="1" opacity=".55" />
        </svg>
        <span>{label}</span>
      </div>
      <div className="media__foot">
        <span>{fig || 'IMG'}</span>
        {note && <span>{note}</span>}
      </div>
    </div>
  )
}

export function StageBackdrop() {
  return (
    <div className="stage">
      <span className="stage__veil" aria-hidden="true" />

      <div className="stage__frame">
        <span className="stage__corner stage__corner--tl" />
        <span className="stage__corner stage__corner--tr" />
        <span className="stage__corner stage__corner--bl" />
        <span className="stage__corner stage__corner--br" />
      </div>
      <div className="stage__meta stage__meta--br">
        <span className="stage__dot" />
        <span>Portfolio 2026</span>
        <span className="stage__dash" />
        <span>Guangzhou</span>
      </div>
    </div>
  )
}
