import { lazy, Suspense, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import AppErrorBoundary from '../components/AppErrorBoundary'
import Layout from '../components/Layout'
import Home from '../features/site/Home'
import About from '../features/site/About'
import Academics from '../features/site/Academics'
import Clubs from '../features/site/Clubs'
import StudentLife from '../features/site/StudentLife'
import Houses from '../features/site/Houses'
import NewsList from '../features/site/NewsList'
import NewsStory from '../features/site/NewsStory'
import Events from '../features/site/Events'
import EventDetail from '../features/site/EventDetail'
import Gallery from '../features/site/Gallery'
import Contact from '../features/site/Contact'
import MeetDevs from '../features/site/MeetDevs'
import NotFound from '../features/site/NotFound'

const AdminApp = lazy(() => import('../features/admin/AdminApp'))

export default function App() {
  const [showInitialHomeIntro] = useState(() => window.location.pathname === '/')

  return (
    <AppErrorBoundary>
      <Routes>
        <Route path="/admin/*" element={<Suspense fallback={<div className="grid min-h-screen place-items-center text-muted">Loading…</div>}><AdminApp /></Suspense>} />
        <Route element={<Layout />}>
          <Route index element={<Home showIntro={showInitialHomeIntro} />} />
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
          <Route path="meet-the-devs" element={<MeetDevs />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AppErrorBoundary>
  )
}
