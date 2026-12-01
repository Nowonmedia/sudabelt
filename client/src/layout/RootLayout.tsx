import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { motion, useScroll, useSpring } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import SudaBotWidget from '../components/common/SudaBotWidget'
import LiquidGlassEffect from '../components/common/LiquidGlassEffect'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const RootLayout: React.FC = () => {
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 })

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-white text-sudabelt-navy">
      {/* Scroll Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-linear-to-r from-sudabelt-green via-sudabelt-blue to-sudabelt-green origin-left z-50 pointer-events-none"
      />
      {/* Liquid-Glass & Water Ripple Mouse Interaction */}
      <LiquidGlassEffect />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-sudabelt-navy focus:text-white focus:text-xs focus:font-bold focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      {/* Permanently suspended Suda Bot widget on bottom-right of viewport */}
      <SudaBotWidget />
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  )
}

export default RootLayout
