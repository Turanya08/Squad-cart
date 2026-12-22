export interface DemoCartItem {
  name: string
  qty: number
  price: number
}

export interface DemoMember {
  id: string
  name: string
  room: string
  initials: string
  accent: 'orange' | 'purple' | 'lime' | 'cream'
  barClass: string
  isHost?: boolean
  items: DemoCartItem[]
}

export const DEMO_CART = {
  title: 'Late-Night Hostel Squad',
  restaurant: 'Bite Club Kitchen',
  restaurantTag: 'Sample menu',
  dropOff: 'Hostel Block C · Main Gate',
  inviteCode: 'SQD-C402',
  inviteUrl: 'https://squadcart.demo/join/SQD-C402',
  deliveryFee: 40,
  platformFee: 8,
  individualDeliveryFee: 40,
  gstRate: 0.05,
} as const

export const DEMO_MEMBERS: DemoMember[] = [
  {
    id: 'aarav',
    name: 'Aarav',
    room: 'C-204',
    initials: 'AR',
    accent: 'orange',
    barClass: 'bg-orange',
    isHost: true,
    items: [
      { name: 'Peri-Peri Paneer Roll', qty: 1, price: 189 },
      { name: 'Classic Cold Coffee', qty: 1, price: 99 },
    ],
  },
  {
    id: 'meera',
    name: 'Meera',
    room: 'C-311',
    initials: 'MK',
    accent: 'purple',
    barClass: 'bg-purple',
    items: [
      { name: 'Cheesy Masala Maggi', qty: 1, price: 110 },
      { name: 'Garlic Breadsticks', qty: 1, price: 129 },
    ],
  },
  {
    id: 'rohan',
    name: 'Rohan',
    room: 'C-209',
    initials: 'RS',
    accent: 'lime',
    barClass: 'bg-lime',
    items: [{ name: 'Hyderabadi Veg Biryani', qty: 1, price: 249 }],
  },
  {
    id: 'ananya',
    name: 'Ananya',
    room: 'C-402',
    initials: 'AN',
    accent: 'cream',
    barClass: 'bg-navy',
    items: [
      { name: 'Loaded Nachos Bowl', qty: 1, price: 165 },
      { name: 'Masala Lemonade', qty: 1, price: 69 },
    ],
  },
]
