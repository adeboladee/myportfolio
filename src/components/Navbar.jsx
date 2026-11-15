import { useState } from "react";

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen);
	};

	const closeMenu = () => {
		setIsMenuOpen(false);
	};

	return (
		<header className="header">
			<nav className="navbar">
				{/* Logo */}
				<div className="logo">
					<a href="#home" onClick={closeMenu}>
						DEE<span>.</span>
					</a>
				</div>

				{/* Navigation Links */}
				<ul className={`nav-links ${isMenuOpen ? "active" : ""}`}>
					<li>
						<a href="#home" onClick={closeMenu}>
							Home
						</a>
					</li>
					<li>
						<a href="#about" onClick={closeMenu}>
							About
						</a>
					</li>
					<li>
						<a href="#skills" onClick={closeMenu}>
							Skills
						</a>
					</li>
					<li>
						<a href="#projects" onClick={closeMenu}>
							Projects
						</a>
					</li>
					<li>
						<a href="#contact" onClick={closeMenu}>
							Contact
						</a>
					</li>
				</ul>

				{/* Mobile Menu Toggle */}
				<div className="menu-toggle" onClick={toggleMenu}>
					<i
						className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}
					></i>
				</div>
			</nav>
		</header>
	);
};

export default Navbar;
