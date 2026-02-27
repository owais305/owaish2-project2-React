import React from "react";
import './Contact.css'
export const Contact = () => {
    return (
        <>
            <section className="contact" id="contact">
                <h2 className="section-title">Get In Touch</h2>
                <p className="section-subtitle">
                    Feel free to reach out for collaborations or just a friendly hello 👋
                </p>

                <div className="contact-container">
                    <div className="contact-info">
                        <div className="info-box">
                            <i className="fas fa-envelope"></i>
                            <h3>Email</h3>
                            <p>ansariowais903@gmail.com</p>
                        </div>

                        <div className="info-box">
                            <i className="fas fa-phone"></i>
                            <h3>Phone</h3>
                            <p>+91 8849552603</p>
                        </div>

                        <div className="info-box">
                            <i className="fas fa-map-marker-alt"></i>
                            <h3>Location</h3>
                            <p>Gujarat, India</p>
                        </div>
                    </div>

                    <form className="contact-form">
                        <div className="input-group">
                            <input type="text" placeholder="Your Name" required />
                            <input type="email" placeholder="Your Email" required />
                        </div>

                        <input type="text" placeholder="Subject" required />
                        <textarea
                            placeholder="Your Message"
                            rows="5"
                            required
                        ></textarea>

                        <button type="submit" className="btn">
                            Send Message
                        </button>
                    </form>
                </div>
            </section>
        </>
    );
};