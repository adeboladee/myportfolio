const Contact = () => {
	const handleSubmit = (e) => {
		e.preventDefault();
		alert(
			"Message feature coming soon! You can hook this up to EmailJS or Formspree.",
		);
	};

	return (
		<section id="contact" className="contact">
			<h2 className="section-title">
				Contact <span>Me</span>
			</h2>
			<form className="contact-form" onSubmit={handleSubmit}>
				<input type="text" placeholder="Your Name" required />
				<input type="email" placeholder="Your Email" required />
				<textarea
					placeholder="Your Message"
					rows="6"
					required
				></textarea>
				<button type="submit" className="btn primary-btn">
					Send Message
				</button>
			</form>
		</section>
	);
};

export default Contact;
