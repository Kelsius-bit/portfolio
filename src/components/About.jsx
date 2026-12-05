import { profile, experiences } from '../data/content'
import { Brush, Media } from './Primitives'
import { asset } from '../lib/base'
import SectionHead from './SectionHead'

/* 「冒号前的词语加粗」：把条目前半句作为小标题强调 */
function Point({ text }) {
  const i = text.indexOf('：')
  if (i > 0 && i < 26) {
    return (
      <li>
        <strong>{text.slice(0, i)}</strong>
        <span>{text.slice(i + 1)}</span>
      </li>
    )
  }
  return <li>{text}</li>
}

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionHead
          no="01"
          en="About / 经历"
          title={
            <>
              统筹全局，
              <br />
              让创意落地。
            </>
          }
        />

        <div className="about__body">
          <div className="about__portrait" data-reveal>
            <Media
              ratio="3 / 4"
              fig="PORTRAIT · KK"
              src={`${asset('img/portrait-2026.jpg')}?v=3`}
              alt="梁琼方"
            />
            <div className="about__portrait-cap">
              <Brush>Available 2026</Brush>
              <span className="mono">{profile.status}</span>
            </div>
          </div>

          <div className="about__text">
            <p className="about__lead" data-reveal style={{ '--reveal-delay': '0.06s' }}>
              {profile.intro}
            </p>

            <ul className="about__keys" data-reveal style={{ '--reveal-delay': '0.1s' }}>
              {profile.keywords.map((k) => (
                <li key={k}>
                  <Brush>{k}</Brush>
                </li>
              ))}
            </ul>
            {profile.introLong.map((p, i) => (
              <p
                className="about__para"
                key={i}
                data-reveal
                style={{ '--reveal-delay': `${0.1 + i * 0.06}s` }}
              >
                {p}
              </p>
            ))}

            <dl className="about__contact" data-reveal style={{ '--reveal-delay': '0.2s' }}>
              <div>
                <dt className="mono">Phone</dt>
                <dd>
                  <a href={`tel:${profile.phone}`}>{profile.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="mono">Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              <div>
                <dt className="mono">City</dt>
                <dd>{profile.city}</dd>
              </div>
              <div>
                <dt className="mono">Age</dt>
                <dd>{profile.age} 岁</dd>
              </div>
              <div>
                <dt className="mono">Education</dt>
                <dd>{profile.education}</dd>
              </div>
              <div>
                <dt className="mono">Language</dt>
                <dd>{profile.languages}</dd>
              </div>
              <div>
                <dt className="mono">Status</dt>
                <dd>{profile.status}</dd>
              </div>
            </dl>

            <ul className="about__skills" data-reveal style={{ '--reveal-delay': '0.26s' }}>
              {profile.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 服务客户：字标横向自动轮播 */}
        <div className="clients" data-reveal>
          <span className="mono clients__label">Clients / 服务客户</span>
          <div className="clients__marquee">
            <div className="clients__track">
              {[0, 1].map((copy) => (
                <ul className="clients__group" key={copy} aria-hidden={copy === 1 || undefined}>
                  {profile.clients.map((c) => (
                    <li className="client" key={c.name}>
                      {c.logo ? (
                        <img src={c.logo} alt={c.name} loading="lazy" decoding="async" />
                      ) : (
                        <>
                          <span className="client__name">{c.name}</span>
                          <span className="client__en mono">{c.en}</span>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        {/* 工作经历 */}
        <div className="timeline">
          <div className="timeline__head" data-reveal>
            <span className="mono">Experience / 工作经历</span>
            <span className="mono">2022 — 2026</span>
          </div>

          {experiences.map((exp, i) => (
            <article
              className="exp"
              key={exp.company}
              data-reveal
              style={{ '--reveal-delay': `${i * 0.08}s` }}
            >
              <span className="exp__period mono">{exp.period}</span>
              <div className="exp__id">
                <h3 className="exp__company">{exp.company}</h3>
                <span className="exp__title">{exp.title}</span>
              </div>
              <ul className="exp__points">
                {exp.points.map((p, j) => (
                  <Point text={p} key={j} />
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
