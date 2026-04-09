import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePlaces } from '../context/PlacesContext';
import { categories } from '../data/places';
import { Plus, Pencil, Trash2, X, Save, MapPin, Camera, Navigation, ExternalLink } from 'lucide-react';
import styles from './AdminPage.module.css';

const emptyPlace = {
  name: '', description: '', country: '', city: '',
  lat: '', lng: '', category: 'nature', image: '',
  links: { instagram: '', googleMaps: '', booking: '', slowhop: '' },
};

export default function AdminPage() {
  const { isAdmin } = useAuth();
  const { places, addPlace, updatePlace, deletePlace } = usePlaces();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyPlace);
  const [search, setSearch] = useState('');

  if (!isAdmin) return <Navigate to="/" />;

  const filtered = places.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.country.toLowerCase().includes(search.toLowerCase()) ||
    p.city.toLowerCase().includes(search.toLowerCase())
  );

  const openNew = () => {
    setForm(emptyPlace);
    setEditing('new');
  };

  const openEdit = (place) => {
    setForm({
      ...place,
      links: { instagram: '', googleMaps: '', booking: '', slowhop: '', ...place.links },
    });
    setEditing(place.id);
  };

  const close = () => {
    setEditing(null);
    setForm(emptyPlace);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const data = {
      ...form,
      lat: parseFloat(form.lat),
      lng: parseFloat(form.lng),
    };
    if (editing === 'new') {
      addPlace(data);
    } else {
      updatePlace(editing, data);
    }
    close();
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this place?')) {
      deletePlace(id);
    }
  };

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const updateLink = (field, value) => {
    setForm(prev => ({ ...prev, links: { ...prev.links, [field]: value } }));
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Admin Panel</h1>
          <p className={styles.subtitle}>{places.length} places in database</p>
        </div>
        <div className={styles.headerActions}>
          <input
            type="text"
            className={`input ${styles.searchInput}`}
            placeholder="Search places..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button onClick={openNew} className="btn btn-primary">
            <Plus size={16} /> Add Place
          </button>
        </div>
      </div>

      {/* Place List */}
      <div className={styles.list}>
        {filtered.map(place => (
          <div key={place.id} className={styles.listItem}>
            <div className={styles.listItemImage}>
              {place.image ? (
                <img src={place.image} alt={place.name} />
              ) : (
                <div className={styles.noImage}><MapPin size={20} /></div>
              )}
            </div>
            <div className={styles.listItemInfo}>
              <h3 className={styles.listItemName}>{place.name}</h3>
              <p className={styles.listItemLocation}>
                <MapPin size={13} /> {place.city}, {place.country}
              </p>
              <div className={styles.listItemTags}>
                <span className={styles.tag}>{place.category}</span>
                {place.links?.instagram && <span className={styles.tagLink}>Instagram</span>}
                {place.links?.googleMaps && <span className={styles.tagLink}>Maps</span>}
                {place.links?.booking && <span className={styles.tagLink}>Booking</span>}
                {place.links?.slowhop && <span className={styles.tagLink}>Slowhop</span>}
              </div>
            </div>
            <div className={styles.listItemActions}>
              <button onClick={() => openEdit(place)} className={styles.editBtn} title="Edit">
                <Pencil size={16} />
              </button>
              <button onClick={() => handleDelete(place.id)} className={styles.deleteBtn} title="Delete">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className={styles.empty}>No places found.</div>
        )}
      </div>

      {/* Modal */}
      {editing !== null && (
        <div className={styles.modalOverlay} onClick={close}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>{editing === 'new' ? 'Add New Place' : 'Edit Place'}</h2>
              <button onClick={close} className={styles.closeBtn}><X size={20} /></button>
            </div>

            <form onSubmit={handleSave} className={styles.form}>
              <div className={styles.formGrid}>
                <div className={styles.formField}>
                  <label className="label">Name</label>
                  <input className="input" value={form.name} onChange={e => updateField('name', e.target.value)} required />
                </div>

                <div className={styles.formField}>
                  <label className="label">Category</label>
                  <select className="input" value={form.category} onChange={e => updateField('category', e.target.value)}>
                    {categories.filter(c => c.id !== 'all').map(c => (
                      <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formField}>
                  <label className="label">Country</label>
                  <input className="input" value={form.country} onChange={e => updateField('country', e.target.value)} required />
                </div>

                <div className={styles.formField}>
                  <label className="label">City</label>
                  <input className="input" value={form.city} onChange={e => updateField('city', e.target.value)} required />
                </div>

                <div className={styles.formField}>
                  <label className="label">Latitude</label>
                  <input className="input" type="number" step="any" value={form.lat} onChange={e => updateField('lat', e.target.value)} required />
                </div>

                <div className={styles.formField}>
                  <label className="label">Longitude</label>
                  <input className="input" type="number" step="any" value={form.lng} onChange={e => updateField('lng', e.target.value)} required />
                </div>
              </div>

              <div className={styles.formField}>
                <label className="label">Description</label>
                <textarea className="input" rows={3} value={form.description} onChange={e => updateField('description', e.target.value)} required />
              </div>

              <div className={styles.formField}>
                <label className="label">Image URL</label>
                <input className="input" type="url" value={form.image} onChange={e => updateField('image', e.target.value)} placeholder="https://..." />
              </div>

              <div className={styles.linksSection}>
                <h3 className={styles.linksSectionTitle}>External Links</h3>
                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <label className="label"><Camera size={12} /> Instagram URL</label>
                    <input className="input" type="url" value={form.links.instagram} onChange={e => updateLink('instagram', e.target.value)} placeholder="https://instagram.com/..." />
                  </div>
                  <div className={styles.formField}>
                    <label className="label"><Navigation size={12} /> Google Maps URL</label>
                    <input className="input" type="url" value={form.links.googleMaps} onChange={e => updateLink('googleMaps', e.target.value)} placeholder="https://maps.google.com/..." />
                  </div>
                  <div className={styles.formField}>
                    <label className="label"><ExternalLink size={12} /> Booking.com URL</label>
                    <input className="input" type="url" value={form.links.booking} onChange={e => updateLink('booking', e.target.value)} placeholder="https://booking.com/..." />
                  </div>
                  <div className={styles.formField}>
                    <label className="label"><ExternalLink size={12} /> Slowhop URL</label>
                    <input className="input" type="url" value={form.links.slowhop} onChange={e => updateLink('slowhop', e.target.value)} placeholder="https://slowhop.com/..." />
                  </div>
                </div>
              </div>

              <div className={styles.formActions}>
                <button type="button" onClick={close} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">
                  <Save size={16} /> {editing === 'new' ? 'Add Place' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
