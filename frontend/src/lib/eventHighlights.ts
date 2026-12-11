import { SCHOOL_PHOTOS } from './schoolMedia'

export const FEATURED_EVENTS = [
  {
    title: 'Inter-House Sports Meet',
    category: 'Sports & Athletics',
    image: SCHOOL_PHOTOS.athleticsRace,
    imageAlt: 'Students competing in an athletics race',
    description: 'A celebration of house spirit, track and field, and the joy of competing together.',
  },
  {
    title: 'Saranath Walk',
    category: 'Community',
    image: SCHOOL_PHOTOS.groundsStudents,
    imageAlt: 'Saranath students walking across the school grounds',
    description: 'Students and the wider school community come together for a day on the move.',
  },
] as const
