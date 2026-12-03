export interface Photo {
  id: string
  url: string
  caption?: string
  location_id?: string
  created_at: string
  display_order: number
}

export interface Location {
  id: string
  name: string
  lat: number
  lng: number
  date_visited?: string
  memory?: string
  photo_count: number
}

export interface Coupon {
  id: string
  type: 'dinner' | 'massage' | 'breakfast' | 'ice_skating'
  title: string
  description?: string
  is_selected: boolean
  selected_at?: string
  expires_at?: string
}

export interface WheelSpin {
  id: string
  result: string
  spun_at: string
}
