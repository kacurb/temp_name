import { createContext, useContext, useState, useEffect } from 'react';
import { defaultPlaces } from '../data/places';

const PlacesContext = createContext(null);

export function PlacesProvider({ children }) {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('wanderlust_places');
    if (stored) {
      setPlaces(JSON.parse(stored));
    } else {
      setPlaces(defaultPlaces);
      localStorage.setItem('wanderlust_places', JSON.stringify(defaultPlaces));
    }
  }, []);

  const save = (updated) => {
    setPlaces(updated);
    localStorage.setItem('wanderlust_places', JSON.stringify(updated));
  };

  const addPlace = (place) => {
    const newPlace = { ...place, id: Date.now().toString() };
    save([...places, newPlace]);
    return newPlace;
  };

  const updatePlace = (id, data) => {
    save(places.map(p => p.id === id ? { ...p, ...data } : p));
  };

  const deletePlace = (id) => {
    save(places.filter(p => p.id !== id));
  };

  const countries = [...new Set(places.map(p => p.country))].sort();
  const getCities = (country) => {
    if (!country) return [...new Set(places.map(p => p.city))].sort();
    return [...new Set(places.filter(p => p.country === country).map(p => p.city))].sort();
  };

  return (
    <PlacesContext.Provider value={{ places, addPlace, updatePlace, deletePlace, countries, getCities }}>
      {children}
    </PlacesContext.Provider>
  );
}

export const usePlaces = () => useContext(PlacesContext);
