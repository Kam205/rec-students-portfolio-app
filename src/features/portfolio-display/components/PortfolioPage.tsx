import { Link } from 'react-router-dom';
import { usePortfolio } from '../../portfolio/context/portfolioContext';
import '../styles/portfolio.css';

export function PortfolioPage() {
  const { data } = usePortfolio();

  return (
    <div className="portfolio-page">
      <header className="portfolio-page__header">
        <h1 className="portfolio-page__name">{data.fullName}</h1>
        <p className="portfolio-page__headline">{data.headline}</p>
      </header>

      <main className="portfolio-page__main">
        <section className="portfolio-page__section portfolio-page__section--about" aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          <p className="portfolio-page__bio">{data.bio}</p>
          {data.email ? (
            <p className="portfolio-page__email">
              <a href={`mailto:${data.email}`}>{data.email}</a>
            </p>
          ) : null}
        </section>

        <section className="portfolio-page__section portfolio-page__section--links" aria-labelledby="links-heading">
          <h2 id="links-heading">Links</h2>
          <ul className="portfolio-page__links">
            {data.links.map((link) => (
              <li key={link.id}>
                <a href={link.url} rel="noreferrer" target="_blank">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="portfolio-page__section portfolio-page__section--skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <ul className="portfolio-page__skills">
            {data.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section className="portfolio-page__section portfolio-page__section--projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          <div className="portfolio-page__projects">
            {data.projects.map((project) => (
              <article key={project.id} className="portfolio-page__project">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.url ? (
                  <p>
                    <a href={project.url} rel="noreferrer" target="_blank">
                      View project
                    </a>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="portfolio-page__footer">
        <nav aria-label="Site">
          <Link to="/">Back to editor</Link>
        </nav>
      </footer>
    </div>
  );
}
