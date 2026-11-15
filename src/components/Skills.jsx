const Skills = () => {
	const skillsData = [
		{ name: "Go", icon: "fas fa-server" },
		{ name: "Rust", icon: "fas fa-cog" },
		{ name: "Python", icon: "fab fa-python" },
		{ name: "TypeScript", icon: "fab fa-js" },
		{ name: "React", icon: "fab fa-react" },
		{ name: "Next.js", icon: "fas fa-layer-group" },
		{ name: "Tailwind CSS", icon: "fab fa-css3-alt" },
		{ name: "Git & CLI", icon: "fas fa-terminal" },
	];

	return (
		<section id="skills" className="skills">
			<h2 className="section-title">
				My <span>Skills</span>
			</h2>
			<div className="skills-container">
				{skillsData.map((skill, index) => (
					<div className="skill-box" key={index}>
						<i className={skill.icon}></i>
						<span>{skill.name}</span>
					</div>
				))}
			</div>
		</section>
	);
};

export default Skills;
