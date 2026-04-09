import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Crown, Check, MapPin, Compass, Star } from 'lucide-react';
import styles from './SubscribePage.module.css';

export default function SubscribePage() {
  const { user, subscribe, isSubscribed } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  if (isSubscribed) {
    navigate('/map');
    return null;
  }

  const handleSubscribe = () => {
    subscribe();
    navigate('/map');
  };

  const features = [
    { icon: <MapPin size={18} />, text: 'Access to all curated places on the map' },
    { icon: <Compass size={18} />, text: 'Interactive exploration with filters' },
    { icon: <Star size={18} />, text: 'Direct links to Instagram, Booking & more' },
    { icon: <Crown size={18} />, text: 'New destinations added regularly' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.badge}>
          <Crown size={16} /> Premium
        </div>

        <h1 className={styles.title}>Unlock the Full Map</h1>
        <p className={styles.subtitle}>
          Get unlimited access to all curated destinations with direct links and detailed information.
        </p>

        <div className={styles.priceSection}>
          <div className={styles.price}>
            <span className={styles.currency}>$</span>
            <span className={styles.amount}>9</span>
            <span className={styles.period}>/month</span>
          </div>
        </div>

        <ul className={styles.features}>
          {features.map((f, i) => (
            <li key={i} className={styles.featureItem}>
              <span className={styles.featureIcon}>{f.icon}</span>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>

        <button onClick={handleSubscribe} className={`btn btn-primary btn-large ${styles.subscribeBtn}`}>
          <Crown size={18} /> Activate Subscription
        </button>

        <p className={styles.note}>
          Demo mode — no actual payment required. Click to activate instantly.
        </p>
      </div>
    </div>
  );
}
