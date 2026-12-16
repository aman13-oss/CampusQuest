import './eats.css';
import { useState } from 'react';
import maggi from '../../../../../assets/sprites/maggi-bowl.png';
import CampusBanner from '../../components/CampusBanner';
import { mockPlaces, type Place } from '../../lib/mockPlaces';
import PlaceCard from './PlaceCard';
import PlaceDetailSheet from './PlaceDetailSheet';

export default function EatsPage() {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  return (
    <section className="min-w-0">
      <CampusBanner icon={maggi} title="Campus & Jhalwa Eats">
        Discover food, study spots and everyday essentials around campus.
      </CampusBanner>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2>Explore Places</h2>

        <span className="badge text-muted">{mockPlaces.length} places</span>
      </div>

      <p className="mb-5 text-sm text-muted">
        Local preview using sample prices and opening hours.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {mockPlaces.map((place) => (
          <PlaceCard key={place.slug} place={place} onSelect={setSelectedPlace} />
        ))}
      </div>

      {selectedPlace && (
        <PlaceDetailSheet place={selectedPlace} onClose={() => setSelectedPlace(null)} />
      )}
    </section>
  );
}
