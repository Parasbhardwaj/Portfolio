import Arrow from './Arrow.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPER · GURUGRAM, INDIA</p>
          <h1>Building for<br />the <em>people</em><br />behind the screen<span className="accent">.</span></h1>
          <p className="hero-description">Hi, I&apos;m Paras. I build thoughtful, high-performance web experiences that make complex things feel simple.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <Arrow /></a>
            <a className="text-link" href="#contact">Get in touch <Arrow diagonal /></a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-grid" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-center"><span>PB</span><small>DESIGN &<br />DEVELOPMENT</small></div>
          <div className="art-label art-label-top">THOUGHTFUL BY DESIGN <span>✳</span></div>
          <div className="art-label art-label-bottom"><span>✳</span> BUILT FOR THE WEB</div>
          <div className="art-coordinate">28° 27&apos; N<br />77° 02&apos; E</div>
        </div>
        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span>
          <span>REACT · TYPESCRIPT · NODE.JS</span>
        </div>
      </div>
    </section>
  )
}
