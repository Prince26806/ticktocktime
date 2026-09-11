import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <div>
          <p>WELCOME TO</p>
          <h1>Tick Tock Time</h1>
          <p>Your Time. Your Style. Your Story.</p>
        </div>
      </section>

      <section className="about-section">
        <h2>Time. Style. You.</h2>

        <p>
          At <strong>Tick Tock Time</strong>, we believe a watch is
          more than something that tells time — it is a reflection
          of your personality, style, and the moments that matter.
        </p>

        <p>
          Our goal is to bring stylish, reliable, and affordable
          watches to everyone. From elegant watches for special
          occasions to everyday timepieces and sporty designs,
          our collection is created for every lifestyle.
        </p>
      </section>

      <section className="story-section">

        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1524805444758-089113d48a6d"
            alt="Luxury watch"
          />
        </div>

        <div className="story-content">
          <p className="small-title">OUR STORY</p>

          <h2>Made for Every Moment</h2>

          <p>
            Tick Tock Time was created with a simple idea:
            everyone deserves a watch that looks great and
            feels right.
          </p>

          <p>
            We bring together classic designs, modern trends,
            and timeless elegance to create collections for
            Men, Women, and Kids.
          </p>
        </div>

      </section>

      <section className="why-section">

        <h2>Why Choose Us?</h2>

        <div className="why-grid">

          <div className="why-card">
            <span>⌚</span>
            <h3>Timeless Designs</h3>
            <p>
              Classic elegance combined with modern design.
            </p>
          </div>

          <div className="why-card">
            <span>💎</span>
            <h3>Quality You Can Trust</h3>
            <p>
              Reliable products with attention to quality.
            </p>
          </div>

          <div className="why-card">
            <span>👨‍👩‍👧</span>
            <h3>For Everyone</h3>
            <p>
              Collections designed for Men, Women and Kids.
            </p>
          </div>

          <div className="why-card">
            <span>🚚</span>
            <h3>Fast Delivery</h3>
            <p>
              Safe and reliable delivery to your doorstep.
            </p>
          </div>

        </div>

      </section>

      <section className="collections-section">

        <h2>Our Collections</h2>

        <div className="collection-grid">

          <div className="collection-card">
            <h3>Men</h3>
            <p>
              Bold and sophisticated watches designed
              for confidence and everyday style.
            </p>
          </div>

          <div className="collection-card">
            <h3>Women</h3>
            <p>
              Elegant and fashionable timepieces created
              to complement every look.
            </p>
          </div>

          <div className="collection-card">
            <h3>Kids</h3>
            <p>
              Fun, colorful and comfortable watches
              designed for young watch lovers.
            </p>
          </div>

        </div>

      </section>

      <section className="mission-section">

        <p>OUR MISSION</p>

        <h2>Make Every Moment Count.</h2>

        <p>
          We want to make quality watches accessible while
          helping people express their unique style through time.
        </p>

      </section>

    </div>
  );
}

export default About;