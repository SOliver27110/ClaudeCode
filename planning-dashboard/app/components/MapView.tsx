'use client';

import { Location } from '@/lib/types';
import { MapPin, Navigation } from 'lucide-react';

interface MapViewProps {
  location: Location;
}

export default function MapView({ location }: MapViewProps) {
  // Create a simple visual map representation
  // In a real application, you would integrate Google Maps, Mapbox, or Leaflet
  const mapUrl = `https://www.openstreetmap.org/?mlat=${location.lat}&mlon=${location.lng}#map=15/${location.lat}/${location.lng}`;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <MapPin className="w-6 h-6 text-primary-600" />
        <h3 className="text-2xl font-bold text-gray-900">Location</h3>
      </div>

      <div className="space-y-4">
        {/* Location Details */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div className="space-y-2">
            <div>
              <span className="text-sm font-semibold text-gray-600">Address:</span>
              <p className="text-gray-900">{location.address}</p>
            </div>
            <div>
              <span className="text-sm font-semibold text-gray-600">Postcode:</span>
              <p className="text-gray-900">{location.postcode}</p>
            </div>
            <div>
              <span className="text-sm font-semibold text-gray-600">Coordinates:</span>
              <p className="text-gray-900 font-mono text-sm">
                {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
              </p>
            </div>
          </div>
        </div>

        {/* Simple Map Representation */}
        <div className="relative bg-gradient-to-br from-blue-100 to-green-100 rounded-lg h-80 overflow-hidden border-2 border-gray-300 flex items-center justify-center">
          {/* Grid pattern for map-like appearance */}
          <div className="absolute inset-0 opacity-10">
            <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className="border border-gray-400" />
              ))}
            </div>
          </div>

          {/* Location pin */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="animate-bounce">
              <div className="bg-red-500 text-white p-4 rounded-full shadow-lg border-4 border-white">
                <MapPin className="w-8 h-8" />
              </div>
            </div>
            <div className="mt-2 bg-white px-4 py-2 rounded-lg shadow-md border border-gray-300">
              <p className="font-semibold text-gray-900 text-center">{location.address}</p>
              <p className="text-sm text-gray-600 text-center">{location.postcode}</p>
            </div>
          </div>

          {/* Compass Rose */}
          <div className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg border border-gray-300">
            <Navigation className="w-6 h-6 text-gray-700" />
          </div>
        </div>

        {/* External Map Link */}
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg"
        >
          View on OpenStreetMap
        </a>

        {/* Info Text */}
        <p className="text-xs text-gray-500 text-center italic">
          This is a simplified map view. Click the button above to view the exact location on an interactive map.
        </p>
      </div>
    </div>
  );
}
