export const googleMapsApiKey =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? 'AIzaSyAhboBGL1QUeim6QQwsVMoCGBGxVomMJ7Q'

export const mapStyles = [
  { elementType: 'geometry', stylers: [{ color: '#f5f5f5' }] },
  { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#f5f5f5' }] },
  { featureType: 'administrative.land_parcel', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'administrative.land_parcel', elementType: 'labels.text.fill', stylers: [{ color: '#bdbdbd' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#eeeeee' }] },
  { featureType: 'poi', elementType: 'labels.text', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#e5e5e5' }] },
  { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
  { featureType: 'road.arterial', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'road.arterial', elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#dadada' }] },
  { featureType: 'road.highway', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
  { featureType: 'road.local', stylers: [{ visibility: 'off' }] },
  { featureType: 'road.local', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'road.local', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
  { featureType: 'transit.line', elementType: 'geometry', stylers: [{ color: '#e5e5e5' }] },
  { featureType: 'transit.station', elementType: 'geometry', stylers: [{ color: '#eeeeee' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9c9c9' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
]

export const markerPath =
  'M25 0A24.982 24.982 0 0 0 0 25c0 18.75 25 46.429 25 46.429S50 43.75 50 25A24.982 24.982 0 0 0 25 0zm0 33.929A8.929 8.929 0 1 1 33.929 25 8.932 8.932 0 0 1 25 33.929z'

export type LatLng = { lat: number; lng: number }

const streetCoords: Record<string, LatLng> = {
  'Kannenfeldstrasse 12': { lat: 47.562485, lng: 7.574132 },
  'Industriestrasse 70': { lat: 47.183852, lng: 8.523613 },
  'Strassburgerallee 1': { lat: 47.564569, lng: 7.572888 },
  'Chamerstrasse 23': { lat: 47.17841, lng: 8.428463 },
  'Bristenweg 10': { lat: 47.5500003, lng: 7.5678517 },
  'Rheingasse 25': { lat: 47.5600713, lng: 7.5923537 },
  'Kannenfeldstrasse 55': { lat: 47.5643632, lng: 7.5729474 },
  'Lothringerstrasse 169': { lat: 47.5724344, lng: 7.5732964 },
  'Surenweg 2a': { lat: 47.1074072, lng: 8.5113556 },
}

const cityCenters: Record<string, LatLng> = {
  Basel: { lat: 47.560071, lng: 7.592354 },
  Zug: { lat: 47.183852, lng: 8.523613 },
  Hünenberg: { lat: 47.17841, lng: 8.428463 },
  Walchwil: { lat: 47.1074072, lng: 8.5113556 },
  Zürich: { lat: 47.3769, lng: 8.5417 },
  Zurich: { lat: 47.3769, lng: 8.5417 },
  Luzern: { lat: 47.0502, lng: 8.3093 },
  Lucerne: { lat: 47.0502, lng: 8.3093 },
  Schwyz: { lat: 47.0207, lng: 8.653 },
  Solothurn: { lat: 47.2088, lng: 7.5323 },
}

export function streetFromAddress(address: string) {
  return address.split(',')[0]?.trim() ?? address
}

export function coordsForApartment(address: string, city?: string): LatLng {
  return streetCoords[streetFromAddress(address)] ?? cityCenters[city ?? ''] ?? cityCenters.Basel
}

export function centerForCity(city?: string): LatLng {
  return cityCenters[city ?? ''] ?? cityCenters.Basel
}

type MapsWindow = Window & {
  google?: {
    maps: {
      Map: new (el: HTMLElement, opts: Record<string, unknown>) => GoogleMapInstance
      Marker: new (opts: Record<string, unknown>) => GoogleMarkerInstance
      LatLng: new (lat: number, lng: number) => unknown
      LatLngBounds: new () => { extend: (point: LatLng) => void }
      Point: new (x: number, y: number) => unknown
      event: {
        clearInstanceListeners: (instance: unknown) => void
        trigger: (instance: unknown, eventName: string) => void
      }
    }
  }
  __wowMapsPromise?: Promise<void>
}

export type GoogleMapInstance = {
  panTo: (point: LatLng) => void
  fitBounds: (bounds: unknown, padding?: number) => void
  setCenter: (point: LatLng) => void
  setZoom: (zoom: number) => void
}

export type GoogleMarkerInstance = {
  setIcon: (icon: Record<string, unknown>) => void
  addListener: (event: string, handler: () => void) => void
  setMap: (map: GoogleMapInstance | null) => void
}

function mapsReady() {
  const maps = (window as MapsWindow).google?.maps
  return Boolean(maps?.Map && maps?.Marker)
}

function waitForMaps(resolve: () => void, reject: (error: Error) => void) {
  const started = Date.now()
  const tick = () => {
    if (mapsReady()) {
      resolve()
      return
    }
    if (Date.now() - started > 10000) {
      reject(new Error('Google Maps failed to initialize'))
      return
    }
    window.setTimeout(tick, 40)
  }
  tick()
}

export function loadGoogleMaps() {
  const win = window as MapsWindow
  if (mapsReady()) return Promise.resolve()
  if (win.__wowMapsPromise) return win.__wowMapsPromise
  win.__wowMapsPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-wow-maps]')
    if (existing) {
      existing.addEventListener('load', () => waitForMaps(resolve, reject))
      existing.addEventListener('error', () => reject(new Error('Google Maps failed to load')))
      waitForMaps(resolve, reject)
      return
    }
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${googleMapsApiKey}&v=weekly&loading=async`
    script.async = true
    script.dataset.wowMaps = 'true'
    script.onload = () => waitForMaps(resolve, reject)
    script.onerror = () => reject(new Error('Google Maps failed to load'))
    document.head.appendChild(script)
  })
  return win.__wowMapsPromise
}

export function mapsApi() {
  return (window as MapsWindow).google?.maps ?? null
}
