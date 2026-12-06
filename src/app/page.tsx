import Background from "@/components/Background";
import Navigation from "@/components/Navigation";
import ProjectCard from "@/components/ProjectCard";
import { contact, focusAreas, profile, projects, stack } from "@/data/portfolio";

export default function Home() {
	return (
		<>
		<Background />
		<div className="page" id="top">
			<Navigation />

			<main>
				<section className="hero">
					<p className="eyebrow">
						<span className="status-dot" aria-hidden="true" />
						{profile.role} — {profile.location}
					</p>
					<h1>{profile.name}</h1>
					<p className="hero-lead">
						Digital investigator focused on open-source intelligence. I find,
						verify and connect publicly available information, and I write
						the Python tools that make that work faster.
					</p>
					<div className="hero-actions">
						<a className="button button--primary" href="#projects">See projects</a>
						<a className="button" href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
					</div>
					<dl className="hero-facts">
						<div>
							<dt>Focus</dt>
							<dd>OSINT</dd>
						</div>
						<div>
							<dt>Public tools</dt>
							<dd>{String(projects.length).padStart(2, "0")}</dd>
						</div>
						<div>
							<dt>Languages</dt>
							<dd>Python · Lua</dd>
						</div>
					</dl>
				</section>

				<section className="section" id="about">
					<h2>About</h2>
					<div className="prose">
						<p>
							I&apos;m a digital investigator based in São Paulo, with a focus on
							OSINT: tracing usernames, emails, phone numbers, domains and IP
							addresses across public sources, and turning what I find into
							structured, documented intelligence.
						</p>
						<p>
							I also have a background in programming. I study software
							development and work mostly with Python and Lua on Linux, building
							automation and investigation tools, from a full OSINT and network
							recon panel to a port scanner and small security utilities.
						</p>
						<p>
							I learn by building: I prefer small, well-documented projects that
							solve a concrete problem.
						</p>
					</div>
				</section>

				<section className="section" id="focus">
					<h2>Focus</h2>
					<div className="focus-grid">
						{focusAreas.map((area, i) => (
							<div className="focus-card" key={area.title}>
								<span className="focus-index">{String(i + 1).padStart(2, "0")}</span>
								<h3>{area.title}</h3>
								<p>{area.description}</p>
							</div>
						))}
					</div>
				</section>

				<section className="section" id="projects">
					<h2>Projects</h2>
					<div className="project-list">
						{projects.map((project) => (
							<ProjectCard key={project.name} project={project} />
						))}
					</div>
					<p className="more-link">
						More on{" "}
						<a className="inline-link" href={contact.github} target="_blank" rel="noreferrer">
							GitHub ↗
						</a>
					</p>
				</section>

				<section className="section" id="stack">
					<h2>Stack</h2>
					<div className="stack-groups">
						{Object.entries(stack).map(([group, items]) => (
							<div className="stack-group" key={group}>
								<h3>{group}</h3>
								<ul className="tech-list">
									{items.map((item) => <li key={item}>{item}</li>)}
								</ul>
							</div>
						))}
					</div>
				</section>

				<section className="section" id="contact">
					<h2>Contact</h2>
					<p>Open to talking about investigations, OSINT or projects.</p>
					<ul className="contact-list">
						<li>
							<a href={`mailto:${contact.email}`}>
								<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
								{contact.email}
							</a>
						</li>
						<li>
							<a href={contact.github} target="_blank" rel="noreferrer">
								<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
								GitHub — {contact.githubUser}
							</a>
						</li>
					</ul>
				</section>
			</main>

			<footer className="footer">
				<span>© 2026 Custódio</span>
				<a href="#top">Back to top ↑</a>
			</footer>
		</div>
		</>
	);
}
