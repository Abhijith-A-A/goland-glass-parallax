export interface Zone {
  id: string
  name: string
  short: string
  tagline: string
  description: string
  image: string
  price: number
  duration: number
  capacity: string
  ages: string
  features: string[]
}

export const ZONES: Zone[] = [
  {
    id: 'vr',
    name: 'GO.Land VR Arena',
    short: 'VR Arena',
    tagline: 'Untethered free-roam play in the main lodge',
    description:
      'Wireless headsets with full-body tracking inside our open geometric floor, framed by spectator rails and cognac leather sofas.',
    image: './images/vr-arena.jpg',
    price: 18,
    duration: 30,
    capacity: '2–6 players',
    ages: 'Ages 9+',
    features: ['Zero cables or backpack rigs', 'Live spectator seating rail', 'Co-op escape and arena rounds'],
  },
  {
    id: 'saloon',
    name: 'Western Saloon Laser Tag',
    short: 'Saloon Tag',
    tagline: 'Two-story frontier town built in timber',
    description:
      'Swing through saloon doors, take cover behind oak barrels, and hold the elevated wooden catwalk above Main Street.',
    image: './images/saloon-laser-tag.jpg',
    price: 15,
    duration: 25,
    capacity: '6–24 players',
    ages: 'Ages 7+',
    features: ['Two full interconnected levels', 'Red and green reactive vests', 'Classic, Capture, and Sheriff modes'],
  },
  {
    id: 'maze',
    name: 'Stone Courtyard Maze',
    short: 'Stone Maze',
    tagline: 'Elevated timber walkways over the lanes',
    description:
      'Stone-clad corridors wrap around the upper deck with direct sightlines looking out across the sunlit bowling hall.',
    image: './images/laser-tag-maze.jpg',
    price: 15,
    duration: 25,
    capacity: '6–24 players',
    ages: 'Ages 7+',
    features: ['Direct view to bowling lanes', 'Illuminated stone base targets', 'Wide flanking paths for teams'],
  },
  {
    id: 'bowling',
    name: 'Daylight Bowling & Bar',
    short: 'Bowling',
    tagline: 'Maple lanes, leather booths, hillside views',
    description:
      'Full-length hardwood lanes lit by panoramic windows with draft bar and kitchen service delivered right to your booth.',
    image: './images/bowling-lanes.jpg',
    price: 14,
    duration: 60,
    capacity: '1–6 per lane',
    ages: 'All ages',
    features: ['Optional auto-bumpers for kids', 'Full draft bar & table service', 'Natural daylight windows'],
  },
]

export const EVENTS = [
  {
    id: 'birthday',
    label: 'Kids Birthday',
    title: 'Upstairs Mezzanine Birthday',
    price: 390,
    duration: '2.5 hrs',
    guests: '10–28 guests',
    summary: 'Private reclaimed-wood balcony overlooking the bowling hall with long tables, custom chalkboard, and guided game rotations.',
    items: ['Reserved upstairs table with balloons', '2 Laser Tag rounds + 1 hr bowling', 'Pizza, fries, and cold drinks', 'Dedicated lodge party host'],
  },
  {
    id: 'team',
    label: 'Team Offsite',
    title: 'Daylight Team Social',
    price: 680,
    duration: '3 hrs',
    guests: '12–60 guests',
    summary: 'Swap conference rooms for friendly VR co-op missions, Saloon Laser Tag brackets, and booth bar service.',
    items: ['Multi-round Laser Tag tournament', 'Rotating free-roam VR slots', 'Reserved leather booths & platters', 'Acoustic check-in lounge'],
  },
  {
    id: 'buyout',
    label: 'Private Buyout',
    title: 'Full Lodge Evening',
    price: 2400,
    duration: '4 hrs',
    guests: '40–150 guests',
    summary: 'Exclusive access to every lane, headset, vest, and balcony for milestone nights or company gatherings.',
    items: ['Unlimited play across all 4 zones', 'Full staffed bar & grazing menu', 'Custom chalkboard signage', 'On-site event coordinator'],
  },
]

export const FAQS = [
  {
    q: 'Do we need to book ahead or can we walk in?',
    a: 'Walk-ins are welcome on weekdays for bowling and open VR slots. For weekends or Laser Tag groups of 6 or more, reserve online.',
  },
  {
    q: 'What ages can play each zone?',
    a: 'Bowling welcomes all ages with optional auto-bumpers. Laser Tag fits ages 7+ with lightweight vests. Free-roam VR fits ages 9+.',
  },
  {
    q: 'Can we order food and drinks to our lane?',
    a: 'Yes. Burgers, wood-fired pizza, fries, espresso, and cold beers are delivered straight to bowling booths, VR sofas, and upstairs party tables.',
  },
  {
    q: 'Is the ground floor wheelchair accessible?',
    a: 'Main entrance, VR Arena, bowling hall, bar, and lower Laser Tag level are step-free. Upper mezzanine and catwalks use wide timber stairs.',
  },
  {
    q: 'What is the rescheduling policy?',
    a: 'Adjust group counts or move your reservation up to 24 hours before arrival at no fee. Full buyouts require 7 days notice.',
  },
]

export const HOURS = [
  { days: 'Mon – Thu', time: '12:00 – 22:30' },
  { days: 'Friday', time: '11:00 – 23:30' },
  { days: 'Saturday', time: '10:00 – 23:30' },
  { days: 'Sunday', time: '10:00 – 22:00' },
]
