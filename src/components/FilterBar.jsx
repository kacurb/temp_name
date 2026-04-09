import { Search, MapPin, Globe } from 'lucide-react';
import { usePlaces } from '../context/PlacesContext';
import { categories } from '../data/places';
import styles from './FilterBar.module.css';

export default function FilterBar({
  selectedCountry,
  setSelectedCountry,
  selectedCity,
  setSelectedCity,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
}) {
  const { countries, getCities } = usePlaces();
  const cities = getCities(selectedCountry);

  return (
    <div className={styles.bar}>
      <div className={styles.searchWrap}>
        <Search size={16} className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search places..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className={`input ${styles.searchInput}`}
        />
      </div>

      <div className={styles.filters}>
        <div className={styles.selectWrap}>
          <Globe size={14} className={styles.selectIcon} />
          <select
            value={selectedCountry}
            onChange={e => {
              setSelectedCountry(e.target.value);
              setSelectedCity('');
            }}
            className={`input ${styles.select}`}
          >
            <option value="">All Countries</option>
            {countries.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className={styles.selectWrap}>
          <MapPin size={14} className={styles.selectIcon} />
          <select
            value={selectedCity}
            onChange={e => setSelectedCity(e.target.value)}
            className={`input ${styles.select}`}
          >
            <option value="">All Cities</option>
            {cities.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.categories}>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`${styles.catBtn} ${selectedCategory === cat.id ? styles.catBtnActive : ''}`}
            onClick={() => setSelectedCategory(cat.id === selectedCategory ? 'all' : cat.id)}
          >
            <span className={styles.catIcon}>{cat.icon}</span>
            <span className={styles.catLabel}>{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
