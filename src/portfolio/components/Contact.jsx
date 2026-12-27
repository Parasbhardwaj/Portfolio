import Arrow from './Arrow.jsx'

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-topline"><span>04 / SAY HELLO</span><span>LET&apos;S MAKE SOMETHING GOOD</span></div>
        <div className="contact-main">
          <div>
            <p className="section-kicker"><span /> HAVE SOMETHING IN MIND?</p>
            <h2>Let&apos;s build<br /><em>something</em> great<span className="accent">.</span></h2>
            <p>Have a project, an idea, or just want to connect? My inbox is always open.</p>
            <a className="button button-light" href="mailto:parasbhardwaj50@gmail.com">Say hello <Arrow diagonal /></a>
          </div>
          <div className="contact-aside">
            <span>FIND ME ELSEWHERE</span>
            <a href="https://www.linkedin.com/in/paras-bhardwaj-0a0245150/" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
            <a href="https://github.com/Parasbhardwaj" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
            <a href="mailto:parasbhardwaj50@gmail.com">Email <Arrow diagonal /></a>
            <p>BASED IN<br /><strong>Gurugram, India</strong></p>
          </div>
        </div>
        <footer className="footer">
          <a className="logo" href="#top">paras<span>.</span></a>
          <p>DESIGNED & BUILT WITH CARE <span>✳</span> © {new Date().getFullYear()} PARAS BHARDWAJ</p>
          <a href="#top">BACK TO TOP ↑</a>
        </footer>
      </div>
    </section>
  )
}
