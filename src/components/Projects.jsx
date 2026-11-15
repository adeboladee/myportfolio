const Projects = () => {
	const projectsData = [
		{
			title: "SoroForge",
			description:
				"An open-source CLI scaffolding tool written in Go that generates modular Soroban Rust smart contract projects and testing environments.",
			image: "/placeholder-project.jpg", // Replace with an actual screenshot in your public folder
			link: "#",
		},
		{
			title: "Learn2Earn Life",
			description:
				"A 2D simulation game built in Python designed to simulate intensive 30-day coding trials, complete with team raids and project defenses.",
			image: "/placeholder-project.jpg",
			link: "#",
		},
		{
			title: "ASCII Art Web Server",
			description:
				"A collaborative web application developed alongside teammates to generate and serve ASCII art dynamically.",
			image: "/placeholder-project.jpg",
			link: "#",
		},
	];

	return (
		<section id="projects" className="projects">
			<h2 className="section-title">
				My <span>Projects</span>
			</h2>
			<div className="projects-grid">
				{projectsData.map((project, index) => (
					<div className="project-card" key={index}>
						<img src={project.image} alt={project.title} />
						<div className="project-info">
							<h4>{project.title}</h4>
							<p>{project.description}</p>
							<a
								href={project.link}
								className="btn small-btn"
								target="_blank"
								rel="noopener noreferrer"
							>
								View Project
							</a>
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default Projects;
