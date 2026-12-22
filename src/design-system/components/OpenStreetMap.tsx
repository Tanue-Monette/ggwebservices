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
    markerElement.style.width = '48px'
    markerElement.style.height = '60px'
    markerElement.style.position = 'relative'

    const pin = document.createElement('div')
    pin.style.width = '44px'
    pin.style.height = '44px'
    pin.style.borderRadius = '50% 50% 50% 0'
    pin.style.transform = 'rotate(-45deg)'
    pin.style.position = 'absolute'
    pin.style.left = '2px'
    pin.style.top = '4px'
    pin.style.background = '#ffffff'
    pin.style.border = '3px solid #dc2626'
    pin.style.boxShadow = '-4px 4px 12px rgba(15, 42, 40, 0.25)'
    pin.style.display = 'flex'
    pin.style.alignItems = 'center'
    pin.style.justifyContent = 'center'

    const img = document.createElement('img')
    img.src = logoSrc
    img.alt = popupTitle
    img.style.width = '28px'
    img.style.height = '28px'
    img.style.objectFit = 'contain'
    img.style.transform = 'rotate(45deg)'
    img.style.borderRadius = '50%'
    pin.appendChild(img)
    markerElement.appendChild(pin)

    const logoIcon = L.divIcon({
      className: '',
      html: markerElement,
      iconSize: [48, 60],
      iconAnchor: [24, 57],
      popupAnchor: [0, -54],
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
