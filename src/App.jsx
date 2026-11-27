
import { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Gallery from "./Gallery";

const photos = [
  {
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
    title: "Wedding Stories",
    category: "WEDDING"
  },
  {
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900",
    title: "Beautiful Moments",
    category: "PRE WEDDING"
  },
  {
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900",
    title: "Forever Together",
    category: "CELEBRATIONS"
  }
];

function HomePage() {
  const [message, setMessage] = useState("Connecting...");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Backend Connection Failed"));
  }, []);

  return (
    <div className="ak-site">

      {/* NAVBAR */}
      <header className="ak-navbar">
        <a href="/" className="ak-logo">
          <span>AK</span>
          <div>
            <strong>ATHARV KALE</strong>
            <small>PHOTOGRAPHY & FILMS</small>
          </div>
        </a>

        <nav className="ak-nav">
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#services">SERVICES</a>
          <Link to="/gallery">GALLERY</Link>
          <a href="#contact">CONTACT</a>
        </nav>

        <a href="#contact" className="ak-nav-btn">
          BOOK YOUR DATE ↗
        </a>
      </header>

      {/* HERO */}
      <section className="ak-hero" id="home">
        <div className="ak-hero-overlay"></div>

        <div className="ak-hero-content">
          <p className="ak-eyebrow">
            ✦ WEDDING PHOTOGRAPHY & CINEMATOGRAPHY ✦
          </p>

          <h1>
            Every Love Story
            <br />
            <em>Deserves To Be</em>
            <br />
            Remembered.
          </h1>

          <p className="ak-hero-description">
            We capture the emotions, the beautiful moments
            and the stories that last forever.
          </p>

          <div className="ak-hero-buttons">
            <Link to="/gallery" className="ak-gold-btn">
              EXPLORE OUR WORK ↗
            </Link>

            <a href="#about" className="ak-outline-btn">
              DISCOVER OUR STORY
            </a>
          </div>
        </div>

        <div className="ak-hero-bottom">
          <span>PUNE · MAHARASHTRA</span>
          <span>CREATING MEMORIES SINCE FOREVER</span>
          <span>01 — 04</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="ak-intro" id="about">
        <p className="ak-section-label">WELCOME TO AK PHOTO STUDIO</p>

        <h2>
          More Than Pictures.
          <br />
          <em>Memories That Last Forever.</em>
        </h2>

        <p>
          Every photograph tells a story. We believe in capturing
          genuine emotions, beautiful celebrations and unforgettable
          moments through our lens.
        </p>
      </section>

      {/* SERVICES */}
      <section className="ak-services" id="services">
        <div className="ak-section-heading">
          <div>
            <p className="ak-section-label">WHAT WE DO</p>
            <h2>Our <em>Services</em></h2>
          </div>
          <p>Beautifully capturing every chapter of your story.</p>
        </div>

        <div className="ak-service-grid">
          <div className="ak-service">
            <span>01</span>
            <h3>Wedding Photography</h3>
            <p>Capturing every emotion of your special day.</p>
          </div>

          <div className="ak-service">
            <span>02</span>
            <h3>Pre-Wedding</h3>
            <p>Your love story, captured beautifully.</p>
          </div>

          <div className="ak-service">
            <span>03</span>
            <h3>Cinematic Films</h3>
            <p>Turning your memories into timeless films.</p>
          </div>

          <div className="ak-service">
            <span>04</span>
            <h3>Premium Albums</h3>
            <p>Preserving your memories for generations.</p>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="ak-gallery" id="gallery">
        <div className="ak-section-heading">
          <div>
            <p className="ak-section-label">A COLLECTION OF MEMORIES</p>
            <h2>Our <em>Stories</em></h2>
          </div>

          <Link to="/gallery" className="ak-text-link">
            VIEW ALL PHOTOS ↗
          </Link>
        </div>

        <div className="ak-photo-grid">
          {photos.map((photo, index) => (
            <div className="ak-photo-card" key={index}>
              <img src={photo.image} alt={photo.title} />
              <div className="ak-photo-info">
                <span>{photo.category}</span>
                <h3>{photo.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="ak-contact" id="contact">
        <p className="ak-section-label">LET'S MAKE MEMORIES</p>

        <h2>
          Your Story.
          <br />
          <em>Our Camera.</em>
        </h2>

        <p>Let's create something beautiful together.</p>

        <a href="mailto:hello@akphotostudio.com" className="ak-gold-btn">
          GET IN TOUCH ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer className="ak-footer">
        <div className="ak-footer-brand">
          <strong>AK PHOTO STUDIO</strong>
          <p>Professional Wedding Photography & Cinematography</p>
        </div>

        <p>© 2026 AK Photo Studio. All Rights Reserved.</p>

        <small className="ak-backend-status">
          Backend: {message}
        </small>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
