export type NavItem = {
  to: string
  label: string
  children?: { to: string; label: string; note: string }[]
}

export const NAV: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academics', label: 'Academics' },
  {
    to: '/student-life',
    label: 'Student Life',
    children: [
      { to: '/student-life', label: 'Student Life', note: 'Beyond the classroom' },
      { to: '/clubs', label: 'Clubs, Societies & Sports', note: 'Find your community' },
      { to: '/houses', label: 'Houses & Sports Meet', note: 'Live house standings' },
      { to: '/gallery', label: 'Gallery', note: 'Moments from school life' },
    ],
  },
  {
    to: '/news',
    label: 'News & Events',
    children: [
      { to: '/news', label: 'Latest School News', note: 'Stories and announcements' },
      { to: '/events', label: 'Upcoming & Past Events', note: 'The school calendar' },
    ],
  },
  { to: '/contact', label: 'Contact' },
]
