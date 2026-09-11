import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      {/* Hero Section */}

      <section className="contact-hero">

        <div className="contact-hero-content">

          <p>GET IN TOUCH</p>

          <h1>Contact Us</h1>

          <span>
            We're here to help you with every moment.
          </span>

        </div>

      </section>


      {/* Contact Information */}

      <section className="contact-info-section">

        <div className="contact-heading">

          <p>CONTACT TICK TOCK TIME</p>

          <h2>We'd Love To Hear From You</h2>

          <span>
            Have a question about our watches, orders, delivery,
            or anything else? Our team is ready to help.
          </span>

        </div>


        <div className="contact-info-grid">

          <div className="contact-card">

            <div className="contact-icon">
              📍
            </div>

            <h3>Visit Us</h3>

            <p>
              Tick Tock Time Store
              <br />
              Surat, Gujarat
              <br />
              India
            </p>

          </div>


          <div className="contact-card">

            <div className="contact-icon">
              📞
            </div>

            <h3>Call Us</h3>

            <p>
              +91 98765 43210
              <br />
              +91 98765 12345
            </p>

          </div>


          <div className="contact-card">

            <div className="contact-icon">
              ✉️
            </div>

            <h3>Email Us</h3>

            <p>
              support@ticktocktime.com
              <br />
              info@ticktocktime.com
            </p>

          </div>


          <div className="contact-card">

            <div className="contact-icon">
              🕐
            </div>

            <h3>Opening Hours</h3>

            <p>
              Monday - Saturday
              <br />
              10:00 AM - 8:00 PM
            </p>

          </div>

        </div>

      </section>


      {/* Contact Form */}

      <section className="contact-form-section">

        <div className="form-container">

          <div className="form-text">

            <p>HAVE A QUESTION?</p>

            <h2>Let's Talk</h2>

            <span>
              Fill out the form and our team will get back
              to you as soon as possible.
            </span>

          </div>


          <form className="contact-form">

            <div className="form-row">

              <div className="form-group">

                <label>
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                />

              </div>


              <div className="form-group">

                <label>
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                />

              </div>

            </div>


            <div className="form-group">

              <label>
                Subject
              </label>

              <input
                type="text"
                placeholder="What can we help you with?"
              />

            </div>


            <div className="form-group">

              <label>
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Write your message..."
              ></textarea>

            </div>


            <button
              type="submit"
              className="send-btn"
            >
              Send Message →
            </button>

          </form>

        </div>

      </section>


      {/* FAQ */}

      <section className="contact-faq">

        <p>NEED HELP?</p>

        <h2>Frequently Asked Questions</h2>


        <div className="faq-container">

          <details>

            <summary>
              How can I track my order?
            </summary>

            <p>
              Once your order has been shipped, you will
              receive a tracking number through your email.
            </p>

          </details>


          <details>

            <summary>
              How long does delivery take?
            </summary>

            <p>
              Orders are generally delivered within
              3-7 business days depending on your location.
            </p>

          </details>


          <details>

            <summary>
              Can I return my watch?
            </summary>

            <p>
              Yes. Please contact our support team for
              information about returns and exchanges.
            </p>

          </details>


          <details>

            <summary>
              How can I contact customer support?
            </summary>

            <p>
              You can contact us by phone or email.
              Our support team will be happy to help you.
            </p>

          </details>

        </div>

      </section>

    </div>
  );
}

export default Contact;