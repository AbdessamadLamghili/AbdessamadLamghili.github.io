import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, ChevronDown,
  GraduationCap, MapPin, Moon, Plus, Receipt, Sun,
} from 'lucide-react'
import Contact from './components/Contact.jsx'
import { GithubIcon } from './components/Icons.jsx'
import { achievements, profile, projects } from './portfolio.js'
import portrait from '../images/mon_photo.jpg'

const achievementDate = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
const sortedAchievements = [...achievements].sort((first, second) => second.date.localeCompare(first.date))
const recentAchievements = sortedAchievements.slice(0, 3)
const pastAchievements = sortedAchievements.slice(3)

function Tags({ items }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

function Header() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = window.localStorage.getItem('darkMode')
    if (saved === 'true' || saved === 'false') return saved === 'true'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  function switchTheme() {
    window.localStorage.setItem('darkMode', String(!darkMode))
    setDarkMode(!darkMode)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#hero" aria-label="Abdessamad Lamghili, accueil">
          <span className="brand-mark" aria-hidden="true">AL.</span>
          <span className="brand-name">Abdessamad Lamghili</span>
        </a>
        <nav className="navigation" aria-label="Navigation principale">
          <a href="#projects">Projets</a>
          <a href="#achievements">Réalisations</a>
          <a href="#education">Parcours</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" onClick={switchTheme} aria-label={darkMode ? 'Activer le thème clair' : 'Activer le thème sombre'}>
            {darkMode ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
          <a className="header-contact" href="#contact">
            Contact <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero container" id="hero" aria-labelledby="hero-heading">
      <div>
        <p className="eyebrow hero-eyebrow"><span /> Élève ingénieur · 2ᵉ année</p>
        <h1 id="hero-heading">Abdessamad<br />Lamghili<span>.</span></h1>
        <p className="hero-specialty" id="about">Big Data &amp; Cloud Computing</p>
        <p className="hero-intro">
          À l’ENSET Mohammedia, je travaille sur des applications qui relient données, machine learning et infrastructure cloud.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Découvrir mes projets <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href={profile.github}>
            <GithubIcon className="social-icon" /> GitHub
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <img className="hero-art" src="/hero-cloud.webp" width="900" height="900" alt="" fetchPriority="high" />
        <span className="viewfinder top-left" aria-hidden="true" />
        <span className="viewfinder bottom-right" aria-hidden="true" />
        <div className="location">
          <img src={portrait} width="43" height="43" alt="" />
          <span><MapPin size={14} aria-hidden="true" /> Mohammedia, Maroc</span>
        </div>
      </div>
    </section>
  )
}

function ProjectVisual({ id }) {
  if (id === 'cloud') {
    return (
      <div className="project-visual visual-cloud" aria-hidden="true">
        <div className="plot">
          <div className="plot-bars">
            {[27, 43, 34, 52, 45, 62, 58, 78, 68, 83, 75, 92].map((height, index) => (
              <span key={index} style={{ height: height + '%' }} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (id === 'stock') {
    return (
      <div className="project-visual visual-stock" aria-hidden="true">
        <div className="stock-panel">
          {[72, 48, 63].map(width => (
            <div className="stock-row" key={width}><i /><span style={{ '--stock-size': width + '%' }} /><b /></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="project-visual visual-java" aria-hidden="true">
      <div className="receipt-stack"><Receipt size={49} strokeWidth={1.4} /></div>
    </div>
  )
}

function Projects() {
  return (
    <section className="container projects section" id="projects" aria-labelledby="projects-heading">
      <div className="section-heading projects-heading">
        <h2 id="projects-heading">Projets sélectionnés</h2>
        <a className="text-link" href={profile.github}>Profil GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <div className="projects-grid">
        {projects.map(project => (
          <article className="project-card" key={project.id}>
            <ProjectVisual id={project.id} />
            <div className="project-content">
              <p className="eyebrow project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <Tags items={project.technologies} />
              <details className="project-details">
                <summary>Détails du projet <Plus size={16} aria-hidden="true" /></summary>
                <p>{project.details}</p>
              </details>
              <a className="project-link" href={project.url} aria-label={`Voir le code de ${project.title} sur GitHub`}>
                Voir le dépôt <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function AchievementList({ items }) {
  return (
    <ol className="achievement-list">
      {items.map(achievement => (
        <li className="achievement" id={achievement.id} key={achievement.id}>
          <div className="achievement-meta">
            <time dateTime={achievement.date}>{achievementDate.format(new Date(achievement.date))}</time>
            <span className="achievement-type">{achievement.type}</span>
          </div>
          <div>
            <h3>{achievement.title}</h3>
            <p>{achievement.description}</p>
            {achievement.url && (
              <a className="text-link" href={achievement.url}>
                {achievement.linkLabel ?? 'En savoir plus'} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Achievements() {
  return (
    <section className="achievements-section section" id="achievements" aria-labelledby="achievements-heading">
      <div className="container achievements-layout">
        <div className="section-heading">
          <h2 id="achievements-heading">Dernières réalisations</h2>
        </div>
        <div id="certifications">
          <AchievementList items={recentAchievements} />
          {pastAchievements.length > 0 && (
            <details className="achievement-archive">
              <summary>Voir les réalisations précédentes <ChevronDown size={17} aria-hidden="true" /></summary>
              <AchievementList items={pastAchievements} />
            </details>
          )}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="container pathway section" id="education" aria-labelledby="education-heading">
      <div className="section-heading">
        <h2 id="education-heading">Parcours</h2>
      </div>
      <ol className="timeline">
        <li>
          <span className="timeline-icon"><GraduationCap size={22} aria-hidden="true" /></span>
          <div>
            <p className="eyebrow">En cours · 2ᵉ année</p>
            <h3>ENSET Mohammedia</h3>
            <p>Cycle ingénieur en Big Data &amp; Cloud Computing</p>
          </div>
        </li>
        <li>
          <span className="timeline-icon"><GraduationCap size={22} aria-hidden="true" /></span>
          <div>
            <p className="eyebrow">2023–2025</p>
            <h3>Classes préparatoires</h3>
            <p>Technologie et sciences industrielles (TSI)</p>
          </div>
        </li>
      </ol>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand" href="#hero">
          <span className="brand-mark" aria-hidden="true">AL.</span> {profile.name}
        </a>
        <a className="footer-link" href="#hero">Retour en haut <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Aller au contenu <ArrowRight size={16} aria-hidden="true" /></a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
