import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { createPlaceSchema } from '@campusquest/shared';
import { mockPlaces } from '../../lib/mockPlaces';
import EatsPage from './EatsPage';
import PlaceCard from './PlaceCard';

describe('Eats directory', () => {
  it('contains all seven seeded places', () => {
    expect(mockPlaces).toHaveLength(7);
  });

  it('uses unique place slugs', () => {
    const slugs = mockPlaces.map((place) => place.slug);
    expect(new Set(slugs).size).toBe(mockPlaces.length);
  });

  it('matches the shared place validation schema', () => {
    for (const place of mockPlaces) {
      expect(createPlaceSchema.safeParse(place).success).toBe(true);
    }
  });

  it('renders every place in the directory', () => {
    const html = renderToStaticMarkup(<EatsPage />);

    for (const place of mockPlaces) {
      expect(html).toContain(place.name.replaceAll('&', '&amp;'));
    }
  });

  it('renders the correct menu price range', () => {
    const place = mockPlaces.find((entry) => entry.slug === 'bh1-nescafe-night-canteen')!;

    const html = renderToStaticMarkup(<PlaceCard place={place} onSelect={() => {}} />);

    expect(html).toContain('₹30 – ₹50');
  });

  it('preserves overnight opening hours', () => {
    const place = mockPlaces.find((entry) => entry.slug === 'bh1-nescafe-night-canteen')!;

    expect(place.hours).toHaveLength(7);
    expect(place.hours.every((hour) => hour.crossesMidnight)).toBe(true);
  });
});
