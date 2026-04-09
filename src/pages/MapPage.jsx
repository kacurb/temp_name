import { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePlaces } from '../context/PlacesContext';
import WorldMap from '../components/WorldMap';
import FilterBar from '../components/FilterBar';
import styles from './MapPage.module.css';

export default function MapPage() {
  const { user, isSubscribed, isAdmin } = useAuth();
  const { places } = usePlaces();

  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!user) return <Navigate to="/login" />;
  if (!isSubscribed && !isAdmin) return <Navigate to="/subscribe" />;

  const filteredPlaces = useMemo(() => {
    return places.filter(p => {
      if (selectedCountry && p.country !== selectedCountry) return false;
      if (selectedCity && p.city !== selectedCity) return false;
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [places, selectedCountry, selectedCity, selectedCategory, searchQuery]);

  return (
    <div className={styles.page}>
      <FilterBar
        selectedCountry={selectedCountry}
        setSelectedCountry={setSelectedCountry}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <div className={styles.mapContainer}>
        <WorldMap places={filteredPlaces} />
        <div className={styles.counter}>
          {filteredPlaces.length} place{filteredPlaces.length !== 1 ? 's' : ''} found
        </div>
      </div>
    </div>
  );
}
