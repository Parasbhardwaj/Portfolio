import frontendResume from '../../assets/Paras_Resume_Frontend.pdf'
import fullstackResume from '../../assets/Paras_Resume_Fullstack.pdf'
import Arrow from './Arrow.jsx'

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-topline"><span>01 / A LITTLE ABOUT ME</span><span>THE PERSON BEHIND THE CODE</span></div>
        <div className="about-grid">
          <div>
            <p className="section-kicker"><span /> HELLO THERE</p>
            <h2>Good software<br />starts with <em>people.</em></h2>
          </div>
          <div className="about-copy">
            <p className="lead">I&apos;m a software developer who cares as much about the experience as the engineering behind it.</p>
            <p>With 5+ years of experience, I work across frontend and backend to build scalable applications. From accessible React interfaces to APIs and cloud services, I enjoy turning complex problems into useful, intuitive products.</p>
            <div className="resume-links">
              <a className="text-link" href={frontendResume} download>Frontend resume <Arrow diagonal /></a>
              <a className="text-link" href={fullstackResume} download>Full stack resume <Arrow diagonal /></a>
            </div>
          </div>
        </div>
        <div className="stats">
          <div><strong>5<span>+</span></strong><p>YEARS OF EXPERIENCE</p></div>
          <div><strong>90<span>%</span></strong><p>TEST COVERAGE ACHIEVED</p></div>
          <div><strong>2</strong><p>FRONTEND FRAMEWORKS</p></div>
          <p className="stats-note">Curious by nature.<br />Thoughtful by practice. <span>✳</span></p>
        </div>
      </div>
    </section>
  )
}
