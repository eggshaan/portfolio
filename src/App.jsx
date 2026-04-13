import './App.css'

const projects = [
  {
    title: 'Storefront Redesign',
    description:
      'A modern ecommerce interface focused on conversions, accessibility, and lightning-fast performance.',
    stack: ['React', 'Vite', 'CSS Modules'],
    link: '#',
  },
  {
    title: 'SaaS Analytics Dashboard',
    description:
      'Interactive dashboard with reusable charts, role-based views, and clear KPI storytelling.',
    stack: ['React', 'TypeScript', 'Recharts'],
    link: '#',
  },
  {
    title: 'Booking Platform',
    description:
      'A responsive booking flow that reduced checkout friction and improved completion rates.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    link: '#',
  },
]

const skills = [
  'React',
  'JavaScript',
  'TypeScript',
  'HTML',
  'CSS',
  'Node.js',
  'REST APIs',
  'Git & GitHub',
]

function App() {
  return (
    <div className="portfolio">
      <header className="hero section">
        <p className="eyebrow">React + Vercel Portfolio</p>
        <h1>Hi, I&apos;m Alex Morgan</h1>
        <p className="intro">
          Frontend developer building clean, conversion-focused web experiences
          with React.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn-secondary">
            Contact Me
          </a>
        </div>
      </header>

      <section id="about" className="section card">
        <h2>About</h2>
        <p>
          I specialize in responsive interfaces, design systems, and performance
          optimization. I enjoy turning ideas into polished products users love.
        </p>
      </section>

      <section id="projects" className="section">
        <h2>Featured Projects</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title} className="card project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="chip-list">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href={project.link} aria-label={`Open ${project.title}`}>
                View details
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section card">
        <h2>Skills</h2>
        <ul className="chip-list">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section id="contact" className="section card">
        <h2>Contact</h2>
        <p>Let&apos;s build something great together.</p>
        <a className="contact-link" href="mailto:alex@email.com">
          alex@email.com
        </a>
      </section>
    </div>
  )
}

export default App
