import Link from "next/link";
import ProjectCard from "./components/ProjectCard";
import { projects } from "./lib/projects";
import { profile } from "./lib/profile";

export default function Home() {
  return <main id="main-content">
    <section className="hero page-shell">
      <div className="hero-copy"><p className="eyebrow">Leo Goldstein / Software developer</p><h1>Hi, I’m Leo.<br /><span>I make games<br />and other software.</span></h1><p className="hero-role">Computer Science student at Purdue Indianapolis</p><p className="lead">I work on games, web apps, and APIs. This is where I share what I’m building.</p><div className="actions"><Link className="button button-primary" href="/projects">View projects</Link><a className="button button-secondary" href={profile.github}>GitHub</a><a className="button button-secondary" href={profile.linkedin}>LinkedIn</a><a className="text-action" href={profile.resume}>Request résumé</a></div></div>
      <aside className="hero-note" aria-label="Development interests"><span className="note-label">WHAT I WORK ON</span><div className="hero-code" aria-hidden="true"><span className="code-muted">const</span> developer = &#123;<br /><span className="code-indent">name: <span className="code-value">&quot;Leo&quot;</span>,</span><br /><span className="code-indent">focus: [</span><br /><span className="code-indent double"><span className="code-value">&quot;games&quot;</span>,</span><br /><span className="code-indent double"><span className="code-value">&quot;web&quot;</span>,</span><br /><span className="code-indent double"><span className="code-value">&quot;systems&quot;</span></span><br /><span className="code-indent">]</span><br />&#125;;</div><br /></aside>
    </section>
    <section className="work-section page-shell" aria-labelledby="selected-work"><div className="section-heading"><div><p className="eyebrow">Selected work</p><h2 id="selected-work">A few things I’ve built.</h2></div><Link className="text-action" href="/projects">See all projects</Link></div><div className="project-grid">{projects.slice(0, 3).map(project => <ProjectCard project={project} key={project.slug} />)}</div></section>
    <section className="about-preview page-shell"><p className="eyebrow">How I learn</p><div><h2>I like figuring things out<br />by building them.</h2><p>I made the Turing machine simulator to understand a topic from class. With the dice game, I’m working out how the combat rules, cards, and upgrades fit together.</p><Link className="text-action" href="/aboutme">More about me</Link></div></section>
    <section className="page-shell"><div className="contact-strip"><div><p className="eyebrow">Contact</p><h2>Want to get in touch?</h2><p>Feel free to ask about a project or send an opportunity my way.</p></div><Link className="button button-primary" href="/contact">Get in touch</Link></div></section>
  </main>;
}
