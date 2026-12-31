import React, { useState, useEffect } from 'react'
import Navbar from '../navbar/Navbar'
import { Outlet, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import BookingModal from '../bookingModal/BookingModal'
import Footer from '../footer/Footer'
import Chatbot from '../chatbot/Chatbot'

const DEFAULT_TITLE = 'FlairMinds | Digital Transformation & AI Solutions | Software Engineering'
// Fallback titles for pages that don't render their own <Seo>; a page's <Seo> overrides these.
const PAGE_TITLES = {
  '/about': 'About Us | FlairMinds',
  '/careers': 'Careers | FlairMinds',
  '/contact': 'Contact Us | FlairMinds',
  '/store': 'Solutions | FlairMinds',
  '/blogs': 'Blogs | FlairMinds',
  '/health-tech': 'Health Tech | FlairMinds',
}

const GeneralLayout = () => {
  const { pathname } = useLocation()
  const title = PAGE_TITLES[pathname.replace(/\/$/, '')] || (pathname.startsWith('/blogs/') ? 'Blogs | FlairMinds' : DEFAULT_TITLE)
  const [scrolled, setScrolled] = useState()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div style={{ overflow: 'clip' }}>
      <Helmet><title>{title}</title></Helmet>
      <div style={{ position: "sticky", top: 0, zIndex: 101 }}>
        <Navbar scrolled={scrolled} />
      </div>
      <div>
        <Outlet />
        <Footer />
      </div>
      {/* Floating AI Chatbot — visible on all public pages */}
      <Chatbot />
      {/* Booking modal lives in the layout so the navbar Book button works on every page */}
      <BookingModal />
    </div>
  )
}

export default GeneralLayout