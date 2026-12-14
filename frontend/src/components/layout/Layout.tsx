import { useEffect, useLayoutEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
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
      <motion.main
        id="main"
        key={pathname}
        className="flex-1"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.16, 1, 0.3, 1] }}
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  )
}
