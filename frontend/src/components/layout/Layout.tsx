import { useEffect, useLayoutEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    window.localStorage.getItem('public-site-theme') === 'light' ? 'light' : 'dark',
  )

  useLayoutEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }) }, [pathname])

  useEffect(() => {
    document.documentElement.dataset.publicTheme = theme
    window.localStorage.setItem('public-site-theme', theme)
    window.dispatchEvent(new CustomEvent('home-preview-theme-change', { detail: theme }))
    return () => { delete document.documentElement.dataset.publicTheme }
  }, [theme])

  useEffect(() => {
    const handleThemeToggle = () => setTheme((current) => current === 'dark' ? 'light' : 'dark')
    window.addEventListener('home-preview-theme-toggle', handleThemeToggle)
    return () => window.removeEventListener('home-preview-theme-toggle', handleThemeToggle)
  }, [])

  return (
    <div
      data-theme={theme}
      className={`public-site flex min-h-screen flex-col overflow-x-clip transition-colors duration-300 ${
        theme === 'dark' ? 'bg-black text-white' : 'bg-[#f5f4f1] text-[#171717]'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black dark:focus:bg-white dark:focus:text-black">Skip to content</a>
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
