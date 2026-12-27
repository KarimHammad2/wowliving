'use client'

import { GoogleMapCanvas, type MapMarker } from './google-map-canvas'

export function ApartmentMap({
  city = 'Basel',
  markers = [],
  activeId,
  onMarkerClick,
}: {
  city?: string
  markers?: MapMarker[]
  activeId?: string | null
  onMarkerClick?: (id: string) => void
}) {
  return (
    <div className="apartment-map">
      <GoogleMapCanvas
        className="apartment-map-canvas"
        markers={markers}
        city={city}
        zoom={12}
        activeId={activeId}
        label={`Kartenansicht ${city}`}
        onMarkerClick={onMarkerClick}
      />
    </div>
  )
}
