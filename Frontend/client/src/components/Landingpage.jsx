import React from "react";
import "../styles/Landingpage.css";
import {
  FiFilm,
  FiUser,
  FiLogOut,
  FiPlay,
  FiClock,
  FiCalendar,
  FiStar,
  FiMonitor,
  FiZap,
  FiSmartphone,
  FiCreditCard,
  FiGift,
  FiShield,
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiYoutube,
} from "react-icons/fi";

const HERO_BG =
  "https://images.unsplash.com/photo-1517601644331-1b8d3b5d5f90?auto=format&fit=crop&w=1400&q=80";

const movies = [
  {
    title: "DUNE: PART TWO",
    genre: "Sci-Fi / Adventure",
    rating: 8.9,
    duration: "2h 46m",
    releaseDate: "2024",
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&h=900&fit=crop",
  },
  {
    title: "OPPENHEIMER",
    genre: "Drama / Biography",
    rating: 8.5,
    duration: "3h 0m",
    releaseDate: "2023",
    image:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&h=900&fit=crop",
  },
  {
    title: "INTERSTELLAR",
    genre: "Sci-Fi / Drama",
    rating: 9.2,
    duration: "2h 49m",
    releaseDate: "2014",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&h=900&fit=crop",
  },
  {
    title: "THE BATMAN",
    genre: "Action / Crime",
    rating: 8.1,
    duration: "2h 56m",
    releaseDate: "2022",
    image:
      "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=600&h=900&fit=crop",
  },
];

const features = [
  {
    icon: FiMonitor,
    title: "Premium Seating",
    description:
      "Choose your perfect seat with our interactive seat map and comfy options.",
  },
  {
    icon: FiZap,
    title: "Instant Booking",
    description:
      "Book your tickets in seconds with our lightning-fast booking system.",
  },
  {
    icon: FiSmartphone,
    title: "Mobile Tickets",
    description: "Get your tickets on your phone. Just scan and enter.",
  },
  {
    icon: FiCreditCard,
    title: "Secure Payments",
    description: "Multiple payment options with bank-level security.",
  },
  {
    icon: FiGift,
    title: "Exclusive Rewards",
    description:
      "Earn points on every booking and redeem for free tickets and snacks.",
  },
  {
    icon: FiShield,
    title: "Guaranteed Entry",
    description: "Instant confirmation. No overbooking. Your seat is safe.",
  },
];

const Navbar = () => (
  <nav className="nav" aria-label="Main navigation">
    <div className="container nav-inner">
      <div className="brand">
        <div className="logo" aria-hidden>
          <button className="btn primary"onClick={()=>{navigate("/login")}}>Login</button>
          <FiFilm size={18} />
        </div>
        <div className="title">
          CINE<span className="accent">BOOK</span>
        </div>
      </div>

      <div className="nav-links">
        <a href="#movies">Movies</a>
        <a href="#features">Features</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="nav-actions">
        <button className="btn ghost">
          <FiUser size={16} /> Login
        </button>
        <button className="btn">
          <FiLogOut size={16} /> Logout
        </button>
      </div>
    </div>
  </nav>
);

const HeroSection = () => (
  <section
    className="hero"
    role="banner"
    style={{ backgroundImage: `url(${HERO_BG})` }}
  >
    <div className="hero-bg" />
    <div className="hero-overlay" />

    <div className="container hero-content">
      <div className="badge">
        <span className="pulse" /> Now Streaming Latest Blockbusters
      </div>

      <h1 className="h1">
        YOUR <span className="gradient">CINEMA</span>
        <br />
        EXPERIENCE
      </h1>

      <p className="lead">
        Book your favorite movies in seconds. Premium seats, exclusive
        screenings, and unforgettable moments await you at CineBook.
      </p>

      <div className="hero-ctas">
        <button className="btn primary" onClick={() => alert("Book Tickets")}>
          <FiFilm size={16} /> Book Tickets Now
        </button>
        <button className="btn ghost" onClick={() => alert("Watch Trailers")}>
          <FiPlay size={16} /> Watch Trailers
        </button>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="num">500+</div>
          <div className="label">Movies</div>
        </div>
        <div className="stat">
          <div className="num">50K+</div>
          <div className="label">Happy Users</div>
        </div>
        <div className="stat">
          <div className="num">100+</div>
          <div className="label">Theaters</div>
        </div>
      </div>
    </div>
  </section>
);

const MovieCard = ({ title, genre, rating, duration, releaseDate, image }) => (
  <article className="card" aria-label={title}>
    <div className="poster">
      <img src={image} alt={title} loading="lazy" decoding="async" />
      <div className="rating-badge">
        <FiStar size={14} /> <strong className="rating-number">{rating}</strong>
      </div>
    </div>
    <div className="meta">
      <div className="genre">{genre}</div>
      <h3 className="title">{title}</h3>
      <div className="info">
        <div className="info-item">
          <FiClock size={14} />
          <span>{duration}</span>
        </div>
        <div className="info-item">
          <FiCalendar size={14} />
          <span>{releaseDate}</span>
        </div>
      </div>
      <button className="book" onClick={() => alert(`Booking for ${title}`)}>
        Book Now
      </button>
    </div>
  </article>
);

const FeaturedMovies = () => (
  <section id="movies" className="section">
    <div className="container">
      <div className="heading">
        <div className="kicker">Now Showing</div>
        <h2>
          FEATURED <span className="gradient">MOVIES</span>
        </h2>
        <p className="sub">
          Discover the latest blockbusters and timeless classics. Book your
          seats for an unforgettable cinema experience.
        </p>
      </div>

      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.title} {...m} />
        ))}
      </div>
    </div>
  </section>
);

const Features = () => (
  <section id="features" className="section">
    <div className="container">
      <div className="heading">
        <div className="kicker">Why Choose Us</div>
        <h2>
          THE <span className="gradient">CINEBOOK</span> DIFFERENCE
        </h2>
        <p className="sub">
          We're not just another booking platform. We're your gateway to premium
          cinema experiences.
        </p>
      </div>

      <div className="features-grid">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="feature">
            <div className="icon">
              <Icon size={20} />
            </div>
            <h3 className="feature-title">{title}</h3>
            <p className="feature-desc">{description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <div className="logo-row">
            <div className="logo" style={{ width: 44, height: 44 }}>
              <FiFilm size={18} />
            </div>
            <div style={{ fontWeight: 800 }}>
              CINE<span className="accent">BOOK</span>
            </div>
          </div>
          <p className="sub" style={{ marginTop: 8 }}>
            Your premier destination for movie ticket booking. Experience cinema
            like never before.
          </p>
          <div className="socials">
            <a href="#" aria-label="Facebook">
              <FiFacebook size={16} />
            </a>
            <a href="#" aria-label="Twitter">
              <FiTwitter size={16} />
            </a>
            <a href="#" aria-label="Instagram">
              <FiInstagram size={16} />
            </a>
            <a href="#" aria-label="YouTube">
              <FiYoutube size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">QUICK LINKS</h4>
          <div className="links">
            <a href="#">Now Showing</a>
            <a href="#">Coming Soon</a>
            <a href="#">Theaters</a>
            <a href="#">Special Offers</a>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">SUPPORT</h4>
          <div className="links">
            <a href="#">Help Center</a>
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Refund Policy</a>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">CONTACT US</h4>
          <div className="contact">
            <div>support@cinebook.com</div>
            <div>+1 (555) 123-4567</div>
            <div>
              123 Cinema Street
              <br />
              Hollywood, CA 90028
            </div>
          </div>
        </div>
      </div>

      <div className="small">© 2025 CineBook. All rights reserved</div>
    </div>
  </footer>
);

export default function Landingpage() {
  return (
    <div className="app-root">
      <Navbar />
      <main id="main">
        <HeroSection />
        <FeaturedMovies />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
