import React, { useState, useCallback } from 'react';
import {
  Stethoscope,
  MapPin,
  CheckCircle,
  Search,
  Loader,
  Navigation,
  ExternalLink,
  Info
} from 'lucide-react';

export default function DoctorSuggestionSystem() {
  // --- Location State ---
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [manualLocation, setManualLocation] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [locationStatus, setLocationStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [locationError, setLocationError] = useState('');
  const [searchType, setSearchType] = useState('neurologists');

  const searchOptions = [
    { value: 'neurologists', label: 'Neurologists' },
    { value: 'neurology+clinics', label: 'Neurology Clinics' },
    { value: 'neuropsychologists', label: 'Neuropsychologists' },
    { value: 'hospitals+neurology', label: 'Hospitals (Neurology Dept)' },
    { value: 'mental+health+clinics', label: 'Mental Health Clinics' },
  ];

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationStatus('error');
      setLocationError('Geolocation is not supported by your browser. Please enter your location manually.');
      return;
    }
    setLocationStatus('loading');
    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });
        setLocationQuery(`${latitude},${longitude}`);
        setLocationStatus('success');
      },
      (err) => {
        setLocationStatus('error');
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setLocationError('Location permission denied. Please enter your location manually below.');
            break;
          case err.POSITION_UNAVAILABLE:
            setLocationError('Location unavailable. Please enter your location manually below.');
            break;
          case err.TIMEOUT:
            setLocationError('Location request timed out. Please try again or enter manually.');
            break;
          default:
            setLocationError('Could not detect location. Please enter your location manually.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  const handleManualLocationSearch = () => {
    if (manualLocation.trim()) {
      setUserLocation(null);
      setLocationQuery(encodeURIComponent(manualLocation.trim()));
      setLocationStatus('success');
    }
  };

  const getMapEmbedUrl = () => {
    const query = locationQuery
      ? `${searchType}+near+${locationQuery}`
      : searchType;
    return `https://maps.google.com/maps?q=${query}&output=embed`;
  };

  const getGoogleMapsLink = () => {
    const query = locationQuery
      ? `${searchType}+near+${locationQuery}`
      : searchType;
    return `https://www.google.com/maps/search/${query}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border">
        <div className="flex items-center space-x-3 mb-2">
          <Stethoscope className="h-8 w-8 text-blue-600" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Find Nearby Specialists</h2>
            <p className="text-gray-600">Discover real neurologists, clinics, and hospitals near your location</p>
          </div>
        </div>
      </div>

      {/* Find Nearby Clinics Section */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Navigation className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Search Your Area</h3>
              <p className="text-sm text-gray-500">Use your current location or enter an address to find specialists nearby</p>
            </div>
          </div>

          {/* Search Type Selector */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">What are you looking for?</label>
            <div className="flex flex-wrap gap-2">
              {searchOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSearchType(option.value)}
                  className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                    searchType === option.value
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:text-blue-600'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Location Input Area */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <button
              onClick={detectLocation}
              disabled={locationStatus === 'loading'}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              {locationStatus === 'loading' ? (
                <Loader className="h-4 w-4 animate-spin" />
              ) : (
                <MapPin className="h-4 w-4" />
              )}
              {locationStatus === 'loading' ? 'Detecting...' : 'Use My Location'}
            </button>

            <div className="flex items-center text-sm text-gray-400 font-medium">or</div>

            <div className="flex flex-1 gap-2">
              <input
                type="text"
                placeholder="Enter city, address, or zip code..."
                value={manualLocation}
                onChange={(e) => setManualLocation(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleManualLocationSearch()}
                className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <button
                onClick={handleManualLocationSearch}
                disabled={!manualLocation.trim()}
                className="px-4 py-2.5 bg-gray-800 text-white rounded-lg hover:bg-gray-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Error Message */}
          {locationStatus === 'error' && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              {locationError}
            </div>
          )}

          {/* Success / Location Info */}
          {locationStatus === 'success' && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-green-700">
                <CheckCircle className="h-4 w-4" />
                <span>
                  {userLocation
                    ? `Location detected (${userLocation.lat.toFixed(3)}, ${userLocation.lng.toFixed(3)})`
                    : `Searching near: ${decodeURIComponent(locationQuery)}`}
                </span>
              </div>
              <a
                href={getGoogleMapsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          {/* Idle state prompt */}
          {locationStatus === 'idle' && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-500 mt-0.5 shrink-0" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">How it works</p>
                <ul className="space-y-1 text-blue-700">
                  <li>1. Choose what type of specialist you need above</li>
                  <li>2. Click "Use My Location" or type your city/address</li>
                  <li>3. Browse real clinics on the map with ratings, reviews, phone numbers, and directions</li>
                  <li>4. Click on any result in the map to see details and get directions</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Embedded Map */}
        {locationStatus === 'success' && locationQuery && (
          <div className="border-t border-gray-200">
            <iframe
              key={`${searchType}-${locationQuery}`}
              title="Nearby Specialists Map"
              src={getMapEmbedUrl()}
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        )}
      </div>

      {/* Tips Section - shown after map */}
      {locationStatus === 'success' && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tips for Choosing a Specialist</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Check Reviews</h4>
              <p className="text-sm text-blue-700">Click on clinics in the map to read patient reviews and see ratings before making your decision.</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-900 mb-2">Call Ahead</h4>
              <p className="text-sm text-green-700">Use the phone numbers from Google Maps to verify availability, insurance acceptance, and consultation fees.</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-medium text-purple-900 mb-2">Prepare for Your Visit</h4>
              <p className="text-sm text-purple-700">Bring your assessment results from this platform, medical history, and list of current medications.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
