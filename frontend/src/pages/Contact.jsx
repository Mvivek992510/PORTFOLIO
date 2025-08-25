import React from 'react';


const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2>Contact Me</h2>
        <p>Feel free to reach out for collaborations or just a friendly hello! 👋</p>

        <div className="contact-content">
          {/* Left: Contact Info */}
          <div className="contact-info">
            <p><strong>Email:</strong>machhivivek17@gmail.com</p>
            <p><strong>Phone:</strong> +91 8866472502</p>
            <p><strong>Location:</strong> Gujarat, India</p>
          </div>

          {/* Right: Contact Form */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea rows="5" placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
