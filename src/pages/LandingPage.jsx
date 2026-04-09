import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePlaces } from '../context/PlacesContext';
import WorldMap from '../components/WorldMap';
import { MapPin, Compass, Lock, Star, ArrowRight } from 'lucide-react';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  const { user, isSubscribed } = useAuth();
  const { places } = usePlaces();

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.mapBg}>
          <WorldMap places={places} blurred={true} interactive={false} />
        </div>

        <div className={styles.overlay}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Curated travel destinations</p>
            <h1 className={styles.title}>
              Discover the World's<br />
              <span className={styles.titleAccent}>Hidden Gems</span>
            </h1>
            <p className={styles.subtitle}>
              A hand-picked collection of extraordinary places — from serene temples to coastal villages,
              all mapped and ready for your next adventure.
            </p>

            <div className={styles.ctas}>
              {user && isSubscribed ? (
                <Link to="/map" className="btn btn-primary btn-large">
                  <Compass size={18} /> Explore the Map
                </Link>
              ) : user && !isSubscribed ? (
                <Link to="/subscribe" className="btn btn-primary btn-large">
                  <Lock size={18} /> Unlock Full Access
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary btn-large">
                    Get Started <ArrowRight size={18} />
                  </Link>
                  <Link to="/login" className="btn btn-secondary btn-large">
                    Sign In
                  </Link>
                </>
              )}
            </div>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>{places.length}+</span>
                <span className={styles.statLabel}>Places</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNumber}>
                  {[...new Set(places.map(p => p.country))].length}
                </span>
                <span className={styles.statLabel}>Countries</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNumber}>
                  {[...new Set(places.map(p => p.category))].length}
                </span>
                <span className={styles.statLabel}>Categories</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Why Wanderlust?</h2>
          <div className={styles.featureGrid}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}><MapPin size={24} /></div>
              <h3>Curated Pins</h3>
              <p>Every place is personally vetted and reviewed — no random listings, only genuine recommendations.</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}><Compass size={24} /></div>
              <h3>Interactive Map</h3>
              <p>Navigate the world visually with an elegant, responsive map that makes exploration a pleasure.</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}><Star size={24} /></div>
              <h3>Direct Links</h3>
              <p>One-click access to Instagram, Google Maps, Booking.com and Slowhop for each destination.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerInner}>
            <div className={styles.footerLogo}>
              <MapPin size={18} /> Wanderlust
            </div>
            <p className={styles.footerText}>
              &copy; {new Date().getFullYear()} Wanderlust Map. Crafted with care.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
