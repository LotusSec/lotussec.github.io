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
					<p>
						Open to talking about investigations, OSINT or projects. Send me an
						email at{" "}
						<a className="inline-link" href={`mailto:${contact.email}`}>
							{contact.email}
						</a>
						.
					</p>
					<div className="contact-links">
						<a href={`mailto:${contact.email}`}>Email ↗</a>
						<a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
					</div>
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
