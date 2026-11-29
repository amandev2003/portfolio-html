import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './App.css'
import './refinements.css'

import { projects, skills, achievements } from './content'

function ArrowIcon() { return <span className="arrow" aria-hidden="true">↗</span> }

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)
  function closeOnEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      toggleRef.current.focus()
    }
  }
  return <nav className="nav shell" id="top" aria-label="Main navigation" onKeyDown={closeOnEscape}>
    <a className="wordmark" href="#top" aria-label="Aman Bondla home">AB<span>.</span></a>
    <button ref={toggleRef} type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="section-links" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close menu' : 'Menu'} <span aria-hidden="true">{menuOpen ? '-' : '+'}</span></button>
    <div id="section-links" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
      {[['work', 'Work'], ['about', 'About'], ['experience', 'Experience'], ['contact', 'Contact']].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
    </div>
    <div className="nav-socials"><a href="https://www.linkedin.com/in/aman-dev-bondla/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowIcon /></a><a href="https://github.com/amandev2003" target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon /></a></div>
    <a className="availability" href="mailto:amandevnz3@gmail.com"><span /> Open to internships &amp; graduate roles</a>
  </nav>
}

function ProjectPreview({ project }) {
  return <figure className={`project-preview ${project.image ? '' : 'workflow-preview'}`}>
    <div className="preview-chrome" aria-hidden="true"><span className="preview-dots"><i /><i /><i /></span><span>{project.title}</span><span className="preview-kind">{project.inProgress ? 'PILOT' : project.demoLabel === 'Video demo' ? 'WALKTHROUGH' : 'LIVE APP'}</span></div>
    {project.image ? (
      <img src={project.image} alt={project.imageAlt} width={project.id === 'digit-generator' ? 1536 : 1920} height={project.id === 'digit-generator' ? 748 : 1080} loading="lazy" decoding="async" />
    ) : (
      <div className="costing-workflow">
        <span className="workflow-label">ATELIER / STAFF ORDERING</span>
        <ol>
          <li>Shared supplier notes</li>
          <li>Kitchen &amp; bar orders</li>
          <li>Review &amp; send in Gmail</li>
        </ol>
      </div>
    )}
    <figcaption>{project.caption}{project.inProgress && ' · illustrative workflow'}</figcaption>
  </figure>
}

function Experience() {
  return <section className="section shell experience-section" id="experience" aria-labelledby="experience-title">
    <div className="section-heading"><div><p className="eyebrow">PUTTING IT INTO PRACTICE</p><h2 id="experience-title">Industry experience.</h2></div><p className="section-note">Building software, working with data, and learning how systems are tested.</p></div>
    <div className="experience-list">
      <article className="experience-item"><div><span className="year">NOV 2024 — MAY 2025</span><h3>Python Developer Intern</h3><p className="experience-company">TEFAIS Pvt. Ltd. · Hyderabad, India</p></div><ul><li>Designed and implemented an AI-powered crop distribution platform with Python and Streamlit.</li><li>Built a LangChain and FAISS chatbot for interactive crop insights.</li><li>Collaborated on MySQL integration and performance testing.</li></ul></article>
      <article className="experience-item"><div><span className="year">JUNE 2024</span><h3>Software Testing Training</h3><p className="experience-company">Electronics Test and Development Center · Government of India · Chennai</p></div><ul><li>Studied test planning, testing strategies, and different testing types.</li><li>Learned bug reporting and test-case management.</li></ul></article>
    </div>
  </section>
}

function AchievementCard({ item }) {
  return <article className="achievement-card"><div className="achievement-topline"><span className="year">{item.year}</span><span>{item.type}</span></div><h3>{item.title}</h3><p>{item.detail}</p></article>
}

function Achievements() {
  return <section className="section shell achievements-section" aria-labelledby="achievements-title">
    <div className="section-heading"><div><p className="eyebrow">THE JOURNEY SO FAR</p><h2 id="achievements-title">Selected milestones.</h2></div><p className="section-note">Research recognition and projects built under pressure.</p></div>
    <div className="achievement-grid">{achievements.filter((item) => item.highlight).map((item) => <AchievementCard key={item.title} item={item} />)}</div>
    <details className="achievement-history"><summary>Education &amp; more milestones <span aria-hidden="true">+</span></summary><div className="achievement-grid">{achievements.filter((item) => !item.highlight).map((item) => <AchievementCard key={item.title} item={item} />)}</div></details>
  </section>
}

function App() {
  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <main>
      <a className="skip-link" href="#work">Skip to projects</a>
      <Navigation />
      <section className="hero shell"><div className="hero-copy"><h1 className="hero-name reveal">Aman Chinmai<br />Dev Bondla<span>.</span></h1><p className="hero-role reveal">Master of Artificial Intelligence · University of Auckland</p><h2 className="hero-headline reveal">Building useful<br /><em>intelligence.</em></h2><p className="hero-intro reveal">I’m an AI master’s student at the University of Auckland, building document intelligence tools, generative models, and practical software.</p><p className="hero-seeking reveal">Seeking AI/ML internships &amp; graduate roles</p><div className="hero-actions reveal"><a className="button button-primary" href="#work">Explore my work <ArrowIcon /></a><a className="text-link" href="/cv/Aman-Chinmai-Dev-Bondla-CV.pdf" download>Download CV <ArrowIcon /></a><a className="text-link" href="mailto:amandevnz3@gmail.com">Let&apos;s talk <ArrowIcon /></a></div></div><div className="hero-mark reveal" aria-label="Portfolio highlights"><div className="mark-grid" aria-hidden="true" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="mark-core">AI</div><span className="mark-label label-top">LANGUAGE</span><span className="mark-label label-right">SYSTEMS</span><span className="mark-label label-bottom">IMPACT</span><div className="hero-stat stat-one"><strong>5+</strong><span>AI projects</span></div><div className="hero-stat stat-two"><strong>01</strong><span>paper award</span></div><div className="hero-stat stat-three"><strong>01</strong><span>international publication</span></div></div><div className="hero-foot"><span>Based in Auckland, NZ</span><span>Scroll to explore ↓</span></div></section>
      <section className="signal-band"><div className="shell signal-inner"><span className="signal-pulse" /> Currently focused on <strong>deep learning, NLP &amp; agentic systems</strong><span className="signal-line" /></div></section>
      <section className="section shell" id="work"><div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Ideas, made tangible.</h2></div><p className="section-note">A selection of projects where models meet real-world constraints.</p></div><div className="project-grid">{featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}</div><div className="other-work"><div className="other-title"><span>MORE EXPERIMENTS</span><span>{projects.filter((project) => !project.featured).length} projects</span></div>{projects.filter((project) => !project.featured).map((project) => <ProjectRow key={project.id} project={project} />)}</div></section>
      <section className="publication-section"><div className="shell publication-layout"><div className="publication-label"><p className="eyebrow">PUBLICATION</p><a className="publication-mark" href="https://www.atlantis-press.com/proceedings/icisd-25/126017041" target="_blank" rel="noreferrer" aria-label="Read the Urban AgriFlo publication">↗</a></div><div className="publication-content"><p className="publication-kicker">RESEARCH · URBAN AGRICULTURE · AI</p><h2><a className="publication-link" href="https://www.atlantis-press.com/proceedings/icisd-25/126017041" target="_blank" rel="noreferrer">Urban AgriFlo: AI-Driven Demand Forecasting and Geospatial Optimization for Sustainable Urban Food Supply Chains.</a></h2><p className="publication-summary">Our research brings demand forecasting, location discovery, and a crop-information chatbot into one urban produce platform. I am the first and corresponding author.</p><div className="research-notes"><p><strong>My contribution</strong>Building the marketplace, database integration, location services, and crop-information assistant.</p><p><strong>Research scope</strong>The study explores forecasting on sample data and connecting local supply with demand. Production impact remains to be evaluated.</p></div><a className="text-link research-link" href="https://doi.org/10.2991/978-94-6463-866-0_21" target="_blank" rel="noopener noreferrer">Read the paper <ArrowIcon /></a><div className="publication-footer"><span>Published October 2025</span><span className="award-badge"><i /> Best Paper Award · ICISD 2025</span></div></div></div></section>
      <section className="section about-section" id="about"><div className="shell about-layout"><div><p className="eyebrow">A LITTLE CONTEXT</p><h2>Curious by default.<br /><em>Useful on purpose.</em></h2></div><div className="about-copy"><p>I&apos;m drawn to the space between a promising model and the person who needs it to work. My projects span document intelligence, generative vision, agriculture, education, and secure payments.</p><p>Alongside building, I&apos;m completing my Master of Artificial Intelligence at the University of Auckland. I’m interested in reliable AI systems: how they use information, how we evaluate them, and how people use them in practice.</p><div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></div></section>
      <Experience />
      <Achievements />
      <footer className="footer" id="contact"><div className="shell footer-inner"><div><p className="eyebrow">HAVE A GOOD PROBLEM?</p><h2>Let&apos;s make it<br /><em>interesting.</em></h2></div><p className="contact-intro">I’m looking for AI/ML internships and graduate roles where I can build, evaluate, and improve intelligent systems. Let’s talk about your team.</p><a className="contact-link" href="mailto:amandevnz3@gmail.com">amandevnz3@gmail.com <ArrowIcon /></a><div className="footer-bottom"><span>© 2026 Aman Chinmai Dev Bondla</span><span>Python · PyTorch · LangChain</span><span><a href="https://github.com/amandev2003" target="_blank" rel="noreferrer">GitHub</a> · <a href="https://www.linkedin.com/in/aman-dev-bondla/" target="_blank" rel="noreferrer">LinkedIn</a></span><span><a href="#top">Back to top ↑</a></span></div></div></footer>
    </main>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectPreview project={project} />
      <p className="project-category"><span className="project-index">{String(projects.indexOf(project) + 1).padStart(2, '0')}</span>{project.category}</p>
      <div className="project-meta"><div><h3>{project.title}</h3><p>{project.description}</p></div></div>
      <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <p className="project-evidence">{project.evidence}</p>
      <ProjectActions project={project} />
    </article>
  )
}

function ProjectLinks({ project }) {
  return <>
    {project.paper && <a href={project.paper} target="_blank" rel="noopener noreferrer">Paper <ArrowIcon /></a>}
    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}>GitHub <ArrowIcon /></a>}
    {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${project.demoLabel || 'Live demo'}: ${project.title}`}>{project.demoLabel || 'Live demo'} <ArrowIcon /></a>}
  </>
}

function ProjectActions({ project }) {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return <>
    <div className="project-actions">
      <button type="button" className="project-details-button" aria-haspopup="dialog" onClick={() => setOpen(true)} aria-label={`View details: ${project.title}`}>View details <span aria-hidden="true">+</span></button>
      <ProjectLinks project={project} />
    </div>
    {createPortal(
      <dialog ref={dialogRef} className="project-dialog" aria-labelledby={titleId} onClose={() => setOpen(false)}>
        <div className="dialog-topline">
          <span className="float-label">PROJECT CASE STUDY</span>
          <button type="button" className="dialog-close" onClick={() => dialogRef.current.close()}>Close <span aria-hidden="true">×</span></button>
        </div>
        <h2 id={titleId}>{project.title}</h2>
        <p className="dialog-summary">{project.description}</p>
        {open && project.featured && <ProjectPreview project={project} />}
        <div className="case-study">
          {project.study.map(([heading, body], index) => (
            <section key={heading}>
              <h3><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{heading}</h3>
              {body.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>
        <div className="float-stack"><span>BUILT WITH</span>{project.tags.map((tag) => <b key={tag}>{tag}</b>)}</div>

        {(project.github || project.demo) && <div className="project-actions"><ProjectLinks project={project} /></div>}
      </dialog>, document.body
    )}
  </>
}

function ProjectRow({ project }) {
  return (
    <article className="project-row">
      <div className="project-row-copy"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p className="row-description">{project.description}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
      <ProjectActions project={project} />
    </article>
  )
}

export default App
