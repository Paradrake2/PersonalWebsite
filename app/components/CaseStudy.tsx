import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/app/lib/projects";
import ProjectVisual from "./ProjectVisual";
import ProjectGallery from "./ProjectGallery";

export default function CaseStudy({ project, children, media }: { project: Project; children?: ReactNode; media?: ReactNode }) {
  return (
    <main id="main-content" className="page-shell case-study">
      <Link href="/projects" className="back-link">All projects</Link>
      <header className="page-heading"><p className="eyebrow">{project.category}</p><h1>{project.title}</h1><p className="lead">{project.summary}</p>
        <div className="actions">{project.demo && <Link className="button button-primary" href={project.demo}>{project.demoLabel}</Link>}<a className="button button-secondary" href={project.source}>View source code</a></div>
      </header>
      <dl className="project-facts"><div><dt>My role</dt><dd>{project.role}</dd></div><div><dt>Built with</dt><dd>{project.technologies.join(" · ")}</dd></div></dl>
      {media ?? (project.screenshots?.length ? <ProjectGallery screenshots={project.screenshots} /> : <figure><ProjectVisual project={project} /><figcaption>{project.image ? `Screenshot of ${project.title}.` : "Project illustration."} {project.demo ? "You can try it using the demo link above." : "See the repository for the code."}</figcaption></figure>)}
      <div className="case-columns"><section><p className="eyebrow">Overview</p><h2>What it does</h2><p>{project.problem}</p><h3>Features</h3><ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section><section><p className="eyebrow">Code</p><h2>How it works</h2><ul className="decision-list">{project.decisions.map(decision => <li key={decision}>{decision}</li>)}</ul></section></div>
      {project.note && <p className="notice">{project.note}</p>}
      {children}
      <section className="contact-strip"><div><p className="eyebrow">Source code</p><h2>The code is on GitHub.</h2></div><a className="button button-secondary" href={project.source}>View repository</a></section>
    </main>
  );
}
