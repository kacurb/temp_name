import { MapPin, ExternalLink, Camera, Navigation } from 'lucide-react';
import styles from './PlacePopup.module.css';

export default function PlacePopup({ place }) {
  return (
    <div className={styles.popup}>
      {place.image && (
        <div className={styles.imageWrap}>
          <img src={place.image} alt={place.name} className={styles.image} />
          <span className={styles.category}>{place.category}</span>
        </div>
      )}
      <div className={styles.content}>
        <h3 className={styles.title}>{place.name}</h3>
        <p className={styles.location}>
          <MapPin size={13} /> {place.city}, {place.country}
        </p>
        <p className={styles.description}>{place.description}</p>

        <div className={styles.links}>
          {place.links?.googleMaps && (
            <a href={place.links.googleMaps} target="_blank" rel="noopener noreferrer" className={styles.linkBtn} title="Google Maps">
              <Navigation size={14} />
              <span>Maps</span>
            </a>
          )}
          {place.links?.instagram && (
            <a href={place.links.instagram} target="_blank" rel="noopener noreferrer" className={styles.linkBtn} title="Instagram">
              <Camera size={14} />
              <span>Insta</span>
            </a>
          )}
          {place.links?.booking && (
            <a href={place.links.booking} target="_blank" rel="noopener noreferrer" className={styles.linkBtn} title="Booking.com">
              <ExternalLink size={14} />
              <span>Book</span>
            </a>
          )}
          {place.links?.slowhop && (
            <a href={place.links.slowhop} target="_blank" rel="noopener noreferrer" className={styles.linkBtn} title="Slowhop">
              <ExternalLink size={14} />
              <span>Slowhop</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
