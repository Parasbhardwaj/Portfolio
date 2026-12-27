import contractImage from '../../assets/portfolio7.jpg'
import securityImage from '../../assets/portfolio8.png'
import emissionsImage from '../../assets/portfolio9.png'

const projects = [
  {
    number: '01',
    category: 'ENTERPRISE PLATFORM',
    title: 'Contract Management',
    description: 'A blockchain-based platform helping organizations create, track, and trace contracts through every step.',
    image: contractImage,
    alt: 'Contract management project',
  },
  {
    number: '02',
    category: 'FINANCIAL SERVICES',
    title: 'Security Interest Information Exchange',
    description: 'A multi-party platform connecting borrowers, institutional lenders, and credit bureaus around a shared source of collateral information.',
    image: securityImage,
    alt: 'Security interest information exchange project',
  },
  {
    number: '03',
    category: 'SUSTAINABILITY',
    title: 'Supply Chain Emissions',
    description: 'An ExxonMobil project tracking emissions across the oil and gas supply chain, from production through distribution.',
    image: emissionsImage,
    alt: 'Supply chain emissions project',
  },
]

export default function Work() {
  return (
    <section className="work section" id="work">
      <div className="container">
        <div className="section-topline"><span>02 / SELECTED WORK</span><span>A FEW THINGS I&apos;VE WORKED ON</span></div>
        <div className="section-heading">
          <div><p className="section-kicker"><span /> SELECTED PROJECTS</p><h2>Work with <em>purpose.</em></h2></div>
          <p>A selection of projects solving real-world problems across industries.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-image"><img src={project.image} alt={project.alt} loading="lazy" /><span className="project-number">{project.number}</span></div>
              <div className="project-meta"><span>{project.category}</span><span aria-hidden="true">✳</span></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
