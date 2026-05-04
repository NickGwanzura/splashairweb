export interface Branch {
  id: string
  name: string
  city: string
  address: string
  phone: string
  whatsapp: string
  email: string
  hours: string
  coordinates: { lat: number; lng: number }
  services: string[]
  mapUrl: string
}
