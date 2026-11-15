// If you have a profile image in your assets folder, you can import it like this:
// import profileImg from '../assets/profile.jpg';

const Hero = () => {
	return (
		<section id="home" className="hero">
			<div className="hero-content">
				<h1>
					Hi, I'm <span className="highlight">ADEBOLA SHODE</span>
				</h1>
				<h3>Software Developer</h3>
				<p>
					I specialize in building full-stack web applications, smart
					contracts, and open-source developer tooling.
				</p>

				<div className="hero-buttons">
					<a href="#projects" className="btn primary-btn">
						View My Work
					</a>
					<a href="#contact" className="btn secondary-btn">
						Contact Me
					</a>
				</div>
			</div>

			<div className="hero-image">
				{/* Replace the src with {profileImg} if you imported it above */}
				<img src="/placeholder.jpg" alt="David Olanrewaju" />
			</div>
		</section>
	);
};

export default Hero;
