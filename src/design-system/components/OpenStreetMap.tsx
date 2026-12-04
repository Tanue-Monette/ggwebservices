import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { cx } from '@/design-system/cx'

type Props = {
  lat: number
  lng: number
  zoom?: number
  title: string
  popupTitle: string
  popupSubtitle: string
  logoSrc?: string
  className?: string
}

export function OpenStreetMap({
  lat,
  lng,
  zoom = 15,
  title,
  popupTitle,
  popupSubtitle,
  logoSrc = '/apple-touch-icon.png',
  className,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const map = L.map(container, {
      scrollWheelZoom: false,
    }).setView([lat, lng], zoom)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map)

    const markerElement = document.createElement('div')
    markerElement.style.width = '44px'
    markerElement.style.height = '44px'
    markerElement.style.borderRadius = '14px'
    markerElement.style.background = '#ffffff'
    markerElement.style.border = '2.5px solid #0f766e'
    markerElement.style.boxShadow = '0 8px 20px rgba(15, 42, 40, 0.22)'
    markerElement.style.display = 'flex'
    markerElement.style.alignItems = 'center'
    markerElement.style.justifyContent = 'center'
    markerElement.style.padding = '5px'

    const img = document.createElement('img')
    img.src = logoSrc
    img.alt = popupTitle
    img.style.width = '100%'
    img.style.height = '100%'
    img.style.objectFit = 'contain'
    img.style.borderRadius = '8px'
    markerElement.appendChild(img)

    const logoIcon = L.divIcon({
      className: '',
      html: markerElement,
      iconSize: [44, 44],
      iconAnchor: [22, 44],
      popupAnchor: [0, -44],
    })

    const popupContent = document.createElement('div')
    const strong = document.createElement('strong')
    strong.textContent = popupTitle
    popupContent.appendChild(strong)

    if (popupSubtitle) {
      const sub = document.createElement('div')
      sub.textContent = popupSubtitle
      sub.style.fontSize = '12px'
      sub.style.color = '#4b5f5d'
      sub.style.marginTop = '2px'
      popupContent.appendChild(sub)
    }

    L.marker([lat, lng], { icon: logoIcon }).addTo(map).bindPopup(popupContent)

    return () => {
      map.remove()
    }
  }, [lat, lng, zoom, popupTitle, popupSubtitle, logoSrc])

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={title}
      className={cx('h-80 w-full md:h-96', className)}
    />
  )
}
