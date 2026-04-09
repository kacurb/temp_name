import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin, LogOut, Shield, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <MapPin size={22} strokeWidth={1.5} />
          <span>Wanderlust</span>
        </Link>

        <button className={styles.menuToggle} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`${styles.links} ${menuOpen ? styles.linksOpen : ''}`}>
          {user ? (
            <>
              <Link to="/map" className={styles.link} onClick={() => setMenuOpen(false)}>
                <MapPin size={16} /> Explore
              </Link>
              {isAdmin && (
                <Link to="/admin" className={styles.link} onClick={() => setMenuOpen(false)}>
                  <Shield size={16} /> Admin
                </Link>
              )}
              <div className={styles.userSection}>
                <span className={styles.userName}>
                  <User size={14} /> {user.name}
                </span>
                <button onClick={handleLogout} className={`btn btn-ghost ${styles.logoutBtn}`}>
                  <LogOut size={14} /> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className={`btn btn-ghost ${styles.link}`} onClick={() => setMenuOpen(false)}>
                Sign In
              </Link>
              <Link to="/register" className={`btn btn-primary ${styles.ctaBtn}`} onClick={() => setMenuOpen(false)}>
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
