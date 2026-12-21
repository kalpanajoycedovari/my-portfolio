import { ArrowUpRight, Braces, CheckCheck, Database, Fingerprint, GitPullRequest, Layers, MapPin, ScanLine, Workflow } from "lucide-react";
import { AgentFlow } from "../components/AgentFlow";
import { Badge, Cover, SocialMark, Star } from "../components/EditorialArt";
import { FadeIn } from "../components/FadeIn";
import { ProjectPipeline } from "../components/ProjectPipeline";
import { ProjectDialog } from "../components/ProjectDialog";
import { buildHaltBannerStats, cv, demoHostingNote, disputeMetrics, heroClaims, highlights, processSteps } from "../content/cv";

const [buildHalt] = cv.experience;
const signature = cv.name.split(" ")[1];
const monogram = signature[0];
const socials = [
  { type: "github", label: "GitHub", href: cv.links.github },
  { type: "linkedin", label: "LinkedIn", href: cv.links.linkedin },
] as const;
const skillIcons = [Braces, Workflow, Layers, Database];
const stepIcons = [Fingerprint, ScanLine, CheckCheck, GitPullRequest];

function SocialLinks({ iconsOnly = false }: { iconsOnly?: boolean }) {
  return socials.map(({ type, label, href }) => (
    <a key={type} href={href} target="_blank" rel="noopener noreferrer" aria-label={iconsOnly ? label : undefined}>
      <SocialMark type={type} />{iconsOnly ? null : <span>{label}</span>}
    </a>
  ));
}

function Heading({ id, children }: { id: string; children: string }) {
  return <h2 className="section-heading font-display" id={id}>{children}<Star /></h2>;
}

function toolName(value: string) {
  return value.replaceAll("-", "‑");
}

function ToolList({ values }: { values: string[] }) {
  return values.map((value, index) => (
    <span key={value}>
      <span className="nowrap">{toolName(value)}{index < values.length - 1 ? " ·" : ""}</span>
      {index < values.length - 1 ? " " : ""}
    </span>
  ));
}

function Details({ values }: { values: string[] }) {
  return <ul className="details">{values.map((value) => <li key={value}>{value}</li>)}</ul>;
}

export default function Home() {
  return (
    <div className="shell">
      <header className="masthead caps">
        <div className="masthead-name"><Star /><span>{cv.name}</span></div>
        <span className="masthead-rule" aria-hidden="true" />
        <div className="masthead-title"><span>{cv.title}</span><Star /></div>
        <div className="masthead-links"><SocialLinks iconsOnly /></div>
      </header>

      <main>
        <section className="hero" aria-labelledby="name">
          <div className="hero-copy">
            <p className="hero-word font-display" aria-hidden="true">Portfolio</p>
            <p className="hero-statement caps">
              I build {heroClaims[0]}, {heroClaims[1].replace("retrieval-augmented generation (RAG)", "RAG")}
              <span>&amp; {heroClaims[2]}</span>
            </p>
            <div className="signature">
              <p className="font-signature" aria-hidden="true">{signature}</p>
              <div className="signature-name caps"><h1 id="name" className="sr-only">{cv.name}</h1><span>{cv.title}</span></div>
            </div>
            <div className="hero-links caps">
              <span className="location-item"><MapPin size={19} aria-hidden="true" />Based in {cv.location}</span>
              <SocialLinks />
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-arch">
              <div className="orbit" aria-hidden="true" />
              <Star className="arch-star" />
              <AgentFlow />
            </div>
            <aside className="hero-stats" aria-label="Career highlights">
              <Star />
              <dl>
                {highlights.map(({ value, label, ...options }) => (
                  <div key={label}>
                    <dt className="caps">{label}</dt>
                    <dd className="font-display">{"approximate" in options ? "~" : ""}{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <div className="work-row ruled">
          <section id="work" aria-labelledby="work-title">
            <FadeIn>
              <Heading id="work-title">Selected Work</Heading>
              <div className="work-grid">
                {cv.projects.map((project, index) => (
                  <ProjectDialog key={project.name} label={project.name} card={
                    <>
                      <span className="work-cover">
                        <Cover index={index} />
                        {project.demo && <span className="work-demo caps">Live demo</span>}
                      </span>
                      <span className="work-item">
                        <span className="work-label caps">{project.name}</span>
                        <span className="work-tagline">{project.tagline}</span>
                        <span className="work-stack caps"><ToolList values={project.keyTools} /></span>
                        <span className="round work-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
                      </span>
                    </>
                  }>
                    <p className="caps entry-date">{project.year}</p>
                    <h3 className="dialog-title font-display">{project.name}</h3>
                    <ul className="tags" role="list">{project.stack.map((skill) => <li key={skill} className="nowrap">{toolName(skill)}</li>)}</ul>
                    {project.name === disputeMetrics.source && (
                      <ul className="tags metrics" role="list">{disputeMetrics.items.map(({ label }) => <li key={label}>{label}</li>)}</ul>
                    )}
                    {project.pipeline && <ProjectPipeline title={project.name} steps={project.pipeline} />}
                    <Details values={project.highlights} />
                    {(project.demo || project.github) && (
                      <div className="dialog-links">
                        {project.demo && <a className="cta" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={17} aria-hidden="true" /></a>}
                        {project.github && <a className="outline-cta" href={project.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>}
                      </div>
                    )}
                    {project.demo && <p className="demo-note">{demoHostingNote}</p>}
                  </ProjectDialog>
                ))}
              </div>
            </FadeIn>
          </section>

          <section id="skills" className="skills-panel" aria-labelledby="skills-title">
            <FadeIn>
              <Heading id="skills-title">What I Work With</Heading>
              <ul className="skill-list" role="list">
                {Object.entries(cv.skills).map(([category, skills], index) => {
                  const Icon = skillIcons[index];
                  return (
                    <li key={category}>
                      <span className="round" aria-hidden="true"><Icon size={19} strokeWidth={1.5} /></span>
                      <div>
                        <h3 className="caps">{category}</h3>
                        <p><ToolList values={skills} /></p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </FadeIn>
          </section>
        </div>

        <section className="highlight wash" aria-labelledby="highlight-title">
          <div className="banner-monogram font-display" aria-hidden="true">{monogram}<Star /></div>
          <FadeIn>
            <h2 id="highlight-title" className="font-display">Slack agent in daily production.</h2>
            <p className="highlight-copy">{buildHalt.highlights[0]}</p>
          </FadeIn>
          <div className="banner-details">
            <dl className="banner-stats">
              {buildHaltBannerStats.map(({ value, label }) => (
                <div key={label}>
                  <dt className="caps">{label}</dt>
                  <dd className="font-display">{value}</dd>
                </div>
              ))}
            </dl>
            <Badge id="work-badge" fullCircle text={`${buildHalt.company} · ${buildHalt.role} ·`} />
          </div>
        </section>

        <section className="process ruled" aria-labelledby="process-title">
          <FadeIn>
            <Heading id="process-title">How I Build</Heading>
            <ol className="process-list" role="list">
              {processSteps.map(({ title, description }, index) => {
                const Icon = stepIcons[index];
                return (
                  <li key={title}>
                    <span className={`step-number step-${index}`} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <span className="round" aria-hidden="true"><Icon size={22} strokeWidth={1.45} /></span>
                    <h3 className="caps">{title}</h3>
                    <p>{description}</p>
                  </li>
                );
              })}
            </ol>
          </FadeIn>
        </section>

        <section id="experience" className="experience ruled" aria-labelledby="experience-title">
          <FadeIn>
            <Heading id="experience-title">Experience</Heading>
            <div className="experience-grid">
              {cv.experience.map(({ role, company, dates, highlights: details }) => (
                <article key={company}>
                  <p className="caps entry-date">{dates}</p>
                  <h3 className="font-display">{role}</h3>
                  <p className="entry-company">{company}</p>
                  <Details values={details} />
                </article>
              ))}
            </div>
          </FadeIn>
        </section>

        <section id="education" className="education" aria-labelledby="education-title">
          <FadeIn>
            <Heading id="education-title">Education</Heading>
            <div className="education-grid">
              {cv.education.map(({ degree, university, dates }) => (
                <article key={degree}>
                  <p className="caps entry-date">{dates}</p>
                  <h3 className="font-display">{degree}</h3>
                  <p className="entry-company">{university}</p>
                </article>
              ))}
            </div>
            <p className="languages caps">Languages: {cv.languages.join(", ")}</p>
          </FadeIn>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-copy">
          <h2 className="font-display">Let’s Build Something <span>Useful</span></h2>
          <a className="cta caps" href={cv.links.github} target="_blank" rel="noopener noreferrer">
            View on GitHub <span className="round"><ArrowUpRight size={17} aria-hidden="true" /></span>
          </a>
        </div>
        <div className="footer-art">
          <div className="footer-arch wash font-display" aria-hidden="true">{monogram}<Star /></div>
          <Badge id="footer-badge" fullCircle text={`${signature} · ${cv.title} ·`} />
        </div>
        <div className="footer-links caps">
          <span className="location-item"><MapPin size={19} aria-hidden="true" />{cv.location}</span>
          <SocialLinks />
        </div>
        <p className="copyright caps">© {process.env.PORTFOLIO_BUILD_YEAR}</p>
      </footer>
    </div>
  );
}
