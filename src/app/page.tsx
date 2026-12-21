import { ArrowUpRight, BriefcaseBusiness, GitFork } from "lucide-react";
import { AgentFlow } from "../components/AgentFlow";
import { FadeIn } from "../components/FadeIn";
import { cv, dailySlackUsers, heroKeywords } from "../content/cv";

const socials = [
  { label: "GitHub", href: cv.links.github, Icon: GitFork },
  { label: "LinkedIn", href: cv.links.linkedin, Icon: BriefcaseBusiness },
];

function SocialLinks({ icons = false }: { icons?: boolean }) {
  return (
    <ul className={icons ? "socials icon-socials" : "socials"}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            {icons ? <Icon size={19} strokeWidth={1.75} aria-hidden="true" /> : label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Tags({ values }: { values: string[] }) {
  return <ul className="tags" role="list">{values.map((value) => <li key={value}>{value}</li>)}</ul>;
}

function Details({ values }: { values: string[] }) {
  return <ul className="details">{values.map((value) => <li key={value}>{value}</li>)}</ul>;
}

export default function Home() {
  return (
    <>
      <header className="shell header">
        <p className="wordmark font-display">{cv.name}</p>
        <SocialLinks icons />
      </header>

      <main className="shell">
        <section className="hero" aria-labelledby="name">
          <div>
            <h1 id="name" className="font-display">{cv.name}</h1>
            <p className="hero-title">{cv.title}</p>
            <p className="keywords font-mono">{heroKeywords.join(" · ")}</p>
          </div>
          <AgentFlow staffCount={dailySlackUsers} />
        </section>

        <section id="work" className="section" aria-labelledby="work-title">
          <FadeIn>
            <h2 id="work-title" className="section-label font-mono">// projects</h2>
            <div className="projects">
              {cv.projects.map((project, index) => (
                <article key={project.name} className={index === 0 ? "project featured" : "project"}>
                  <div className="project-intro">
                    <div className="entry-heading">
                      <h3 className="font-display">{project.name}</h3>
                      <p className="date font-mono">{project.year}</p>
                    </div>
                    <Tags values={project.stack} />
                  </div>
                  <Details values={project.highlights} />
                  {(project.demo || project.github) && (
                    <div className="project-links">
                      {project.demo && (
                        <a className="demo" href={project.demo} rel="noopener noreferrer" target="_blank">
                          Live demo <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} rel="noopener noreferrer" target="_blank">
                          GitHub <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </FadeIn>
        </section>

        <section id="experience" className="section" aria-labelledby="experience-title">
          <FadeIn>
            <h2 id="experience-title" className="section-label font-mono">// experience</h2>
            <ol className="timeline" role="list">
              {cv.experience.map(({ role, company, dates, highlights }) => (
                <li key={company}>
                  <div className="entry-heading">
                    <div>
                      <h3 className="font-display">{role}</h3>
                      <p className="entry-place">{company}</p>
                    </div>
                    <p className="date font-mono">{dates}</p>
                  </div>
                  <Details values={highlights} />
                </li>
              ))}
            </ol>
          </FadeIn>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <FadeIn>
            <h2 id="skills-title" className="section-label font-mono">// skills</h2>
            <div className="skills-grid">
              {Object.entries(cv.skills).map(([category, values]) => (
                <div key={category}>
                  <h3>{category}</h3>
                  <Tags values={values} />
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        <section id="education" className="section" aria-labelledby="education-title">
          <FadeIn>
            <h2 id="education-title" className="section-label font-mono">// education</h2>
            <ul className="education" role="list">
              {cv.education.map(({ degree, university, dates }) => (
                <li key={degree} className="entry-heading">
                  <div>
                    <h3 className="font-display">{degree}</h3>
                    <p className="entry-place">{university}</p>
                  </div>
                  <p className="date font-mono">{dates}</p>
                </li>
              ))}
            </ul>
            <p className="languages"><strong>Languages:</strong> {cv.languages.join(", ")}</p>
          </FadeIn>
        </section>
      </main>

      <footer className="shell footer">
        <SocialLinks />
        <p className="date font-mono">© {process.env.PORTFOLIO_BUILD_YEAR}</p>
      </footer>
    </>
  );
}
