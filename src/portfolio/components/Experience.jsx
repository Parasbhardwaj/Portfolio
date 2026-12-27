const skills = [
  { number: '01', title: 'Frontend', items: 'React, Angular, TypeScript, JavaScript, HTML & CSS, Angular Material' },
  { number: '02', title: 'State & data', items: 'Zustand, TanStack Query, TanStack Form, Zod, Apollo Client, GraphQL' },
  { number: '03', title: 'Backend & cloud', items: 'Node.js, Express.js, REST APIs, MongoDB, DynamoDB, AWS' },
  { number: '04', title: 'Quality & tools', items: 'Vitest, React Testing Library, Playwright, WCAG 2.1 AA, Docker, CI/CD' },
]

export default function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-topline"><span>03 / THE JOURNEY</span><span>EXPERIENCE & EXPERTISE</span></div>
        <div className="section-heading">
          <div><p className="section-kicker"><span /> WHAT I BRING</p><h2>Built on <em>experience.</em></h2></div>
          <p>Thoughtful engineering, from the first interaction to the systems behind it.</p>
        </div>
        <div className="experience-grid">
          <article className="experience-card">
            <div className="experience-card-top"><span>EXPERIENCE</span><span>2021 — PRESENT</span></div>
            <div className="company-mark" aria-hidden="true">i<span>.</span></div>
            <h3>Technology Analyst</h3>
            <p className="company">Infosys <span> / </span> Chandigarh, India</p>
            <p>Building reusable interfaces, reliable APIs, and accessible experiences for complex applications.</p>
            <ul>
              <li>Used AI tools such as Claude and GitHub Copilot to support development and problem-solving.</li>
              <li>Built performant React and Angular interfaces with accessible, reusable components.</li>
              <li>Worked with Node.js, databases, and AWS to support full-stack delivery.</li>
            </ul>
          </article>
          <div className="skills">
            <div className="skills-heading"><span>THE TOOLKIT</span><span>ALWAYS LEARNING ↗</span></div>
            {skills.map((skill) => (
              <div className="skill-row" key={skill.number}>
                <span className="skill-number">{skill.number}</span>
                <div><h3>{skill.title}</h3><p>{skill.items}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="credentials">
          <div><span>EDUCATION</span><p>B.Tech. Computer Science <small>Guru Jambheshwar University of Science and Technology · 2016–2020</small></p></div>
          <div><span>CERTIFICATIONS</span><p>Always learning <small>Infosys React & Angular Professional · Microsoft Azure Fundamentals AZ-900</small></p></div>
        </div>
      </div>
    </section>
  )
}
