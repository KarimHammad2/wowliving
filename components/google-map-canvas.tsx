'use client'

import { useEffect, useRef } from 'react'
import {
  centerForCity,
  coordsForApartment,
  loadGoogleMaps,
  mapStyles,
  mapsApi,
  markerPath,
  streetFromAddress,
  type GoogleMapInstance,
  type GoogleMarkerInstance,
  type LatLng,
} from '@/lib/maps'

export type MapMarker = {
  id: string
  title: string
  address: string
  city?: string
}

function markerIcon(maps: NonNullable<ReturnType<typeof mapsApi>>, fill: string) {
  return {
    path: markerPath,
    fillColor: fill,
    fillOpacity: 1,
    strokeOpacity: 0,
    anchor: new maps.Point(26, 73),
  }
}

export function GoogleMapCanvas({
  markers,
  city,
  zoom = 12,
  activeId,
  className,
  label,
  onMarkerClick,
}: {
  markers: MapMarker[]
  city?: string
  zoom?: number
  activeId?: string | null
  className?: string
  label: string
  onMarkerClick?: (id: string) => void
}) {
  const nodeRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<GoogleMapInstance | null>(null)
  const markersRef = useRef<Map<string, GoogleMarkerInstance>>(new Map())
  const clickRef = useRef(onMarkerClick)
  clickRef.current = onMarkerClick
  const markerKey = markers.map((marker) => `${marker.id}:${marker.address}:${marker.city ?? ''}`).join('|')

  useEffect(() => {
    let cancelled = false
    const node = nodeRef.current
    if (!node) return

    loadGoogleMaps()
      .then(() => {
        if (cancelled || !nodeRef.current) return
        const maps = mapsApi()
        if (!maps) return
        const unique = new Map<string, MapMarker & { position: LatLng }>()
        for (const marker of markers) {
          const key = streetFromAddress(marker.address)
          if (!unique.has(key)) unique.set(key, { ...marker, position: coordsForApartment(marker.address, marker.city ?? city) })
        }
        const points = [...unique.values()]
        const center = points[0]?.position ?? centerForCity(city)
        const map = new maps.Map(nodeRef.current, {
          zoom,
          disableDefaultUI: true,
          styles: mapStyles,
          center,
          gestureHandling: 'greedy',
        })
        mapRef.current = map
        markersRef.current.forEach((marker) => marker.setMap(null))
        markersRef.current.clear()

        if (points.length > 1) {
          const bounds = new maps.LatLngBounds()
          points.forEach((point) => bounds.extend(point.position))
          map.fitBounds(bounds, 48)
        }

        points.forEach((point) => {
          const marker = new maps.Marker({
            position: point.position,
            map,
            title: point.title,
            icon: markerIcon(maps, '#9B5A74'),
            optimized: false,
          })
          marker.addListener('click', () => {
            map.panTo(point.position)
            clickRef.current?.(point.id)
          })
          markersRef.current.set(point.id, marker)
          markersRef.current.set(streetFromAddress(point.address), marker)
        })
      })
      .catch(() => undefined)

    return () => {
      cancelled = true
    }
  }, [city, markerKey, zoom])

  useEffect(() => {
    const node = nodeRef.current
    if (!node) return
    const observer = new ResizeObserver(() => {
      const maps = mapsApi()
      const map = mapRef.current
      if (!maps || !map) return
      maps.event.trigger(map, 'resize')
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const maps = mapsApi()
    const map = mapRef.current
    if (!maps || !map) return
    const match = activeId
      ? markers.find((marker) => marker.id === activeId || streetFromAddress(marker.address) === activeId)
      : null
    const activeStreet = match ? streetFromAddress(match.address) : null
    markersRef.current.forEach((marker, key) => {
      const active = Boolean(activeStreet && (key === activeStreet || key === match?.id))
      marker.setIcon(markerIcon(maps, active ? '#FAF085' : '#9B5A74'))
    })
    if (match) map.panTo(coordsForApartment(match.address, match.city ?? city))
  }, [activeId, city, markers])

  return <div ref={nodeRef} className={className} role="application" aria-label={label} />
}
