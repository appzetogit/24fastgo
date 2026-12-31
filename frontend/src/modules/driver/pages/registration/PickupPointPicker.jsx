import React, { useMemo, useState } from 'react';
import { LocateFixed } from 'lucide-react';
import { GoogleMap, MarkerF } from '@react-google-maps/api';
import { HAS_VALID_GOOGLE_MAPS_KEY, getLatLng, useAppGoogleMapsLoader } from '../../../admin/utils/googleMaps';

const PickupPointPicker = ({ latitude, longitude, serviceLocation, onChange }) => {
  const { isLoaded, loadError } = useAppGoogleMapsLoader();
  const [locating, setLocating] = useState(false);
  const [message, setMessage] = useState('');
  const hasPoint = latitude !== null && longitude !== null;
  const mapUnavailable = !HAS_VALID_GOOGLE_MAPS_KEY || Boolean(loadError);
  // GoogleMap re-centers whenever this object changes, so keep it stable between renders.
  const center = useMemo(
    () => (latitude !== null && longitude !== null
      ? { lat: latitude, lng: longitude }
      : getLatLng(serviceLocation)),
    [latitude, longitude, serviceLocation],
  );

  const setPoint = (event) => {
    if (!event?.latLng) return;
    setMessage('');
    onChange({ latitude: event.latLng.lat(), longitude: event.latLng.lng() });
  };

  const locateMe = () => {
    if (!navigator.geolocation) {
      setMessage('Location is not available on this phone. Tap on the map instead.');
      return;
    }

    setLocating(true);
    setMessage('');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        onChange({ latitude: coords.latitude, longitude: coords.longitude });
      },
      () => {
        setLocating(false);
        setMessage('Could not get your location. Allow location access, or tap on the map.');
      },
      { enableHighAccuracy: true, timeout: 15000 },
    );
  };

  return (
    <div className="space-y-3">
      <div className="h-72 overflow-hidden rounded-[22px] border border-slate-200 bg-slate-50">
        {mapUnavailable ? (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm font-bold text-slate-500">
            The map could not load. Use the button below while you are at the pickup place.
          </div>
        ) : isLoaded ? (
          <GoogleMap
            mapContainerStyle={{ width: '100%', height: '100%' }}
            center={center}
            zoom={hasPoint ? 16 : 12}
            onClick={setPoint}
            options={{ disableDefaultUI: true, zoomControl: true, clickableIcons: false, gestureHandling: 'greedy' }}
          >
            {hasPoint ? <MarkerF position={center} draggable onDragEnd={setPoint} /> : null}
          </GoogleMap>
        ) : (
          <div className="flex h-full items-center justify-center text-sm font-bold text-slate-500">Loading map...</div>
        )}
      </div>

      <button
        type="button"
        onClick={locateMe}
        disabled={locating}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-black text-slate-900 disabled:opacity-60"
      >
        <LocateFixed size={18} />
        {locating ? 'Finding your location...' : 'Use my current location'}
      </button>

      <p className="text-xs font-semibold text-slate-500">
        {hasPoint ? 'Pin added. Drag it or tap the map to change it.' : 'Tap on the map to add the pin.'}
      </p>
      {message ? <p className="text-xs font-bold text-rose-600">{message}</p> : null}
    </div>
  );
};

export default PickupPointPicker;
