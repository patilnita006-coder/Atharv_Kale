
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Gallery.css";

const galleryData = [
  
  {
    name: "Wedding",
    subtitle: "Beautiful Wedding Stories",
    cover: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000",
    albums: [
      {
        name: "Nita & Sumit",
        cover: "/images/wedding/wedding1.jpg",
        photos: [
          "/images/wedding/wedding1.jpg",
          "/images/wedding/wedding2.jpg",
          "/images/wedding/wedding3.jpg",
          "/images/wedding/wedding4.jpg"
        ]
      },
      {
        name: "Sneha & Akash",
        cover: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=900",
        photos: [
          "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=1200"
        ]
      }
    ]
  },

  
  {
    name: "Pre-Wedding",
    subtitle: "Romantic Love Stories",
    cover: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=1000",
    albums: [
      {
        name: "Priya & Rahul",
        cover: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=900",
        photos: [
          "https://images.unsplash.com/photo-1529636798458-92182e662485?w=1200"
        ]
      }
    ]
  },
  {
    name: "Family",
    subtitle: "Memories With Loved Ones",
    cover: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1000",
    albums: [
      {
        name: "Patil Family",
        cover: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900",
        photos: [
          "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200"
        ]
      }
    ]
  },


{
  name: "Maternity",
  subtitle: "Beautiful Motherhood Memories",
  cover: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1000",
  albums: []
},
{
  name: "Baby Shoot",
  subtitle: "Little Moments, Big Memories",
  cover: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1000",
  albums: []
},
{
  name: "Haldi",
  subtitle: "Colors of Celebration",
  cover: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1000",
  albums: []
},
{
  name: "Engagement",
  subtitle: "A Promise of Forever",
  cover: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=1000",
  albums: []
},
{
    name: "Other Photos",
    subtitle: "Special Moments",
    cover: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000",
    albums: [
      {
        name: "Special Moments",
        cover: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900",
        photos: [
          "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200"
        ]
      }
    ]
  }
];

const privateCategories = [
  "Wedding",
  "Pre-Wedding",
  "Engagement",
  "Haldi",
  "Maternity",
  "Baby Shoot",
  "Family",
  "Other Photos"
];

const privateAlbums = {
  "Wedding": [
    {
      name: "Nita & Sumit",
      photos: [
        "/images/wedding/wedding1.jpg",
        "/images/wedding/wedding2.jpg",
        "/images/wedding/wedding3.jpg",
        "/images/wedding/wedding4.jpg"
      ]
    }
  ],
  "Pre-Wedding": [
    {
      name: "Priya & Rahul",
      photos: [
        "https://images.unsplash.com/photo-1529636798458-92182e662485?w=1200"
      ]
    }
  ],
  "Engagement": [],
  "Haldi": [],
  "Maternity": [],
  "Baby Shoot": [],
  "Family": [],
  "Other Photos": []
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [clientCode, setClientCode] = useState("");
  const [clientUnlocked, setClientUnlocked] = useState(false);
  const [selectedPrivateCategory, setSelectedPrivateCategory] = useState(null);
const [selectedPrivateAlbum, setSelectedPrivateAlbum] = useState(null);
  return (
    <main className="ak-gallery">

      <nav className="gallery-navbar">
        <Link to="/" className="gallery-brand">
          <span>AK</span>
          <div>
            <strong>ATHARV KALE</strong>
            <small>PHOTOGRAPHY & FILMS</small>
          </div>
        </Link>
        <Link to="/" className="gallery-home-link">
          BACK TO HOME ↗
        </Link>
      </nav>

      <section className="gallery-hero">
        <span>THE ART OF STORYTELLING</span>
        <h1>Our <i>Stories</i></h1>
        <p>Every photograph holds a beautiful memory.</p>
      </section>

      {/* CATEGORY CARDS */}

      {!activeCategory && (
        <section className="gallery-content">
          <div className="category-grid">
            {galleryData.map((category) => (
              <article
                className="category-card"
                key={category.name}
                onClick={() => setActiveCategory(category)}
              >
                <img src={category.cover} alt={category.name} />
                <div className="category-overlay">
                  <span>EXPLORE COLLECTION</span>
                  <h2>{category.name}</h2>
                  <p>{category.subtitle}</p>
                  <b>VIEW ALBUMS ↗</b>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ALBUM FOLDERS */}

      {activeCategory && !selectedAlbum && (
        <section className="gallery-content">

          <button
            className="gallery-back"
            onClick={() => setActiveCategory(null)}
          >
            ← ALL CATEGORIES
          </button>

          <div className="gallery-album-heading">
            <span>OUR COLLECTION</span>
            <h2>{activeCategory.name}</h2>
          </div>

          <div className="category-grid">
            {activeCategory.albums.map((album) => (
              <article
                className="category-card"
                key={album.name}
                onClick={() => setSelectedAlbum(album)}
              >
                <img src={album.cover} alt={album.name} />
                <div className="category-overlay">
                  <span>PHOTO ALBUM</span>
                  <h2>{album.name}</h2>
                  <b>OPEN ALBUM ↗</b>
                </div>
              </article>
            ))}
          </div>

        </section>
      )}

      {/* COUPLE PHOTOS */}

      {selectedAlbum && (
        <section className="gallery-content">

          <button
            className="gallery-back"
            onClick={() => setSelectedAlbum(null)}
          >
            ← BACK TO ALBUMS
          </button>

          <div className="gallery-album-heading">
            <span>{activeCategory.name}</span>
            <h2>{selectedAlbum.name}</h2>
            <p>Every moment, a memory forever.</p>
          </div>

          <div className="photo-grid">
            {selectedAlbum.photos.map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt={selectedAlbum.name}
                onClick={() => setSelectedPhoto(photo)}
              />
            ))}
          </div>

        </section>
      )}

      {/* CINEMATIC VIDEO GALLERY */}

      {!activeCategory && (
        <section className="cinematic-gallery">
          <div className="cinematic-heading">
            <span>BEHIND EVERY BEAUTIFUL STORY</span>
            <h2>Cinematic <i>Films</i></h2>
            <p>Relive every emotion through our cinematic films.</p>
          </div>

          <div className="cinematic-grid">
            <div
             className="cinematic-card"
             onClick={() => setSelectedVideo("Wedding Films")}
              >
              <div className="cinematic-placeholder">
                <span className="play-icon">▶</span>
                <span className="video-label">COMING SOON</span>
              </div>
              <h3>Wedding Films</h3>
              <p>Beautiful moments, captured forever.</p>
            </div>

              <div
             className="cinematic-card"
            onClick={() => setSelectedVideo("Pre-Wedding Films")}
              >   
              <div className="cinematic-placeholder">
                <span className="play-icon">▶</span>
                <span className="video-label">COMING SOON</span>
              </div>
              <h3>Pre-Wedding Films</h3>
              <p>Two hearts, one beautiful story.</p>
            </div>

            <div
            className="cinematic-card"
            onClick={() => setSelectedVideo("Event Highlights")}
            >
              <div className="cinematic-placeholder">
                <span className="play-icon">▶</span>
                <span className="video-label">COMING SOON</span>
              </div>
              <h3>Event Highlights</h3>
              <p>Every celebration deserves a film.</p>
            </div>
          </div>
        </section>
      )}

      {/* PRIVATE CLIENT GALLERY */}

      <section className="private-gallery">
        <div className="private-heading">
          <span>EXCLUSIVE CLIENT ACCESS</span>
          <h2>Private <i>Memories</i></h2>
          <p>Your special moments, محفوظ and private.</p>
        </div>

        <div className="private-access-box">
          <div className="private-lock">🔒</div>
          <h3>Client Album Access</h3>
          <p>Enter your unique access code to view your album.</p>

          <input
            type="text"
            placeholder="Enter Your Access Code"
            value={clientCode}
            onChange={(e) => setClientCode(e.target.value)}
          />

          <button
            onClick={() => setClientUnlocked(clientCode === "AK2026")}
          >
            ACCESS MY ALBUM ↗
          </button>

          {clientUnlocked && (
            <p className="private-success">
              Welcome! Your private album section is ready.
            </p>
          )}
        </div>

        
{clientUnlocked && (
  <div className="private-folder-system">

    {/* MAIN FOLDER */}
    {!selectedPrivateCategory && (
      <div>
        <button className="private-main-folder">
          📁 MY PRIVATE GALLERY
        </button>

        <div className="private-folder-grid">
          {privateCategories.map((category) => (
            <div
              className="private-folder-card"
              key={category}
              onClick={() => setSelectedPrivateCategory(category)}
            >
              <span>📁</span>
              <h3>{category}</h3>
              <small>OPEN FOLDER ↗</small>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* CATEGORY FOLDER */}
    {selectedPrivateCategory && !selectedPrivateAlbum && (
      <div>
        <button
          className="private-back-button"
          onClick={() => setSelectedPrivateCategory(null)}
        >
          ← MAIN FOLDER
        </button>

        <h2>{selectedPrivateCategory}</h2>

        <div className="private-folder-grid">
          {(privateAlbums[selectedPrivateCategory] || []).map((album) => (
            <div
              className="private-folder-card"
              key={album.name}
              onClick={() => setSelectedPrivateAlbum(album)}
            >
              <span>📁</span>
              <h3>{album.name}</h3>
              <small>OPEN ALBUM ↗</small>
            </div>
          ))}
        </div>

        {(privateAlbums[selectedPrivateCategory] || []).length === 0 && (
          <p>No albums available yet.</p>
        )}
      </div>
    )}

    {/* COUPLE ALBUM PHOTOS */}
    {selectedPrivateAlbum && (
      <div>
        <button
          className="private-back-button"
          onClick={() => setSelectedPrivateAlbum(null)}
        >
          ← BACK TO CATEGORIES
        </button>

        <h2>{selectedPrivateAlbum.name}</h2>

        <div className="private-photo-grid">
          {selectedPrivateAlbum.photos.map((photo, index) => (
            <div key={index}>
              <img src={photo} alt={selectedPrivateAlbum.name} />
              <a href={photo} download>
                DOWNLOAD PHOTO ↓
              </a>
            </div>
          ))}
        </div>
      </div>
    )}

  </div>
)}

      </section>

      <footer className="gallery-footer">
        <h2>AK PHOTO STUDIO</h2>
        <p>Capturing Memories. Creating Stories.</p>
        <Link to="/">RETURN TO HOME ↗</Link>
      </footer>

      {selectedVideo && (
        <div
          className="video-popup-overlay"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="video-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="video-popup-close"
              onClick={() => setSelectedVideo(null)}
            >
              ×
            </button>

            <span>AK PHOTO STUDIO</span>
            <h2>{selectedVideo}</h2>
            <div className="video-coming-soon">
              <span>▶</span>
              <p>VIDEO COMING SOON</p>
            </div>
            <p>Our cinematic stories will be available here soon.</p>
          </div>
        </div>
      )}

      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedPhoto(null)}
        >
          <button className="gallery-close">×</button>
          <img src={selectedPhoto} alt="Selected photo" />
        </div>
      )}

    </main>
  );
}
