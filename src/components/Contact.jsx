function Contact() {
  return (
    <section id="contact" className="contact">

      <h2>Contact Us</h2>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Titan Fitness</h3>

          <p>📍 MG Road, Vijayawada, Andhra Pradesh</p>

          <p>📞 +91 98765 43210</p>

          <p>📧 titanfitness@gmail.com</p>

          <p>🕒 Mon - Sat : 6 AM - 10 PM</p>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;