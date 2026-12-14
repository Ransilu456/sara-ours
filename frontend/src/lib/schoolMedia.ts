export const SCHOOL_PHOTOS = {
  heroSunset: '/assets/school/college/hero-sunset.jpeg',
  sportsGroundCollege: '/assets/school/college/sports-ground-college.jpeg',
  mainHall: '/assets/school/college/main-hall.jpeg',
  visionMissionTree: '/assets/school/college/vision-mission-tree.jpeg',
  facultyOfTech: '/assets/school/academics/faculty-of-technology.webp',
  corridorPalm: '/assets/school/college/corridor-palm.jpeg',
  corridorWhite: '/assets/school/college/corridor-white.jpeg',
  corridorGajaba: '/assets/school/college/corridor-gajaba.jpeg',
  muralSriLanka: '/assets/school/learning/science-section.webp',
  muralWorldMap: '/assets/school/college/mural-world-map.jpg',
  groundsStudents: '/assets/school/college/grounds-students.jpg',
  groundsSky: '/assets/school/college/grounds-sky.jpg',
  groundsTreeCourtyard: '/assets/school/college/grounds-tree-courtyard.jpeg',
  groundsUnderTree: '/assets/school/college/grounds-under-tree.jpg',
  groundsGrassBlock: '/assets/school/college/grounds-grass-block.jpg',
  treeSunburst: '/assets/school/college/tree-sunburst.jpg',
  treeSunbeamsBench: '/assets/school/college/tree-sunbeams-bench.jpg',
  fieldLowAngle: '/assets/school/college/field-low-angle.jpg',
  fieldGrassTree: '/assets/school/college/field-grass-tree.jpg',
  scienceSection: '/assets/school/learning/science-section.webp',
  dramaSociety: '/assets/school/clubs/drama-society.webp',
  athleticsRace: '/assets/school/sports/athletics-race.webp',
  environmentClub: '/assets/school/clubs/environment-club.webp',
  prefectBoard: '/assets/school/clubs/prefect-board.webp',
  volleyballTeam: '/assets/school/sports/volleyball-team.webp',
  danceSociety: '/assets/school/clubs/dance-society.webp',
  musicSociety: '/assets/school/clubs/music-society.webp',
  cricketTeam: '/assets/school/sports/cricket-team.webp',
  mediaUnit: '/assets/school/clubs/media-unit.webp',
} as const

export interface SchoolLandmark {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  orientation: 'landscape' | 'portrait'
}

export const SCHOOL_LANDMARKS: SchoolLandmark[] = [
  {
    id: 'main-hall',
    title: 'The Main Hall',
    subtitle: 'Assemblies, Prize Givings, Cultural Stage',
    description:
      'At the heart of school ceremonies, the two-storey Main Hall brings students, parents and teachers together for Founders’ Day, Prefect Investitures and cultural performances.',
    image: SCHOOL_PHOTOS.mainHall,
    orientation: 'landscape',
  },
  {
    id: 'budu-medura',
    title: 'Budu Medura',
    subtitle: 'බුදු මැදුර',
    description:
      'A quiet place at the college for Buddhist observance and reflection.',
    image: SCHOOL_PHOTOS.muralSriLanka,
    orientation: 'landscape',
  },
  {
    id: 'sports-grounds',
    title: 'College Sports Grounds',
    subtitle: 'Athletics, Cricket, Inter-House Meets',
    description:
      'Sweeping green turf beside the iconic yellow Sarana College block hosts daily cricket practice, athletics training and the annual Thisara, Mayura, Lihini and Paravi sports meet.',
    image: SCHOOL_PHOTOS.sportsGroundCollege,
    orientation: 'landscape',
  },
  {
    id: 'heritage-murals',
    title: 'Educational Wall Murals',
    subtitle: 'Student Group Projects, Sri Lanka & World Geography',
    description:
      'Hand-painted murals of Sri Lanka’s nine provinces and the world’s continents turn everyday school walkways into open-air learning spaces.',
    image: SCHOOL_PHOTOS.muralWorldMap,
    orientation: 'portrait',
  },
  {
    id: 'shade-courtyard',
    title: 'The Shade Tree & Courtyard',
    subtitle: 'A Meeting Place, Student Community',
    description:
      'Beneath the canopy beside the stone benches and playing field, generations of Saranathians have gathered between classes and after sports practices.',
    image: SCHOOL_PHOTOS.groundsTreeCourtyard,
    orientation: 'landscape',
  },
]
