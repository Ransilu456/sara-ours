import type { ResourceConfig } from '../components/ResourceManager'
import { fmtDate, todayISO } from '../../lib/format'

const today = todayISO
const thumbnail = (src: unknown) =>
  src
    ? <img src={String(src)} alt="" className="h-11 w-16 object-cover" />
    : <div className="h-11 w-16 bg-paper" />
const status = (published: unknown) => (
  <span className={`chip ${published ? 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100' : 'bg-paper text-muted'}`}>
    {published ? 'Published' : 'Hidden'}
  </span>
)

export const RESOURCES: Record<string, ResourceConfig> = {
  events: {
    key: 'events',
    title: 'Events',
    singular: 'Event',
    publicKeys: ['events'],
    sub: 'Only content that changes belongs here. Events move between upcoming and past automatically.',
    defaults: {
      title: '',
      category: 'General',
      date: today(),
      time: '',
      venue: '',
      excerpt: '',
      body: '',
      outcome: '',
      image: '',
      image_alt: '',
      image_fit: 'cover',
      published: true,
    },
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, span: 2 },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'time', label: 'Time', type: 'text', placeholder: '8.00 am' },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: [
          ['General', 'General'],
          ['Sports', 'Sports'],
          ['Sports & Athletics', 'Sports & Athletics'],
          ['Academic', 'Academic'],
          ['Cultural', 'Cultural'],
          ['Ceremony', 'Ceremony'],
          ['Student Activities', 'Student Activities'],
          ['Student Achievements', 'Student Achievements'],
          ['Religious', 'Religious'],
        ],
      },
      { name: 'venue', label: 'Venue', type: 'text' },
      { name: 'excerpt', label: 'Short summary', type: 'textarea', rows: 2, help: 'Shown on cards and on Saranath TV.' },
      { name: 'body', label: 'Full description', type: 'textarea', rows: 6 },
      { name: 'outcome', label: 'Highlights & results', type: 'textarea', rows: 3 },
      { name: 'image', label: 'Photo', type: 'image', help: '1600 x 900 px, 16:9 ratio. Use a wide, high-resolution event photo.' },
      { name: 'image_alt', label: 'Photo description', type: 'text', span: 2 },
      { name: 'image_fit', label: 'Photo fit', type: 'select', options: [['cover', 'Fill frame'], ['contain', 'Show full image']] },
      { name: 'published', label: 'Show on the website', type: 'bool' },
    ],
    columns: [
      { label: '', render: (row) => thumbnail(row.image), className: 'w-20' },
      {
        label: 'Event',
        render: (row) => <><div className="font-semibold text-navy-900">{String(row.title)}</div><div className="text-xs text-muted">{String(row.category)}</div></>,
      },
      { label: 'Date', render: (row) => <span className="whitespace-nowrap">{fmtDate(String(row.date), { day: 'numeric', month: 'short', year: 'numeric' })}</span> },
      {
        label: 'When',
        render: (row) => String(row.date) >= today()
          ? <span className="chip bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100">Upcoming</span>
          : <span className="chip bg-paper text-muted">Past</span>,
      },
      { label: 'Status', render: (row) => status(row.published) },
    ],
    searchText: (row) => `${row.title} ${row.category} ${row.venue}`,
  },
  news: {
    key: 'news',
    title: 'News',
    singular: 'Story',
    publicKeys: ['news'],
    sub: 'Publish stories and announcements for the college community.',
    defaults: {
      title: '',
      category: 'General',
      date: today(),
      excerpt: '',
      body: '',
      image: '',
      image_alt: '',
      image_fit: 'cover',
      featured: false,
      published: true,
    },
    fields: [
      { name: 'title', label: 'Headline', type: 'text', required: true, span: 2 },
      { name: 'date', label: 'Date', type: 'date', required: true },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: [
          ['General', 'General'],
          ['Academics', 'Academics'],
          ['Sports', 'Sports'],
          ['Announcements', 'Announcements'],
          ['Achievements', 'Achievements'],
          ['Student Achievements', 'Student Achievements'],
          ['School Feature', 'School Feature'],
        ],
      },
      { name: 'excerpt', label: 'Short summary', type: 'textarea', rows: 2 },
      { name: 'body', label: 'Story', type: 'textarea', rows: 10, help: 'Leave a blank line between paragraphs.' },
      { name: 'image', label: 'Photo', type: 'image', help: '1600 x 900 px, 16:9 ratio. Keep the main subject in the center.' },
      { name: 'image_alt', label: 'Photo description', type: 'text', span: 2 },
      { name: 'image_fit', label: 'Photo fit', type: 'select', options: [['cover', 'Fill frame'], ['contain', 'Show full image']] },
      { name: 'featured', label: 'Featured story', type: 'bool' },
      { name: 'published', label: 'Show on the website', type: 'bool' },
    ],
    columns: [
      { label: '', render: (row) => thumbnail(row.image), className: 'w-20' },
      {
        label: 'Story',
        render: (row) => <><div className="font-semibold text-navy-900">{String(row.title)}</div><div className="text-xs text-muted">{String(row.category)}</div></>,
      },
      { label: 'Date', render: (row) => <span className="whitespace-nowrap">{fmtDate(String(row.date), { day: 'numeric', month: 'short', year: 'numeric' })}</span> },
      { label: 'Status', render: (row) => status(row.published) },
    ],
    searchText: (row) => `${row.title} ${row.category}`,
  },
  gallery: {
    key: 'gallery',
    title: 'Gallery',
    singular: 'Photo',
    publicKeys: ['gallery'],
    sub: 'Add photos from current school events and activities.',
    defaults: { image: '', caption: '', alt: '', category: 'community', size: 'normal', position: 0 },
    fields: [
      { name: 'image', label: 'Photo', type: 'image', required: true, help: 'Normal: 1200 x 1200 px. Wide: 1600 x 900 px. Tall: 900 x 1200 px.' },
      { name: 'caption', label: 'Caption', type: 'text', span: 2 },
      { name: 'alt', label: 'Photo description', type: 'text', span: 2 },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: [['community', 'Community'], ['sport', 'Sport'], ['learning', 'Learning'], ['arts', 'Arts & culture'], ['events', 'Events']],
      },
      { name: 'size', label: 'Tile size', type: 'select', options: [['normal', 'Normal'], ['wide', 'Wide'], ['tall', 'Tall']] },
      { name: 'position', label: 'Display order', type: 'number', help: 'Smaller numbers show first.' },
    ],
    columns: [
      { label: '', render: (row) => thumbnail(row.image), className: 'w-20' },
      { label: 'Caption', render: (row) => <div className="font-semibold text-navy-900">{String(row.caption || '—')}</div> },
      { label: 'Category', render: (row) => String(row.category) },
      { label: 'Order', render: (row) => String(row.position) },
    ],
    searchText: (row) => `${row.caption} ${row.category}`,
  },
}
