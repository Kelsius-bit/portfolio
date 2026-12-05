import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'

const SECTIONS = ['top', 'about', 'work', 'contact']

const DOT_LABELS = {
  top: '封面',
  about: '经历',
  work: '项目',
  contact: '联系',
}

export default function App({ progress, solid, active, onDark, scrolled }) {
  return (
    <>
      <div className="progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <Nav solid={solid} dark={onDark} />

      <aside
        className={`dots ${onDark || !scrolled ? 'is-hidden' : ''}`}
        aria-label="章节进度"
      >
        {SECTIONS.map((id, i) => (
          <a
            key={id}
            href={`#${id}`}
            className={`dots__item ${active === id ? 'is-active' : ''}`}
            aria-label={DOT_LABELS[id]}
          >
            <i>{String(i).padStart(2, '0')}</i>
            <span className="dots__dot" />
            <em>{DOT_LABELS[id]}</em>
          </a>
        ))}
      </aside>

      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
