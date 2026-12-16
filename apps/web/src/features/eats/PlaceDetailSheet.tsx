import { useEffect, useRef } from 'react';
import type { Place } from '../../lib/mockPlaces';
import RetroButton from '../../components/RetroButton';

interface PlaceDetailSheetProps {
  place: Place;
  onClose: () => void;
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function PlaceDetailSheet({ place, onClose }: PlaceDetailSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    dialog.showModal();

    return () => {
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="place-detail-title"
      className="eats-detail-sheet fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-lg overflow-y-auto border-l-4 border-pixel bg-card text-ink backdrop:bg-black/60"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex min-h-full flex-col gap-6 p-5 sm:p-7">
        <header className="flex items-start justify-between gap-3">
          <span className="badge uppercase">{place.category}</span>

          <RetroButton onClick={onClose} aria-label="Close place details">
            Close
          </RetroButton>
        </header>

        <section>
          <h2 id="place-detail-title" className="text-lg">
            {place.name}
          </h2>

          <p className="mt-3 text-muted">{place.description}</p>

          <p className="mt-3 font-bold">{place.zone}</p>

          <p className="mt-1 text-sm">{place.address}</p>

          {place.avgCostForTwo > 0 && (
            <p className="mt-3 font-bold text-open-green">
              Average cost for two: ₹{place.avgCostForTwo}
            </p>
          )}
        </section>

        <section className="border-t-2 border-pixel pt-5">
          <h3>Opening Hours</h3>

          <dl className="mt-4 space-y-3 text-sm">
            {DAYS.map((day, index) => {
              const hour = place.hours.find((entry) => entry.dayOfWeek === index);

              return (
                <div key={day} className="flex flex-wrap justify-between gap-2">
                  <dt className="font-medium">{day}</dt>

                  <dd className="text-muted">
                    {!hour
                      ? 'Not listed'
                      : hour.isClosed
                        ? 'Closed'
                        : `${hour.openTime} – ${hour.closeTime}${
                            hour.crossesMidnight ? ' (next day)' : ''
                          }`}
                  </dd>
                </div>
              );
            })}
          </dl>

          <p className="mt-3 text-xs text-muted">Sample opening hours in IST.</p>
        </section>

        <section className="border-t-2 border-pixel pt-5">
          <h3>Menu & Items</h3>

          {place.items.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No menu items listed.</p>
          ) : (
            <ul className="mt-4 space-y-4">
              {place.items.map((item) => (
                <li key={item.id} className="flex justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium">{item.name}</p>

                    <p className="text-xs text-muted">
                      {item.category}
                      {item.isVeg ? ' · Veg' : ''}
                      {item.isPopular ? ' · Popular' : ''}
                    </p>
                  </div>

                  <span className="shrink-0 font-bold text-open-green">₹{item.priceInr}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border-t-2 border-pixel pt-5">
          <h3>Campus Lore</h3>

          <p className="mt-3 text-sm text-muted">Community stories and photos are coming soon.</p>

          <div className="mt-3 flex flex-wrap gap-2">
            <RetroButton disabled>Add Lore</RetroButton>
            <RetroButton disabled>Add Photo</RetroButton>
          </div>
        </section>

        <footer className="mt-auto border-t-2 border-pixel pt-5">
          <div className="flex flex-wrap gap-2">
            <RetroButton disabled>Show on Map</RetroButton>
            <RetroButton disabled>Visit in Game</RetroButton>
          </div>

          <p className="mt-2 text-xs text-muted">Map and game integrations are coming soon.</p>
        </footer>
      </div>
    </dialog>
  );
}
