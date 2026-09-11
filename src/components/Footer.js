import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-box">
          <h2>Tick Tock Time</h2>
          <p>
            Timeless style, modern design. Discover watches
            that make every moment special.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/collection">Collection</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Categories */}
        <div className="footer-box">
          <h3>Categories</h3>
          <a href="/men">Men's Watches</a>
          <a href="/women">Women's Watches</a>
          <a href="/kids">Kids' Watches</a>
          <a href="/new-arrivals">New Arrivals</a>
        </div>

        {/* Contact */}
        <div className="footer-box">
          <h3>Contact Us</h3>
          <p>📍 Surat, Gujarat</p>
          <p>📞 +91 xxxxx 43210</p>
          <p>✉️ support@ticktocktime.com</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 Tick Tock Time. All Rights Reserved.</p>

        <div className="social-links">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
        </div>
      </div>

    </footer>
  );
}

export default Footer;