import type { Place } from '../../lib/mockPlaces';
import RetroCard from '../../components/RetroCard';
import RetroButton from '../../components/RetroButton';

import foodSprite from '../../../../../assets/sprites/maggi-bowl.png';
import studySprite from '../../../../../assets/sprites/library-book.png';
import essentialsSprite from '../../../../../assets/sprites/campus-signpost.png';
import hangoutSprite from '../../../../../assets/sprites/campus-bench.png';
import campusSprite from '../../../../../assets/sprites/cc3-building.png';

const categorySprites = {
  food: foodSprite,
  study: studySprite,
  essentials: essentialsSprite,
  hangout: hangoutSprite,
  campus: campusSprite,
};

interface PlaceCardProps {
  place: Place;
  onSelect: (place: Place) => void;
}

export default function PlaceCard({ place, onSelect }: PlaceCardProps) {
  const prices = place.items.map((item) => item.priceInr);

  const priceLabel = prices.length
    ? `₹${Math.min(...prices)} – ₹${Math.max(...prices)}`
    : place.avgCostForTwo > 0
      ? `₹${place.avgCostForTwo} for two`
      : 'No price listed';

  return (
    <RetroCard
      as="article"
      className="relative flex h-full flex-col gap-4 transition-colors hover:border-open-green"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="badge uppercase">{place.category}</span>
        {place.isLateNight && <span className="badge text-gold-xp">Late night</span>}
      </div>

      <div className="flex items-center gap-3">
        <img src={categorySprites[place.category]} alt="" className="sprite w-12 shrink-0" />
        <h3>{place.name}</h3>
      </div>

      <p className="text-sm text-muted">{place.zone}</p>

      <p className="text-sm">{place.description}</p>

      <div className="mt-auto flex flex-col gap-2 border-t-2 border-dashed border-pixel pt-4">
        <span className="font-bold text-open-green">{priceLabel}</span>

        <span className="badge self-start text-muted">Open/Closed: Not verified</span>

        <RetroButton
          variant="primary"
          className="after:absolute after:inset-0"
          onClick={() => onSelect(place)}
          aria-label={`View details for ${place.name}`}
        >
          View Details
        </RetroButton>
      </div>
    </RetroCard>
  );
}
