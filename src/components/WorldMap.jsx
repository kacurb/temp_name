import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import PlacePopup from './PlacePopup';
import { useEffect } from 'react';

const createPinIcon = (category) => {
  const colors = {
    nature: '#6B8F71',
    cafe: '#8B7355',
    village: '#7B8FA1',
    stay: '#A0785A',
    spa: '#8E7B9E',
    viewpoint: '#C4956A',
    restaurant: '#B07070',
  };
  const color = colors[category] || '#8B7355';

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 34px;
        height: 34px;
        background: ${color};
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.2s ease;
      ">
        <div style="
          width: 8px;
          height: 8px;
          background: white;
          border-radius: 50%;
          transform: rotate(45deg);
        "></div>
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -34],
  });
};

function FitBounds({ places }) {
  const map = useMap();
  useEffect(() => {
    if (places.length === 0) return;
    const bounds = L.latLngBounds(places.map(p => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 6 });
  }, [places, map]);
  return null;
}

export default function WorldMap({ places, blurred = false, interactive = true }) {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      filter: blurred ? 'blur(6px) brightness(0.95)' : 'none',
      pointerEvents: interactive ? 'auto' : 'none',
      transition: 'filter 0.5s ease',
    }}>
      <MapContainer
        center={[30, 10]}
        zoom={3}
        minZoom={2}
        maxZoom={18}
        style={{ width: '100%', height: '100%' }}
        zoomControl={interactive}
        scrollWheelZoom={interactive}
        dragging={interactive}
        doubleClickZoom={interactive}
        touchZoom={interactive}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {places.map(place => (
          <Marker
            key={place.id}
            position={[place.lat, place.lng]}
            icon={createPinIcon(place.category)}
          >
            {interactive && (
              <Popup>
                <PlacePopup place={place} />
              </Popup>
            )}
          </Marker>
        ))}
        {interactive && places.length > 0 && <FitBounds places={places} />}
      </MapContainer>
    </div>
  );
}
