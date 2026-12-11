import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppErrorBoundary from '../components/layout/AppErrorBoundary'
import Layout from '../components/layout/Layout'
import HomePreview from '../pages/home/Home'
import About from '../pages/about/About'
import Academics from '../pages/academics/Academics'
import Clubs from '../pages/sports/Clubs'
import StudentLife from '../pages/student-life/StudentLife'
import Houses from '../pages/houses/Houses'
import NewsList from '../pages/news/NewsList'
import NewsStory from '../pages/news/NewsStory'
import Events from '../pages/events/Events'
import EventDetail from '../pages/events/EventDetail'
import Gallery from '../pages/gallery/Gallery'
import Contact from '../pages/contact/Contact'
import NotFound from '../NotFound'

const AdminApp = lazy(() => import('../admin/app/AdminApp'))

export default function App() {
  return (
    <AppErrorBoundary>
      <Routes>
        <Route path="/admin/*" element={<Suspense fallback={<div className="grid min-h-screen place-items-center text-muted">Loading…</div>}><AdminApp /></Suspense>} />
        <Route element={<Layout />}>
          <Route index element={<HomePreview />} />
          <Route path="home-preview" element={<Navigate to="/" replace />} />
          <Route path="about" element={<About />} />
          <Route path="academics" element={<Academics />} />
          <Route path="student-life" element={<StudentLife />} />
          <Route path="clubs" element={<Clubs />} />
          <Route path="houses" element={<Houses />} />
          <Route path="news" element={<NewsList />} />
          <Route path="news/:slug" element={<NewsStory />} />
          <Route path="events" element={<Events />} />
          <Route path="events/:slug" element={<EventDetail />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AppErrorBoundary>
  )
}
