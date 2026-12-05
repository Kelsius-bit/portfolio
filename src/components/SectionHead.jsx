export default function SectionHead({ no, en, title, note, children }) {
  return (
    <header className="sec-head" data-reveal>
      <div className="sec-head__meta">
        <span className="sec-head__no">{no}</span>
        <span className="mono">{en}</span>
      </div>
      <div className="sec-head__body">
        <h2 className="sec-head__title display">{title}</h2>
        {note && <p className="sec-head__note">{note}</p>}
        {children}
      </div>
    </header>
  )
}
