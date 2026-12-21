import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface LiveGoogleReview {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  relativeTime: string;
  authorUri?: string;
}

export interface LivePlaceInfo {
  placeId?: string;
  displayName?: string;
  formattedAddress?: string;
  location?: LatLngPoint;
  rating?: number;
  userRatingCount?: number;
  googleMapsURI?: string;
  writeReviewURI?: string;
  reviews: LiveGoogleReview[];
}

interface PlaceReviewRaw {
  authorAttribution?: {
    displayName?: string;
    uri?: string;
  };
  rating?: number;
  text?: string;
  relativePublishTimeDescription?: string;
}

interface PlaceResultRaw {
  id?: string;
  displayName?: string;
  formattedAddress?: string;
  location?: { lat: () => number; lng: () => number };
  rating?: number;
  userRatingCount?: number;
  googleMapsURI?: string;
  reviews?: PlaceReviewRaw[];
}

interface PlaceDataContextValue {
  placeInfo: LivePlaceInfo | null;
  loading: boolean;
  error: string | null;
}

const PlaceDataContext = createContext<PlaceDataContextValue>({
  placeInfo: null,
  loading: false,
  error: null,
});

const QUERY_TEXT =
  'Nati Barber Barbearia R. Francisco Derosso 5768 Alto Boqueirão Curitiba PR';

export function PlaceDataProvider({ children }: { children: ReactNode }) {
  const placesLib = useMapsLibrary('places');
  const [placeInfo, setPlaceInfo] = useState<LivePlaceInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    if (fetchedKeyRef.current === QUERY_TEXT) return;
    if (inFlightRef.current) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    const request = (
      placesLib.Place.searchByText({
        textQuery: QUERY_TEXT,
        fields: [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'rating',
          'userRatingCount',
          'reviews',
          'googleMapsURI',
        ],
        language: 'pt-BR',
        region: 'BR',
        maxResultCount: 1,
      }) as Promise<{ places?: PlaceResultRaw[] }>
    )
      .then(({ places }) => {
        if (cancelled) return;
        fetchedKeyRef.current = QUERY_TEXT;
        const found = places?.[0];
        if (!found) {
          setPlaceInfo(null);
          return;
        }

        const loc = found.location
          ? { lat: found.location.lat(), lng: found.location.lng() }
          : undefined;

        const mappedReviews: LiveGoogleReview[] = (found.reviews ?? []).map(
          (rev: PlaceReviewRaw, idx: number) => ({
            id: `google-${found.id ?? 'place'}-${idx}`,
            authorName: rev.authorAttribution?.displayName || 'Cliente Google',
            rating: rev.rating ?? 5,
            text: rev.text || '',
            relativeTime: rev.relativePublishTimeDescription || 'Google',
            authorUri: rev.authorAttribution?.uri || undefined,
          })
        );

        const writeReviewURI = found.id
          ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
              found.id
            )}`
          : undefined;

        setPlaceInfo({
          placeId: found.id || undefined,
          displayName: found.displayName || undefined,
          formattedAddress: found.formattedAddress || undefined,
          location: loc,
          rating: typeof found.rating === 'number' ? found.rating : undefined,
          userRatingCount:
            typeof found.userRatingCount === 'number'
              ? found.userRatingCount
              : undefined,
          googleMapsURI: found.googleMapsURI || undefined,
          writeReviewURI,
          reviews: mappedReviews.filter((r) => r.text.trim().length > 0),
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        fetchedKeyRef.current = QUERY_TEXT;
        const msg = String(err);
        if (
          msg.includes('429') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('Quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError('Não foi possível carregar os dados em tempo real do Google Maps.');
      })
      .finally(() => {
        inFlightRef.current = null;
        if (!cancelled) setLoading(false);
      });

    inFlightRef.current = request;

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  return (
    <PlaceDataContext.Provider value={{ placeInfo, loading, error }}>
      {children}
    </PlaceDataContext.Provider>
  );
}

export function usePlaceData() {
  return useContext(PlaceDataContext);
}
