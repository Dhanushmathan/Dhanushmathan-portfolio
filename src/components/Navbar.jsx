import React from 'react'
import { useState } from 'react';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { scrollToSection } from '../utils/scrollUtils';
import { NAV_LINKS } from '../helpers/constants';
import { downloadResume } from '../utils/downloadUtils';

const DownloadIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const sectionIds = NAV_LINKS.map(link => link.toLowerCase());
  const { activeSection, scrolled } = useScrollSpy(sectionIds);

  const handleNav = (section) => {
    scrollToSection(section);
    setMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-primary backdrop-blur-md shadow-lg shadow-black/30" : "bg-surface"}`}>
      <div className='max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between'>

        <span className='text-3xl font-bold'>
          <span className='text-white'>Port</span><span className='gradient-text'>folio</span>
        </span>

        <div className='hidden md:flex items-center gap-8'>
          {
            NAV_LINKS.map((n) => (
              <button key={n} onClick={() => handleNav(n)} className={`nav-link cursor-pointer text-[14px] font-medium transition-colors pb-0.5 ${activeSection === n ? "text-cyan-400 active" : "text-gray-300 hover:text-white"}`}>
                {n}
              </button>
            ))
          }
        </div>

        <button onClick={downloadResume} className='hidden md:block bg-linear-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-full glow-btn transition-all duration-300 cursor-pointer'>
          <span className='flex items-center gap-2 hover:opacity-90 hover:-translate-y-0.5 transition-all duration-300'>
            <DownloadIcon />
            <span>Download CV</span>
          </span>
        </button>

        <button className='md:hidden p-2 text-gray-300' onClick={() => setMenuOpen(!menuOpen)}>
          <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <div className={`w-6 h-0.5 bg-current my-1.5 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </div>

      {
        menuOpen && (
          <div className='md:hidden bg-surface/98 backdrop-blur-md px-6 pb-6 pt-2 flex flex-col gap-4 border-t border-white/5'>
            {
              NAV_LINKS.map((n) => (
                <button key={n} onClick={() => handleNav(n)} className='text-left text-gray-300 hover:text-cyan-400 font-medium py-1 transition-colors'>{n}</button>
              ))
            }

            <button className='bg-linear-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-full w-fit'>
              Download CV
            </button>
          </div>
        )
      }
    </nav>
  )
}

export default Navbar;