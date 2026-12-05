import { Arrow } from './Primitives'
import { profile } from '../data/content'

const links = [
  { id: 'about', no: '01', label: '经历' },
  { id: 'work', no: '02', label: '项目' },
]

export default function Nav({ solid, dark }) {
  return (
    <header className={`nav ${solid ? 'is-solid' : ''} ${dark ? 'is-dark' : ''}`}>
      <div className="nav__inner">
        <a className="nav__brand" href="#top" aria-label="回到顶部">
          <span className="nav__brand-cn">{profile.name}</span>
          <span className="nav__brand-en">{profile.nameEn}</span>
        </a>

        <span className="nav__sep" aria-hidden="true" />

        <p className="nav__role">{profile.role}</p>

        <nav className="nav__links" aria-label="章节导航">
          {links.map((l) => (
            <a key={l.id} className="nav__link" href={`#${l.id}`}>
              <i>{l.no}</i>
              <span>{l.label}</span>
            </a>
          ))}
          <a className="btn btn--red nav__cta" href="#contact">
            联系我
            <Arrow />
          </a>
        </nav>
      </div>
    </header>
  )
}
